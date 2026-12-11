# Kasaat Security Remediation — Addendum A: Vercel Test → VPS Cutover

**Amends:** `SECURITY-REMEDIATION.md` (review date 2026-12-11) and `kasaat-admin-console-spec.md`\
**Written:** 2026-12-11\
**Production target:** own VPS (Ubuntu) behind Cloudflare (public site) and WireGuard (admin console). No Vercel in production.\
**Purpose:** the original review tested a Vercel deployment. Vercel silently provides TLS, HSTS, HTTP→HTTPS redirects, origin hiding, sensible cache headers and static-file safety. None of that carries over to a VPS. This addendum says what to apply now, what to change in the original document, and what must be added so the final VPS release has no gaps that Vercel testing could not reveal.

---

## 1. Summary

| Layer | Verified on Vercel? | Where it must be verified |
| :-- | :-- | :-- |
| App code (XSS sinks, routing, forms) | Yes | Unchanged. Re-run on the final build. |
| Dependencies and toolchain (F-02) | Yes | CI, for `website/`, `admin/` **and** `api/`. |
| CSP compatibility (fonts, inline styles, beacons) | Yes, on the static site | Re-test on the proxied VPS hostname (Cloudflare can inject content). |
| TLS, HSTS, HTTP→HTTPS | **No** (Vercel does it) | nginx + Cloudflare. New work. |
| Security headers | Partly (`vercel.json`) | nginx. Single source of truth, §3. |
| Origin exposure | **No** (Vercel hides it) | Firewall + Authenticated Origin Pulls, §6. |
| Static serving safety (dotfiles, caching, `.well-known`) | **No** | nginx config, §6. |
| Certificates | **No** | §4. |
| Host hardening and patching | **No** | §7. |
| Preview protection and `noindex` | **No** | VPS staging host, §8. |

**Key decisions in this addendum**

1. Keep `vercel.json` **only as a test harness** until cutover. A single file, `deploy/security-headers.json`, generates both `vercel.json` and the nginx snippet, so the CSP you tested is byte-identical to the CSP you ship. Delete `vercel.json` at cutover.
2. Promote **F-08 (nginx headers) from Info to Medium** at launch: shipped as written, the public vhost has no CSP, no HSTS and no clickjacking protection.
3. Make **Authenticated Origin Pulls with your own certificate mandatory**, not optional.
4. Add a **VPS cutover gate** (Phase 3.5) and decommission the Vercel test URL after launch.

---

## 2. Edits to `SECURITY-REMEDIATION.md`

| Location | Change |
| :-- | :-- |
| Header / scope | Add: "Production target is a VPS behind Cloudflare. The Vercel deployment is a test harness only. See Addendum A." |
| §1 table, F-08 | Raise severity to **Medium (at launch)**. Rename: "VPS public vhost lacks HSTS, CSP, clickjacking protection and TLS pinning; header inheritance bug". |
| §1 table | Add F-09 to F-15 from §5 of this addendum. |
| F-01 "Existing mitigating controls" | Remove "Vercel sends HSTS" and "Vercel previews receive noindex" as production controls. Mark them "test deployment only". |
| F-01 Fix | Replace "Add a single header block in `vercel.json`" with "Generate `vercel.json` and the nginx snippet from `deploy/security-headers.json` (Addendum A §3)". |
| §5.1 | Retitle "`vercel.json` (generated; test deployment only)". Add a note that the file is deleted at cutover. |
| §5.1 HSTS note | Clarify: Vercel supplies HSTS on the test site, so the generator omits it from `vercel.json` and emits it only in the nginx snippet. |
| F-08 HSTS value | Use one value everywhere. The original has `preload` in §5.1 and none in F-08 or the admin vhost. See §5 (F-08) for the ramp. |
| §6 Phases | Insert **Phase 3.5 — VPS cutover gate** (§9 of this addendum) before Phase 4. |
| §8 TLS row | Link to §4 (certificates) and §5 F-10. |
| §10 Sign-off | Add the checklist in §10 of this addendum. |
| F-07 CI | Extend the audit and build jobs to `api/` and `admin/` (F-14). |

Also fix in `kasaat-admin-console-spec.md`:

- §11.4/§11.5: certificate path becomes `/etc/letsencrypt/live/kasaat-wildcard/…` (§4.3 below uses `--cert-name`).
- §11.4 public vhost: replace with the full config in §5 (F-08).
- §11.5: "Authenticated Origin Pulls" moves from *optional hardening* to *required*.

---

## 3. Single source of truth for security headers

On Vercel, headers live in `vercel.json`; on the VPS they live in nginx. Maintaining both by hand guarantees drift. Generate both from one file.

### 3.1 `deploy/security-headers.json`

```json
{
  "nginxOnly": ["Strict-Transport-Security"],
  "headers": {
    "Content-Security-Policy": "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; frame-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests",
    "Strict-Transport-Security": "max-age=86400; includeSubDomains",
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
    "Cross-Origin-Opener-Policy": "same-origin",
    "Cross-Origin-Resource-Policy": "same-origin"
  }
}
```

Notes:

- The CSP is the strict §5.1 policy. It assumes F-03 (self-hosted fonts) is done. If Turnstile is added (original §7.2), add `https://challenges.cloudflare.com` to `script-src` and `frame-src` and re-test.
- `Strict-Transport-Security` is listed under `nginxOnly`: Vercel already sends its own on the test URL, and overriding it risks a downgrade. The value above is the **first step of the ramp** (F-08); raise it as described there.
- Values must not contain double quotes (the generator writes them inside nginx double quotes).

### 3.2 `scripts/gen-headers.mjs`

```js
// Generates vercel.json (test harness) and the nginx snippet from one source.
// Usage: node scripts/gen-headers.mjs [--check]
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

const src = JSON.parse(readFileSync('deploy/security-headers.json', 'utf8'));
const check = process.argv.includes('--check');

const vercelHeaders = Object.entries(src.headers)
  .filter(([k]) => !src.nginxOnly.includes(k))
  .map(([key, value]) => ({ key, value }));

const vercel = {
  $schema: 'https://openapi.vercel.sh/vercel.json',
  rewrites: [{ source: '/(.*)', destination: '/index.html' }],
  headers: [{ source: '/(.*)', headers: vercelHeaders }],
  buildCommand: 'npm run build',
  outputDirectory: 'dist',
  framework: 'vite',
};

const nginx =
  '# GENERATED by scripts/gen-headers.mjs from deploy/security-headers.json. Do not edit.\n' +
  Object.entries(src.headers)
    .map(([k, v]) => `add_header ${k} "${v}" always;`)
    .join('\n') + '\n';

const outputs = {
  'vercel.json': JSON.stringify(vercel, null, 2) + '\n',
  'deploy/nginx/snippets/kasaat-security-headers.conf': nginx,
};

let drift = false;
for (const [path, content] of Object.entries(outputs)) {
  const current = existsSync(path) ? readFileSync(path, 'utf8') : null;
  if (check) {
    if (current !== content) { console.error(`DRIFT: ${path}`); drift = true; }
  } else {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, content);
    console.log(`wrote ${path}`);
  }
}
if (drift) process.exit(1);
```

Add to `package.json`:

```json
"scripts": {
  "headers:gen": "node scripts/gen-headers.mjs",
  "headers:check": "node scripts/gen-headers.mjs --check"
}
```

Add `npm run headers:check` to the CI workflow (F-07). Never hand-edit `vercel.json` or the snippet.

### 3.3 What to apply on the Vercel test version now

These are app-layer and carry over to the VPS unchanged:

1. F-02: `vite@7.3.8`, `@vitejs/plugin-react@5.2.0`, loopback dev server.
2. F-03: self-hosted fonts, Google Fonts links removed.
3. F-01: run `npm run headers:gen`, deploy a preview with the CSP first as `Content-Security-Policy-Report-Only` (edit the header name temporarily), fix violations, then enforce.
4. F-06: `public/.well-known/security.txt` and `SECURITY.md`.
5. F-07 / F-14: CI gates.
6. F-04: repository visibility decision and history purge.
7. F-05: forms stay disabled or honestly worded until the backend exists. They cannot be tested on Vercel (no backend); test them locally through the Vite proxy (`/api/public` → `127.0.0.1:3002`). `connect-src 'self'` and `form-action 'self'` cover the same-origin endpoints.
8. `.vercel/` in `.gitignore`.

At cutover, delete `vercel.json` and the generator's Vercel output. The spec's QA check `grep -ri vercel website/src admin/src api/src` still passes because `vercel.json` sits outside `src`.

---

## 4. Certificates

There are three independent certificates. Do not confuse them.

| # | Connection | Certificate | Who issues it | Renewal |
| :-- | :-- | :-- | :-- | :-- |
| 1 | Browser → Cloudflare (public site) | Cloudflare Universal SSL | Cloudflare, automatic | Automatic |
| 2 | Cloudflare → VPS (public vhost) | Cloudflare **Origin CA** (or Let's Encrypt) | You, from the Cloudflare dashboard | Manual (set a short validity and an alert) |
| 3 | Team laptop → VPS over WireGuard (admin vhost) | Let's Encrypt **wildcard** `*.<PUBLIC_HOST>` | certbot, DNS-01 | Automatic |

### 4.1 Browser → Cloudflare

Nothing to issue. The DNS record for `<PUBLIC_HOST>` and `www` must be **proxied** (orange cloud). Edge settings are in §5 (F-11).

### 4.2 Cloudflare → origin (public vhost)

Cloudflare's Origin CA certificate is trusted only by Cloudflare, so browsers never see it. It lets Cloudflare run in **Full (strict)** mode. Cloudflare allows validity of up to 15 years; choose **1 year** and set a calendar reminder 30 days before expiry. Generate the key on the server so the private key never leaves it.

```bash
install -d -m 750 -o root -g root /etc/ssl/kasaat
openssl req -new -newkey ec -pkeyopt ec_paramgen_curve:prime256v1 -nodes \
  -keyout /etc/ssl/kasaat/origin.key -out /tmp/origin.csr -subj "/CN=<PUBLIC_HOST>"
chmod 600 /etc/ssl/kasaat/origin.key
```

In the Cloudflare dashboard: **SSL/TLS → Origin Server → Create Certificate → Use my private key and CSR**. Paste the CSR, list `<PUBLIC_HOST>` and `www.<PUBLIC_HOST>` (list only what you serve; the default also adds a one-level wildcard), choose 1 year, and save the returned certificate as `/etc/ssl/kasaat/origin.pem`. Then set **SSL/TLS mode = Full (strict)**.

Alternative: reuse the Let's Encrypt wildcard from §4.3 on the public vhost as well. One renewal process, but one key serves both vhosts. The spec's separate certificates are slightly better isolation, so keep Origin CA for the public vhost.

### 4.3 Admin vhost: Let's Encrypt wildcard via DNS-01

A wildcard cert lists only `*.<PUBLIC_HOST>`, so the random admin hostname never appears in Certificate Transparency logs. DNS-01 needs no inbound access to the VPS. The wildcard covers **one label only**: use a single-label admin host such as `x7k2q9.<PUBLIC_HOST>`, not `a.b.<PUBLIC_HOST>`.

```bash
snap install --classic certbot
snap set certbot trust-plugin-with-root=ok
snap install certbot-dns-cloudflare

install -m 600 /dev/null /etc/letsencrypt/cloudflare.ini
# put exactly one line in that file:
#   dns_cloudflare_api_token = <scoped token>

# 1) rehearse against Let's Encrypt staging
certbot certonly --dns-cloudflare \
  --dns-cloudflare-credentials /etc/letsencrypt/cloudflare.ini \
  --cert-name kasaat-wildcard -d '*.<PUBLIC_HOST>' \
  --deploy-hook 'systemctl reload nginx' --dry-run

# 2) issue for real (same command without --dry-run)
```

The nginx admin vhost then uses:

```nginx
ssl_certificate     /etc/letsencrypt/live/kasaat-wildcard/fullchain.pem;
ssl_certificate_key /etc/letsencrypt/live/kasaat-wildcard/privkey.pem;
```

**Cloudflare API token hardening** (this token can rewrite your DNS, so it is the highest-value secret in the certificate setup):

- Permission: **Zone → DNS → Edit**, restricted to the single zone. Add **Zone → Zone → Read** only if certbot cannot find the zone.
- **Client IP address filtering:** restrict the token to the VPS public IP.
- File `/etc/letsencrypt/cloudflare.ini` mode `600`, owned by root. Never commit it; never put it in `/etc/kasaat/api.env`.
- Stronger option: add a CNAME `_acme-challenge.<PUBLIC_HOST>` pointing to a throwaway zone you control, and give the token access to that zone only.

**Renewal and lifetimes**

- Let's Encrypt moves its default certificate lifetime from 90 to **64 days on 10 February 2027**, and to 45 days on 16 February 2028. Do not hard-code "renew N days before expiry" in any cron job or script; Let's Encrypt recommends renewing at roughly two thirds of the lifetime. Keep certbot current so it follows the CA's guidance.
- Check the timer: `systemctl list-timers | grep certbot`, and test with `certbot renew --dry-run`.
- **Expiry monitoring** (add to cron, alert to the security mailbox):

```bash
for c in /etc/letsencrypt/live/kasaat-wildcard/fullchain.pem /etc/ssl/kasaat/origin.pem; do
  openssl x509 -checkend $((14*86400)) -noout -in "$c" || echo "CERT EXPIRES <14d: $c"
done
```

**Wildcard risk to record:** anyone holding `privkey.pem` can impersonate every subdomain to a client that trusts the cert. The key stays on the VPS, mode `600`, readable by root only (nginx loads it as root before dropping privileges). The admin hostname is reachable only inside WireGuard, which limits the exposure.

### 4.4 CAA, DNSSEC

- Add CAA records: `0 issue "letsencrypt.org"` and `0 issuewild "letsencrypt.org"`. **Before saving, confirm the final CAA set still allows the CAs Cloudflare uses for Universal SSL**, otherwise the edge certificate can fail to renew. Check in the Cloudflare dashboard.
- Optionally pin issuance further with `accounturi=` and `validationmethods=dns-01` parameters after the first successful issuance.
- Enable DNSSEC at the registrar and in Cloudflare.

### 4.5 Testing before DNS exists

Use certbot `--dry-run` (staging) and mkcert on tester machines only. Never ship a self-signed or mkcert certificate to a hostname that real users reach.

---

## 5. New and revised findings

### F-08 (revised) — Public vhost lacks HSTS, CSP, clickjacking protection; header inheritance bug

**Severity:** Medium at launch (Info while the VPS is not live)\
**Where:** `kasaat-admin-console-spec.md` §11.4 public vhost.

The spec's public vhost sets only `X-Content-Type-Options` and `Referrer-Policy`, relies on default TLS protocols, and `location = /content.json` defines its own `add_header`, which makes nginx drop every server-level header for that location. Vercel supplied HSTS on the test site; on the VPS nothing does.

**Fix:** use the generated snippet from §3 and the full vhost below. Include the snippet in **every** `location` that defines its own `add_header`.

```nginx
# /etc/nginx/sites-available/kasaat-public
include /etc/nginx/cloudflare-realip.conf;
limit_req_zone $binary_remote_addr zone=lead:10m rate=5r/m;

server {                                    # catch-all: unknown hosts get nothing
  listen 80 default_server;
  listen 443 ssl default_server;
  ssl_reject_handshake on;
  return 444;
}

server {
  listen 443 ssl;
  http2 on;
  server_name <PUBLIC_HOST> www.<PUBLIC_HOST>;
  server_tokens off;
  autoindex off;

  ssl_certificate        /etc/ssl/kasaat/origin.pem;
  ssl_certificate_key    /etc/ssl/kasaat/origin.key;
  ssl_protocols          TLSv1.2 TLSv1.3;

  # Authenticated Origin Pulls with YOUR certificate (F-09)
  ssl_client_certificate /etc/ssl/kasaat/aop-ca.pem;
  ssl_verify_client      on;                  # start as 'optional' during rollout

  root /var/www/kasaat/site;
  index index.html;
  include /etc/nginx/snippets/kasaat-security-headers.conf;

  location ~ /\.(?!well-known) { return 404; }   # dotfiles, .git, .env
  location ~* \.map$           { return 404; }   # no source maps

  location = /.well-known/security.txt {
    default_type text/plain;
    add_header Cache-Control "public, max-age=3600" always;
    include /etc/nginx/snippets/kasaat-security-headers.conf;
  }
  location = /index.html {
    add_header Cache-Control "no-cache" always;
    include /etc/nginx/snippets/kasaat-security-headers.conf;
  }
  location /assets/ {                           # hashed filenames from Vite
    add_header Cache-Control "public, max-age=31536000, immutable" always;
    include /etc/nginx/snippets/kasaat-security-headers.conf;
    try_files $uri =404;
  }
  location = /content.json {
    alias /var/www/kasaat/content/content.json;
    add_header Cache-Control "public, max-age=60" always;
    include /etc/nginx/snippets/kasaat-security-headers.conf;
  }
  location = /api/public/lead {
    limit_req zone=lead burst=3 nodelay;
    client_max_body_size 32k;
    proxy_pass http://127.0.0.1:3002;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Country $http_cf_ipcountry;
    proxy_set_header Host $host;
  }
  location /api/public/ {
    client_max_body_size 4k;
    proxy_pass http://127.0.0.1:3002;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Country $http_cf_ipcountry;
    proxy_set_header Host $host;
  }
  location /api/ { return 404; }               # admin API is never exposed here
  location /     { try_files $uri $uri/ /index.html; }
}
```

The proxy locations do not define `add_header`, so they inherit the server-level snippet. Do not add one without re-including the snippet.

**Admin vhost corrections** (`kasaat-admin`): use `ssl_protocols TLSv1.2 TLSv1.3`, `server_tokens off`, `http2 on;`, and a separate generated or hand-kept admin snippet with the same headers as the public one except `Referrer-Policy: no-referrer`, `X-Robots-Tag: noindex, nofollow`, and the spec's admin CSP. Add `Cross-Origin-Opener-Policy: same-origin`, `Cross-Origin-Resource-Policy: same-origin`, and `Cache-Control: no-store` on `/api/auth/` (original §7.7). Make the admin HSTS value consistent with the public one.

**HSTS ramp.** HSTS with `includeSubDomains` applies to the admin and staging subdomains too (they serve HTTPS, so this is fine) and is hard to undo once preloaded. Ramp: `max-age=86400` at launch, `max-age=604800` after a clean week, then `max-age=63072000`. Add `; preload` and submit to hstspreload.org only when you are certain every subdomain, now and future, will stay on HTTPS. Send HSTS from **one** layer (nginx) and leave Cloudflare's edge HSTS off, so there is only one value to reason about.

**Verify:** §9 verification script. Every route returns the full header set.

### F-09 — Origin reachable by other Cloudflare tenants (no Authenticated Origin Pulls)

**Severity:** Medium\
**Where:** spec §11.3 (IP allowlist) and §11.5 (AOP marked optional).

Allowing only Cloudflare IP ranges stops direct internet access, but any Cloudflare customer can point their own zone at your IP and pass that check. Their requests bypass **your** zone's WAF, bot rules, Turnstile and rate limits, and they can set `CF-IPCountry` for their own traffic. Cloudflare's global AOP certificate is shared across all accounts, so it only proves a request came from the Cloudflare network, not from your account. Zone-level or per-hostname AOP with **your own certificate** proves it came from your zone.

**Fix:**

```bash
# Private CA + client cert (keep aop-ca.key OFFLINE after signing)
openssl req -x509 -newkey ec -pkeyopt ec_paramgen_curve:prime256v1 -nodes -days 1825 \
  -keyout aop-ca.key -out aop-ca.pem -subj "/CN=Kasaat AOP CA"
openssl req -newkey ec -pkeyopt ec_paramgen_curve:prime256v1 -nodes \
  -keyout aop-client.key -out aop-client.csr -subj "/CN=Kasaat Cloudflare Origin Pull"
printf 'basicConstraints=CA:FALSE\nkeyUsage=digitalSignature\nextendedKeyUsage=clientAuth\n' > client.ext
openssl x509 -req -in aop-client.csr -CA aop-ca.pem -CAkey aop-ca.key -CAcreateserial \
  -days 365 -extfile client.ext -out aop-client.pem
```

1. Upload `aop-client.pem` and `aop-client.key` to Cloudflare as a **zone-level** client certificate (SSL/TLS → Origin Server → Authenticated Origin Pulls), then switch AOP **On**. SSL mode must be Full or higher.
2. Copy only `aop-ca.pem` to `/etc/ssl/kasaat/aop-ca.pem` on the VPS.
3. Roll out with `ssl_verify_client optional;`, log `$ssl_client_verify`, confirm real traffic shows `SUCCESS`, then switch to `on`.
4. Calendar the client certificate expiry (1 year above). Expired client certificates cause requests to be dropped at the origin.
5. AOP applies to the **public** vhost only. The admin vhost never sees Cloudflare traffic.

**Verify:**

```bash
# direct to origin, no client cert: must NOT return 200
curl -skI --resolve <PUBLIC_HOST>:443:<VPS_IP> https://<PUBLIC_HOST>/ | head -1
# by IP: empty reply / handshake failure (catch-all)
curl -skI https://<VPS_IP>/
```

### F-10 — Certificate and DNS lifecycle not covered by the original review

**Severity:** Low\
**Where:** original §8 ("TLS", "DNS / domain"), spec §11.5.

Covered in §4: three certificates, Cloudflare token scope and IP restriction, CAA that still permits Cloudflare's CAs, DNSSEC, 64-day Let's Encrypt lifetimes from February 2027, and expiry monitoring. **Fix:** implement §4; add the monitoring cron; add the checks to the sign-off list.

### F-11 — Cloudflare edge configuration can break or bypass the CSP

**Severity:** Low\
**Where:** not visible on Vercel.

Cloudflare can inject scripts into HTML and can terminate TLS at weaker settings than the origin. The CSP was tested without these features.

| Setting | Required value |
| :-- | :-- |
| SSL/TLS mode | **Full (strict)** |
| Minimum TLS version | 1.2 (TLS 1.3 on) |
| Always Use HTTPS | On (this replaces the HTTP→HTTPS redirect Vercel did; origin port 80 returns 444) |
| Automatic HTTPS Rewrites | On |
| HSTS at the edge | Off (nginx sends it; §5 F-08) |
| Rocket Loader | **Off** |
| Web Analytics auto-injection | **Off** (the injected script would be blocked by `script-src 'self'`) |
| Email Address Obfuscation | Off (the site publishes `security@kasaat.in`) |
| Authenticated Origin Pulls | Zone-level, your certificate (F-09) |
| DNSSEC | On |
| WAF managed rules, bot protection | On; rate-limit `/api/public/*` at the edge too |

If Turnstile is added, extend the CSP in `deploy/security-headers.json` (§3.1), regenerate, and re-test. **Verify:** open the proxied hostname with DevTools; the console must show zero CSP violations on `/`, `#pricing`, `#contact` and a `#service/...` route.

### F-12 — Static serving and cache behaviour differs from Vercel

**Severity:** Low\
**Where:** spec §11.4 (`try_files $uri $uri/ /index.html`).

nginx will serve any file under `root`. A stray `.env`, `.git`, backup or source map deployed by mistake becomes public, and `/.well-known/` can be swallowed by the SPA fallback. Vercel's default `cache-control: public, max-age=0, must-revalidate` also disappears.

**Fix:** already in the F-08 vhost: dotfile and `.map` denial, `security.txt` served as `text/plain`, `no-cache` on `index.html`, immutable hashed assets, `autoindex off`, `server_tokens off`. Deploy with `rsync -a --delete website/dist/ …` only (never the repo root). **Verify:** `curl -sI https://<PUBLIC_HOST>/.env` and `/.git/config` return 404; `/.well-known/security.txt` returns `text/plain`.

### F-13 — Host hardening and patching are now your responsibility

**Severity:** Medium if ignored\
**Where:** original review has no host section (Vercel owned it).

- **OS updates:** `unattended-upgrades` for security patches; reboot policy for kernel/OpenSSL updates; patch nginx and Node LTS promptly (`api-public` is internet-facing).
- **SSH:** keys only, no root login, reachable only via `wg0` (spec §11.3). Confirm the VPN works from a second terminal before closing public SSH.
- **Time:** run `chrony` or `systemd-timesyncd`. TOTP and certificate validation both depend on correct time.
- **Service users:** `kasaat` has no login shell and owns only `/var/lib/kasaat`. Keep the spec's systemd sandboxing and add `ProtectKernelTunables=true`, `RestrictAddressFamilies=AF_UNIX AF_INET AF_INET6`, `CapabilityBoundingSet=`.
- **Secrets:** `/etc/kasaat/api.env` mode `0640 root:kasaat`; `/etc/letsencrypt/cloudflare.ini` mode `600`; TLS private keys mode `600`.
- **Backups:** nightly SQLite backup per spec, plus an **encrypted off-box copy** and a quarterly restore test. Backups contain personal data (leads): encrypt and define retention.
- **Monitoring:** uptime check on the public site and `/api/public/event`, certificate expiry (§4.3), disk space, failed systemd units, nginx 4xx/5xx and 429 spikes.
- **Origin IP hygiene:** no unproxied DNS records pointing at the VPS (`mail.`, `ftp.`, old `A` records). Send email through a third-party provider so MX/SPF/headers do not reveal the VPS IP. Check historic DNS exposure with a passive-DNS lookup.

### F-14 — CI covers only `website/`

**Severity:** Info\
**Where:** original F-07, §5.8.

The workflow audits and builds `website/` only. `api-public` and `admin/` introduce the real server-side attack surface. **Fix:** matrix the job over `website`, `admin`, `api` (`npm ci`, `npm audit --omit=dev`, `npm audit --audit-level=high`, `npm run build`), and add `npm run headers:check`. Pin actions to commit SHAs.

### F-15 — No protected staging environment on the VPS

**Severity:** Low\
**Where:** Vercel gave preview URLs with `noindex` and optional deployment protection; the VPS has none.

**Fix:** create `staging-<random>.<PUBLIC_HOST>`, served by the **same nginx config** as production, bound to `10.8.0.1` (VPN only), using the §4.3 wildcard, with `X-Robots-Tag: noindex, nofollow` and no public DNS record. Run the full verification there before any DNS cutover. Apply this to the public site, the admin console, and the API pair.

---

## 6. Cutover plan (Vercel → VPS)

1. **Prepare.** Apply §3.3 to the Vercel test version. Merge the generator and run `npm run headers:check` in CI.
2. **Build the VPS** per the admin spec §11 plus F-13. Issue certificates (§4). Configure Cloudflare edge settings (F-11) but keep the DNS record pointing at Vercel.
3. **Stage.** Deploy to the VPN-only staging host (F-15). Run `deploy/verify-headers.sh` (§9) and the manual checks. Fix findings.
4. **AOP rollout.** `ssl_verify_client optional` → confirm `SUCCESS` → `on` (F-09).
5. **Cut over.** Change the proxied DNS record to the VPS. Re-run the verification against `https://<PUBLIC_HOST>` and directly against the origin.
6. **Raise HSTS** on the ramp in F-08. Submit to the preload list only when decided.
7. **Decommission Vercel.** Delete the Vercel project and `vercel.json`, remove the Vercel integration from GitHub, and confirm `bob-corp-wesbitse.vercel.app` no longer serves the site. A leftover copy with weaker headers is a phishing clone waiting to happen.
8. **Rollback.** Until step 7, rollback is a DNS change back to Vercel. Keep step 7 until the VPS has run cleanly for a few days.

---

## 7. Phase 3.5 — VPS cutover gate (insert before Phase 4)

No production DNS change until every item is checked:

- [ ] Certificates issued, renewal dry-run passes, expiry alerts live (§4).
- [ ] Cloudflare edge settings match F-11; SSL mode Full (strict).
- [ ] AOP enforced with your own certificate; direct-origin test fails (F-09).
- [ ] Header matrix passes on `/`, `/content.json`, `/.well-known/security.txt`, `/assets/*`, a 404 path and `/api/public/event` (§9).
- [ ] No CSP violations in the browser on the proxied host.
- [ ] Dotfiles, `.map` and directory listings return 404 (F-12).
- [ ] Host hardening items in F-13 done; backup restore tested.
- [ ] Staging environment protected (F-15).
- [ ] CI covers `website/`, `admin/`, `api/` (F-14).
- [ ] Spec §12 security checklist and §13 QA checklist complete.

---

## 8. Admin console notes for cutover

- Keep `SERVE_ADMIN_STATIC=false` in production (it exists for SSH-tunnel tests only).
- The admin hostname lives only in `/etc/kasaat/api.env`, the nginx file on the server, and each team member's WireGuard DNS/hosts entry. It must not appear in the repo, in DNS, in `robots.txt`, or in error messages.
- Because HSTS with `includeSubDomains` covers the admin subdomain, never expose the admin vhost over HTTP.
- Public site and admin app remain separate builds and processes; do not merge admin routes into the public bundle.

---

## 9. Verification

### 9.1 `deploy/verify-headers.sh`

```bash
#!/usr/bin/env bash
# Usage: deploy/verify-headers.sh https://host [extra curl args, e.g. --resolve host:443:IP]
set -u
BASE="${1:?usage: verify-headers.sh https://host [curl args]}"; shift
PATHS=("/" "/index.html" "/content.json" "/.well-known/security.txt" "/this-does-not-exist" "/api/public/event")
REQUIRED=("content-security-policy" "strict-transport-security" "x-content-type-options" \
          "x-frame-options" "referrer-policy" "permissions-policy" \
          "cross-origin-opener-policy" "cross-origin-resource-policy")
fail=0
for p in "${PATHS[@]}"; do
  hdrs=$(curl -sSI "$@" "$BASE$p" | tr -d '\r' | tr 'A-Z' 'a-z')
  status=$(printf '%s\n' "$hdrs" | head -1)
  echo "== $p  ($status)"
  for h in "${REQUIRED[@]}"; do
    printf '%s\n' "$hdrs" | grep -q "^$h:" || { echo "   MISSING $h"; fail=1; }
  done
done
printf '%s\n' "$(curl -sSI "$@" "$BASE/.well-known/security.txt" | tr -d '\r' | tr 'A-Z' 'a-z')" \
  | grep -q '^content-type: text/plain' || { echo "security.txt is not text/plain"; fail=1; }
for p in /.env /.git/config /assets/index.js.map; do
  code=$(curl -s -o /dev/null -w '%{http_code}' "$@" "$BASE$p")
  [ "$code" = "404" ] || [ "$code" = "403" ] || { echo "EXPOSED $p -> $code"; fail=1; }
done
exit $fail
```

Run it three times: against staging, against `https://<PUBLIC_HOST>` (through Cloudflare), and against the origin using `--resolve <PUBLIC_HOST>:443:<VPS_IP>` **with** the AOP client certificate (`--cert aop-client.pem --key aop-client.key`).

### 9.2 Exposure and TLS checks

| Check | Command | Expected |
| :-- | :-- | :-- |
| Origin refuses non-Cloudflare | `curl -skI --resolve <PUBLIC_HOST>:443:<VPS_IP> https://<PUBLIC_HOST>/` | not `200` (certificate error or 400) |
| Unknown host gets nothing | `curl -skI https://<VPS_IP>/` | empty reply / handshake failure |
| Admin name not public | `dig +short <ADMIN_HOST> @1.1.1.1` | empty |
| Ports bound locally | `ss -tlnp` | 3001/3002 on `127.0.0.1` only |
| HTTP redirects | `curl -sI http://<PUBLIC_HOST>/` | `301` to HTTPS (from Cloudflare) |
| Old TLS refused | `openssl s_client -connect <PUBLIC_HOST>:443 -tls1_1` | handshake failure |
| Certificates not expiring | §4.3 cron | no alert |
| Edge grade | SSL Labs, securityheaders.com, Mozilla Observatory | A or better |
| HSTS single source | `curl -sI https://<PUBLIC_HOST>/ \| grep -ci strict-transport` | `1` |

---

## 10. Additional sign-off items (append to original §10)

- [ ] `deploy/security-headers.json` is the only place headers are defined; `npm run headers:check` is green in CI.
- [ ] F-08 (revised) public vhost deployed with snippet in every header-defining `location`.
- [ ] F-09 AOP enforced with a zone-level customer certificate; client-cert expiry calendared.
- [ ] F-10 certificates, CAA, DNSSEC, Cloudflare token scope and expiry alerts done.
- [ ] F-11 Cloudflare edge settings applied and CSP re-tested on the proxied host.
- [ ] F-12 dotfile/source-map denial and cache headers verified.
- [ ] F-13 host hardening, off-box encrypted backup and restore test done.
- [ ] F-14 CI covers all three packages.
- [ ] F-15 protected staging host used before cutover.
- [ ] Vercel project and `vercel.json` removed after a clean VPS soak period.
- [ ] HSTS raised on the ramp; preload decision recorded.

---

## 11. References

- Let's Encrypt 64-day certificates: <https://letsencrypt.org/2026/10/07/64-day-certs> and lifetime roadmap <https://letsencrypt.org/2025/12/02/from-90-to-45>
- Cloudflare Origin CA: <https://developers.cloudflare.com/ssl/origin-configuration/origin-ca/>
- Cloudflare Full (strict): <https://developers.cloudflare.com/ssl/origin-configuration/ssl-modes/full-strict/>
- Cloudflare Authenticated Origin Pulls (global, zone-level, per-hostname): <https://developers.cloudflare.com/ssl/origin-configuration/authenticated-origin-pull/>

*Verify the exact certbot, Cloudflare dashboard and nginx directive names against current documentation when you implement, since UI labels and package versions change.*
