# Kasaat Public Website — Security Review & Remediation Plan

**Target:** `/Users/chizu/Downloads/Firm/website`  
**Live test URL:** <https://bob-corp-wesbitse.vercel.app/>  
**Commit reviewed:** `fea148d` — "feat: rebrand to Kasaat and implement Direction F split redesign"  
**Review date:** 2026-12-11  
**Method:** manual source review, deployment-config review, dependency audit (`npm audit`), full git-history secret pattern scan, repository-visibility check, and live response-header testing against the Vercel test deployment.  
**Scope:** the public React 18 + TypeScript + Vite 5 + Tailwind 3 single-page site, its build/deploy configuration, dependencies, live Vercel response, and repository hygiene.  
**Out of scope:** the admin console described in `kasaat-admin-console-spec.md` (not implemented), any backend/API (none exists in this repository), and DNS/email infrastructure (not stored in the repository). The admin console should get its own test URL and review when deployed.

---

## 1. Executive summary

**No Critical or High exploitable vulnerability was found in the reviewed public site.** The site is a client-rendered static marketing site: it has no authentication, no sessions, no database, no server-side data processing, no cookies, and no `localStorage` use. That removes most of the attack surface usually associated with a web application.

The review found **1 Medium, 3 Low, and 4 Informational** issues, plus several verified-clean areas.

| ID | Finding | Severity | Confidence | Effort |
| :--- | :--- | :--- | :--- | :--- |
| F-01 | Incomplete security-header layer (CSP, clickjacking protection, `nosniff`, Referrer-Policy, Permissions-Policy); HSTS is already sent by Vercel | **Low** | Confirmed | ~1 hour |
| F-02 | Vulnerable development/build toolchain: Vite 5.4.21 + esbuild 0.21.5 (8 Vite advisories + 1 esbuild advisory) | **Medium** | Confirmed | 1–2 hours |
| F-03 | Google Fonts loaded from third-party origins on every visit (privacy + supply-chain dependency) | **Low** | Confirmed | ~1 hour |
| F-04 | Internal admin-console and deployment specs are in a public GitHub repository | **Low** | Confirmed | ~1 hour |
| F-05 | Contact/scoping forms are client-side simulations; they report success without sending data | **Info** | Confirmed | 1–2 days (needs backend) |
| F-06 | No `/.well-known/security.txt` or vulnerability-disclosure policy | **Info** | Confirmed | ~15 minutes |
| F-07 | No automated security gates in CI (dependency audit, secret scan, build) | **Info** | Confirmed | ~1 hour |
| F-08 | Future VPS nginx config (in the admin spec) carries the same header gaps and a header-inheritance bug | **Info** | Confirmed | ~30 minutes |

### Highest-value actions, in order

1. **Complete the security-header layer** in `vercel.json` (F-01). This is the highest-impact production-facing change: CSP, clickjacking protection, `nosniff`, Referrer-Policy, and Permissions-Policy are missing. HSTS is already strong on Vercel.
2. **Upgrade Vite and `@vitejs/plugin-react`** and constrain the dev server to loopback (F-02).
3. **Self-host the three font families** and remove the Google Fonts links (F-03). This also allows a stricter CSP.
4. **Move the internal specs out of the public repository** (F-04) and add a `SECURITY.md`/`security.txt` (F-06).
5. **Do not wire the forms to a backend without the server-side controls in §7** (F-05).

### What this means

The public site is in good shape from an application-security standpoint. The remaining work is mostly **hardening the delivery layer** and **reducing third-party trust**. There is no evidence of a current direct compromise path: no secrets were found in the repository or its history, no XSS sink exists, and the production dependency graph is clean.

> **Live verification:** the Vercel test deployment at <https://bob-corp-wesbitse.vercel.app/> was tested on 2026-12-11. It returns **HSTS** (`max-age=63072000; includeSubDomains; preload`) but **no CSP, `X-Frame-Options`, `X-Content-Type-Options`, Referrer-Policy, Permissions-Policy, COOP, or CORP**. See §2.4 for the raw result. The production domain `kasaat.in` did not resolve during the review, so re-run the same checks against the real domain after launch.

---

## 2. Attack surface and assumptions

### 2.1 What an attacker can control

| Entry point | Attacker-controlled? | Reaches | Notes |
| :--- | :--- | :--- | :--- |
| URL fragment (`#...`) | Yes | `App.tsx` hash router | Only used to look up a static service ID; never inserted into HTML. |
| Form fields (name, email, company, domain, notes, message) | Yes | React state | Rendered only as escaped React text; no network request today. |
| HTTP request headers / path | Yes | Vercel static edge | No server-side logic reads them. |
| Dev server (only while `npm run dev` runs) | Yes, from the developer's browser | Vite 5 / esbuild | Relevant to F-02. |
| Repository content | Yes, if the reader can see the public repo | GitHub | Relevant to F-04. |

### 2.2 What the site does **not** have

- No login, registration, password reset, MFA, or session cookies.
- No API routes, serverless functions, or backend code in this repository.
- No database, file uploads, or server-side rendering.
- No `localStorage`, `sessionStorage`, `document.cookie`, `postMessage`, `eval`, `new Function`, `document.write`, `innerHTML`, or `dangerouslySetInnerHTML`.
- No analytics, advertising pixels, or tracking scripts.
- No external `<script>` tags. The only external asset is Google Fonts (F-03).

### 2.3 Deployment assumptions

- The site is built with `npm run build` (`tsc && vite build`) and deployed as static files on Vercel.
- `vercel.json` rewrites every path to `/index.html` for hash routing.
- A future deployment may move to a VPS behind nginx, as described in `kasaat-admin-console-spec.md`. F-08 covers that path.

### 2.4 Live test result (2026-12-11)

Test URL: <https://bob-corp-wesbitse.vercel.app/>

```text
HTTP/2 200
server: Vercel
strict-transport-security: max-age=63072000; includeSubDomains; preload
access-control-allow-origin: *
cache-control: public, max-age=0, must-revalidate
content-type: text/html; charset=utf-8
```

| Header / check | Live result | Assessment |
| :--- | :--- | :--- |
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains; preload` | **Present and strong** (Vercel default). Do not downgrade it. |
| `Content-Security-Policy` | absent | F-01 |
| `X-Frame-Options` | absent | F-01 |
| `X-Content-Type-Options` | absent | F-01 |
| `Referrer-Policy` | absent | F-01 |
| `Permissions-Policy` | absent | F-01 |
| `Cross-Origin-Opener-Policy` | absent | F-01 |
| `Cross-Origin-Resource-Policy` | absent | F-01 |
| `Access-Control-Allow-Origin` | `*` | Expected for public static assets; not a finding. Do not add credentials or private data to these responses. |
| `/.well-known/security.txt` | `200 text/html` (SPA fallback) | File is not present; F-06. Add it and verify it returns `text/plain`, not `index.html`. |
| Google Fonts | loaded from `fonts.googleapis.com` / `fonts.gstatic.com` | F-03 |

The deployment serves the current `dist/index.html` (same title, favicon, font links, and hashed bundle as the local build), so the live test reflects the reviewed commit.

---

## 3. Findings

### F-01 — Incomplete security-header layer (CSP, clickjacking, MIME, referrer, permissions)

**Severity:** Low  
**Confidence:** Confirmed  
**Where:** `vercel.json:1-9` (no `headers` block); live response at <https://bob-corp-wesbitse.vercel.app/>; future VPS config in `kasaat-admin-console-spec.md:599-600`.

#### Why it matters

The live test deployment **already sends a strong HSTS header** — `strict-transport-security: max-age=63072000; includeSubDomains; preload` — so SSL stripping is not an open gap on Vercel. The remaining headers are missing, and each has a distinct consequence:

| Control | Live status | Practical consequence |
| :--- | :--- | :--- |
| `Strict-Transport-Security` | **Present** (`max-age=63072000; includeSubDomains; preload`) | Not a finding on Vercel. Do not override it with a weaker value. The future nginx vhost does need it (F-08). |
| `frame-ancestors` / `X-Frame-Options` | Missing | Any site can frame `kasaat.in`. An attacker can overlay the real site and trick a visitor into entering scoping data or clicking a CTA (clickjacking). Impact today is limited because the forms do not transmit; it becomes a PII-submission vector once the forms are wired. |
| `Content-Security-Policy` | Missing | If a DOM XSS is ever introduced (now or in a future content/CMS integration), there is no browser-side mitigation. CSP also restricts unexpected third-party script/style/connect origins. |
| `X-Content-Type-Options: nosniff` | Missing | Browsers may MIME-sniff responses; low risk on a static site, but cheap to fix. |
| `Referrer-Policy` | Missing | Older browsers may send full URLs (including fragments) to third parties. The current Google Fonts request is the main recipient (see F-03). |
| `Permissions-Policy` | Missing | Camera, microphone, geolocation, payment, USB, and browsing-topics APIs are not explicitly disabled. The site does not use them, so this is defense in depth. |
| COOP/CORP | Missing | No cross-origin isolation. Low risk with no popups or sensitive resources, but standard hardening. |

**Attack path (clickjacking):**
1. Attacker registers `kasaat-offer.example` and embeds `<iframe src="https://bob-corp-wesbitse.vercel.app/">`.
2. Because no `X-Frame-Options` or `frame-ancestors` is sent, the site renders inside the iframe.
3. Attacker overlays transparent UI or uses the framed page to convince the visitor they are submitting a legitimate scoping request.
4. Today the form is client-side only (F-05), so the data never reaches Kasaat; after a backend is wired, the visitor's name, work email, company, and target domain would be sent to Kasaat under false pretenses. That is a reputational and social-engineering issue, not a compromise of the visitor's account.

**SSL stripping:** not applicable to the current Vercel deployment because HSTS is present. It becomes applicable if the site moves to the VPS nginx configuration in `kasaat-admin-console-spec.md`, which does not set HSTS on the public vhost (F-08).

#### Fix

Add a single header block in `vercel.json` (full file in §5.1). The final CSP assumes the fonts are self-hosted per F-03. If you deploy the header change before self-hosting the fonts, use the interim CSP in §5.10.

Roll out in this order:
1. Deploy the CSP as `Content-Security-Policy-Report-Only` on a preview URL. Check the browser console and Vercel logs for violations.
2. Fix any blocked resource, then switch the header name to `Content-Security-Policy`.
3. Leave Vercel's HSTS default in place. If you add HSTS to `vercel.json` for portability, use the same or stronger value (`max-age=63072000; includeSubDomains; preload`). **Do not replace it with `max-age=31536000; includeSubDomains`** — that removes `preload` and shortens the max-age, which is a downgrade.
4. For the future nginx vhost, add HSTS only after confirming every subdomain serves HTTPS.

**Minimal patch:** the `headers` block in §5.1.  
**Root-cause fix:** keep the header policy in one reviewed file (`vercel.json`) and mirror it in the nginx snippet (§5.7) so both deployment paths stay consistent.

#### Verification

```bash
# Against the live test deployment
curl -sSI https://bob-corp-wesbitse.vercel.app/ | grep -Ei \
  'content-security-policy|strict-transport-security|x-content-type-options|x-frame-options|referrer-policy|permissions-policy|cross-origin'
```

Expected after the fix:

| Header | Expected |
| :--- | :--- |
| `strict-transport-security` | `max-age=63072000; includeSubDomains; preload` (or stronger) |
| `content-security-policy` | the §5.1 policy |
| `x-frame-options` | `DENY` |
| `x-content-type-options` | `nosniff` |
| `referrer-policy` | `strict-origin-when-cross-origin` |
| `permissions-policy` | the §5.1 policy |
| `cross-origin-opener-policy` | `same-origin` |
| `cross-origin-resource-policy` | `same-origin` |

Then:
- Open a local HTML file containing `<iframe src="https://bob-corp-wesbitse.vercel.app/"></iframe>`; the frame must be blocked.
- Check <https://securityheaders.com> and <https://observatory.mozilla.org>.
- Confirm the browser console shows no CSP violations on `/`, `#pricing`, `#contact`, and a `#service/...` route.

#### Existing mitigating controls

- Vercel sends HSTS `max-age=63072000; includeSubDomains; preload` (confirmed live).
- Vercel terminates TLS and redirects HTTP→HTTPS.
- Vercel preview deployments receive `X-Robots-Tag: noindex` by default.
- There is no XSS sink today (see §4).
- There are no sessions, credentials, or state-changing server actions to steal.
- The forms do not transmit data today (F-05), which limits clickjacking impact.

---

### F-02 — Vulnerable development/build toolchain (Vite 5.4.21 + esbuild 0.21.5)

**Severity:** Medium  
**Confidence:** Confirmed  
**Where:** `package.json:18` (`@vitejs/plugin-react: ^4.3.1`), `package.json:23` (`vite: ^5.3.1`); `package-lock.json:1603-1607` (esbuild 0.21.5), `package-lock.json:2653-2656` (Vite 5.4.21).

#### What `npm audit` reports

`npm audit` reports 2 vulnerable packages: **Vite (high)** and **esbuild (moderate)**. The Vite entry aggregates 8 advisories:

| Advisory | Severity | Affected range |
| :--- | :--- | :--- |
| `GHSA-587h-7wmj-h5pm` — launch-editor `fs.existsSync()` bypass on Windows | High | `<=6.4.3` |
| `GHSA-rq7h-c2jc-7f22` — files outside `server.fs.allow` served on non-Windows | Moderate | `<=6.4.3` |
| `GHSA-4w7w-66w2-5vf9` — path traversal in optimized deps `.map` handling | Moderate | `<=6.4.1` |
| `GHSA-v6wh-96g9-6wx3` — launch-editor NTLMv2 hash disclosure via UNC path (Windows) | Moderate | `<=6.4.2` |
| `GHSA-698v-4r3x-3vcv` — launch-editor `escapeCmdArgs()` `%` escaping (Windows) | Moderate | `<=6.4.3` |
| `GHSA-r825-w8mm-5pxw` — launch-editor CLI flag misinterpretation → command execution | Moderate | `<=6.4.3` |
| `GHSA-fx2h-pf6j-xcff` — `server.fs.deny` bypass on Windows alternate paths | Moderate | `<=6.4.2` |
| `GHSA-9jrq-w75r-8gcw` — cross-origin script execution through Vite custom middleware | Low | `<=6.4.3` |
| `GHSA-67mh-4wv8-2f99` — esbuild dev server allows any website to send requests and read responses | Moderate | `<=0.24.2` |

**Production impact is low:** `npm run build` emits static HTML/CSS/JS and does not ship Vite or esbuild to visitors. The risk is to the **developer workstation and the development server**.

**Attack path:**
1. A developer runs `npm run dev` and leaves it running.
2. The developer visits a malicious website in the same browser.
3. The malicious page issues requests to `http://localhost:3000` (or the configured dev port). The vulnerable esbuild/Vite dev server responds with permissive CORS and, depending on the advisory, can expose files outside the project root or invoke the editor integration.
4. On Windows, the launch-editor advisories can lead to command execution for some editor configurations.
5. If the dev server was started with `--host` (not the default, but common on shared networks), LAN attackers can reach it directly.

**Impact:** source-code disclosure, developer-workstation compromise, and potential lateral movement from a developer machine. No production visitor data is exposed.

#### Fix

Upgrade to a fixed Vite line. The low-churn path is:

```bash
npm install -D vite@7.3.8 @vitejs/plugin-react@5.2.0
```

`@vitejs/plugin-react@5.2.0` supports Vite 4–8, so this is a small migration. Vite 7 requires Node `>=20.19` or `>=22.12`; the current machine is Node 26.13.0, and Vercel's default Node version is suitable. Add an `engines` field (§5.3) so the requirement is explicit.

**Validated in an isolated copy on 2026-12-11:** installing `vite@7.3.8` + `@vitejs/plugin-react@5.2.0` produced `npm audit` → **0 vulnerabilities** and a successful `npm run build` (Vite 7.3.8, 60 modules transformed). The commands in §5.3 are therefore tested, not theoretical.

If you prefer to stay on the newest major, `vite@8.4.2` is the npm-recommended fix, but it requires `@vitejs/plugin-react@6.3.1` and its additional peers (`oxc-transform-react`, `@rolldown/plugin-babel`, `babel-plugin-react-compiler`). That is a larger migration for no production-security gain. Take the Vite 7 path now; plan Vite 8 separately.

Also constrain the dev server in `vite.config.ts` (§5.6):

```ts
server: {
  host: '127.0.0.1',
  port: 3000,
  strictPort: true,
  cors: false,
  open: false,
}
```

`cors: false` is an interim mitigation for the esbuild advisory; the upgrade is the root fix. `host: '127.0.0.1'` prevents LAN exposure.

**Verification:**

```bash
npm ci
npm audit            # expect: found 0 vulnerabilities
npm run build        # expect: successful tsc + vite build
npm run dev          # smoke-test the site, hash routes, and modal
```

> **Note:** `npm audit --omit=dev` already reports **0 vulnerabilities**. The production dependency graph (React/ReactDOM) is clean. This finding is about the build/dev toolchain.

#### Existing mitigating controls

- `vite.config.ts` does not set `server.host`, so Vite binds to loopback by default.
- The production artifact is static; Vite/esbuild are not served.
- The project is not exposed via a public dev-server URL.

---

### F-03 — Google Fonts loaded from third-party origins

**Severity:** Low  
**Confidence:** Confirmed  
**Where:** `index.html:9-11`

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
```

#### Why it matters

Every visitor's browser makes requests to `fonts.googleapis.com` and `fonts.gstatic.com`. Google receives the visitor's IP address, User-Agent, and at least the origin of the page. The stylesheet is not integrity-pinned, so its contents can change at any time and are outside Kasaat's control. This is:

- a **privacy/compliance** issue for a security firm that claims confidential handling (EU GDPR / India DPDP considerations);
- a **supply-chain dependency**: a third-party CSS/font compromise or outage affects the site;
- inconsistent with the admin-console spec's own rule: "No external requests from the admin UI: no Google Fonts, no CDN scripts" (`kasaat-admin-console-spec.md:31`).

No credential or session data is exposed. The practical impact is visitor-IP disclosure and loss of control over a visual asset.

#### Fix

Self-host the exact families and weights already in use:

```bash
npm install @fontsource/inter@5.3.1 @fontsource/space-grotesk@5.3.1 @fontsource/jetbrains-mono@5.3.1
```

Remove the three Google Fonts `<link>` tags from `index.html` and import the weights in `src/main.tsx` (§5.4). The font files are then bundled into `dist/assets/*.woff2`, served from the same origin, and covered by the strict `font-src 'self'` CSP.

**Verification:**

- DevTools → Network → filter `fonts.googleapis.com` and `fonts.gstatic.com`: zero requests.
- `npm run build` emits `.woff2` files under `dist/assets/`.
- The visual result matches the current typography (Space Grotesk headings, Inter body, JetBrains Mono labels).
- `curl -sSI https://<domain>/ | grep -i content-security-policy` shows `font-src 'self'`.

#### Existing mitigating controls

- Google Fonts is served over HTTPS.
- The site has no cookies or analytics that could be correlated with the font request.
- Fallback font stacks are defined in `tailwind.config.js`.

---

### F-04 — Internal admin-console and deployment specs are in a public GitHub repository

**Severity:** Low  
**Confidence:** Confirmed  
**Where:** GitHub repository `Fnc-Jit/Bob-corp-wesbitse` is **public** (`"private": false`, `"visibility": "public"`); tracked files include:

- `kasaat-admin-console-spec.md`
- `kasaat-direction-f-change-spec.md`
- `kasaat-website-content-spec.md`

#### Why it matters

The admin spec is an internal implementation plan. It documents:

- the VPN-only admin model (`WireGuard wg0`, `10.8.0.0/24`);
- internal ports (`3001` admin, `3002` public);
- SQLite storage and schema;
- the login flow (password + TOTP, challenge cookie, lockout);
- endpoint names and role model;
- session cookie rules, CSRF header name, rate limits;
- nginx topology, UFW rules, certificate strategy, backup strategy, and a security checklist.

No live secrets, real hostnames, or credentials were found. The spec uses placeholders such as `<ADMIN_HOST>` and `<PUBLIC_HOST>`. The impact is **reconnaissance enablement**: an attacker who plans to target the future console gets the architecture, endpoint names, and control thresholds for free. It also discloses the roadmap and internal security assumptions.

#### Fix

Choose one:

1. **Make the repository private** if the project is proprietary and the public source is not intentional. Vercel can deploy from a private repo.
2. **Move the internal specs to a private repository** and remove them from the public one. Because the repo is public, deleting the files in a new commit does **not** remove them from history. Use `git filter-repo` (or the BFG Repo-Cleaner) to purge the paths from all history, then force-push and ask GitHub Support to purge cached views if needed.
3. If the public repo must remain, replace the specs with a short, sanitized architecture overview that omits ports, endpoint names, rate-limit values, and deployment topology.

Also:
- Add a `SECURITY.md` with a disclosure contact and scope.
- Enable GitHub secret scanning, Dependabot alerts, and private vulnerability reporting.
- Run a secret scanner over all history:

```bash
gitleaks detect --source . --log-opts="--all" --verbose
```

**Verification:**

```bash
git log --all --name-only --pretty=format: | sort -u | grep -iE 'spec|admin|deploy'
```

The output should contain only files you intend to publish.

#### Existing mitigating controls

- The spec deliberately uses placeholders instead of the real admin hostname.
- No secrets, private keys, or live credentials were found in the working tree or full git history.
- `.env` files are gitignored.

---

### F-05 — Contact and scoping forms report success without sending data

**Severity:** Info (functional/business risk, not a vulnerability)  
**Confidence:** Confirmed  
**Where:** `src/App.tsx:95-107` (modal form), `src/pages/Contact.tsx:62-71` (contact page form)

Both handlers validate fields and then run:

```ts
setTimeout(() => {
  setIsSubmitting(false);
  setIsSubmitted(true);
}, 600);
```

There is no `fetch`, `XMLHttpRequest`, `mailto:`, or third-party form service. The visitor sees "Scoping Request Received" but no data leaves the browser.

#### Why it is listed

- **Business risk:** every scoping request submitted through the site is lost. For a firm selling security assessments, that is a direct revenue and trust issue.
- **Security-relevant if wired naively later:** a lead form collects name, work email, company, target domain, and free-text scope notes. A hastily added backend can introduce PII leaks, spam, HTML injection in notification emails, and unbounded input.
- **Current privacy impact:** the data stays in React memory and is cleared on reload; it is not transmitted or persisted. There is no current data exposure.

#### Fix

Implement a real endpoint before launch. Minimum requirements are in §7. In particular:

- Submit with `method="post"` (never the default GET) so PII cannot end up in the URL, browser history, or server access logs.
- Validate and length-limit every field server-side.
- Rate-limit and add bot protection.
- Return a generic error to the client; log details server-side without PII.
- Only show the success state after a 2xx response.

If you are not ready to run a backend, change the copy to make the current behavior honest (for example, "Email us at security@kasaat.in") rather than claiming the request was received.

#### Verification

- Browser DevTools → Network: submitting the form must produce one `POST` to the expected endpoint.
- The server must reject invalid/oversized payloads.
- The success screen appears only after a 2xx response; a 4xx/5xx shows a retryable error.
- No PII appears in the URL, `Referer`, or application logs.

#### Existing mitigating controls

- Client-side validation is present for required fields and email shape.
- React escapes all rendered values, so the confirmation screen does not introduce XSS.
- No data is persisted or transmitted today.

---

### F-06 — No `/.well-known/security.txt` or vulnerability-disclosure policy

**Severity:** Info  
**Confidence:** Confirmed  
**Where:** `public/` contains only `astronaut.png` and `logo.png`; no `security.txt`, `SECURITY.md`, or disclosure page.

#### Why it matters

A security firm should make it trivial for a researcher to report an issue. Without `security.txt`, reports may go to a personal inbox, a generic contact form, or social media. The site already publishes `security@kasaat.in` (`src/pages/Contact.tsx:268`), but there is no machine-readable policy, expiry, or canonical URL.

**Live check:** `https://bob-corp-wesbitse.vercel.app/.well-known/security.txt` currently returns `200 text/html` — the SPA fallback (`index.html`), not a valid `security.txt`. This is expected while the file is absent, but it means the path cannot be used as evidence of a disclosure policy.

#### Fix

Add `public/.well-known/security.txt` (and optionally a redirect from `/security.txt`) with:

```text
Contact: mailto:security@kasaat.in
Expires: 2027-06-30T00:00:00.000Z
Canonical: https://kasaat.in/.well-known/security.txt
Policy: https://kasaat.in/#data-privacy
Preferred-Languages: en
```

Add a PGP key later if you want encrypted reports. Keep `Expires` less than a year out and update it annually.

**Verification:**

```bash
curl -sS https://<domain>/.well-known/security.txt
curl -sSI https://<domain>/.well-known/security.txt | grep -i content-type
# expect: text/plain
```

If the SPA catch-all rewrite intercepts the file, verify with `curl -i` that the response is the text file rather than `index.html`; if not, serve it before the rewrite (Vercel normally serves existing static files first, but confirm on the real deployment).

#### Existing mitigating controls

- The contact page already displays a security email address.
- The admin spec includes a security checklist, which can seed a public disclosure policy.

---

### F-07 — No automated security gates in CI

**Severity:** Info  
**Confidence:** Confirmed  
**Where:** no `.github/workflows/` directory.

#### Why it matters

Nothing currently prevents a dependency regression, a committed secret, or a broken build from reaching `main`. The repository is public, which raises the value of secret scanning and dependency review. The Vite advisory in F-02 would have been caught by a CI `npm audit` gate.

#### Fix

Add a small workflow (§5.8) that runs on pushes and pull requests:

- `npm ci`
- `npm audit --omit=dev` (production dependencies)
- `npm audit --audit-level=high` (full tree, including dev)
- `npm run build`
- `gitleaks` over full history

Enable GitHub Dependabot alerts and security updates. Pin third-party actions to commit SHAs, not floating tags.

#### Verification

- Open a pull request that upgrades a dependency; the audit job must run and pass.
- Introduce a dummy secret in a test branch; the gitleaks job must fail.
- Confirm the workflow has read-only `contents` permission except where required.

#### Existing mitigating controls

- `package-lock.json` is committed, so installs are reproducible.
- The lockfile resolves only from `registry.npmjs.org` (no custom registry).
- No GitHub Actions currently exist, so there is no inherited workflow-permission risk.

---

### F-08 — Future VPS nginx config has the same header gaps and an inheritance bug

**Severity:** Info (not deployed; relevant when the VPS plan is implemented)  
**Confidence:** Confirmed  
**Where:** `kasaat-admin-console-spec.md:578-624` (public nginx), `:626-661` (admin nginx), `:638` (TLS protocols)

#### Observations

1. **Public vhost sends only two security headers** (`:599-600`):
   ```nginx
   add_header X-Content-Type-Options nosniff always;
   add_header Referrer-Policy strict-origin-when-cross-origin always;
   ```
   No CSP, HSTS, `X-Frame-Options`, Permissions-Policy, COOP, or CORP. This repeats F-01 on the VPS path.
2. **TLS protocols are set only on the admin vhost** (`:638`). The public vhost relies on nginx defaults, which may still allow TLS 1.0/1.1 depending on the build. Add `ssl_protocols TLSv1.2 TLSv1.3;`.
3. **nginx `add_header` inheritance bug:** `location = /content.json` has its own `add_header Cache-Control` (`:604`). In nginx, a `location` that defines any `add_header` does **not** inherit the server-level headers. `/content.json` therefore loses `X-Content-Type-Options`, `Referrer-Policy`, and any future CSP/HSTS unless they are repeated or included in that location.
4. **Admin CSP is good** (`:646`), but the public site should have an equivalent policy (with `font-src 'self'` after F-03).

#### Fix

Use a shared include in every `server` and `location` that defines its own headers:

```nginx
# /etc/nginx/snippets/kasaat-security-headers.conf
add_header Content-Security-Policy "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; frame-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests" always;
add_header Strict-Transport-Security "max-age=63072000; includeSubDomains" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-Frame-Options "DENY" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header Permissions-Policy "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()" always;
add_header Cross-Origin-Opener-Policy "same-origin" always;
add_header Cross-Origin-Resource-Policy "same-origin" always;
```

Add `; preload` to the HSTS value only if the domain is actually submitted to <https://hstspreload.org>; otherwise keep the value above. Do not use a shorter `max-age` than the current Vercel deployment.

```nginx
server {
  listen 443 ssl http2;
  server_name <PUBLIC_HOST> www.<PUBLIC_HOST>;
  ssl_protocols TLSv1.2 TLSv1.3;
  include /etc/nginx/snippets/kasaat-security-headers.conf;

  location = /content.json {
    alias /var/www/kasaat/content/content.json;
    include /etc/nginx/snippets/kasaat-security-headers.conf;
    add_header Cache-Control "public, max-age=60";
  }
  # ...other locations that add headers must also include the snippet...
}
```

**Verification:** `nginx -t`, `curl -sSI https://<PUBLIC_HOST>/`, `curl -sSI https://<PUBLIC_HOST>/content.json`, and `curl -sSI https://<PUBLIC_HOST>/.well-known/security.txt`. Every response should carry HSTS, CSP, `nosniff`, `X-Frame-Options`, and Referrer-Policy.

#### Existing mitigating controls

- The admin vhost already has a strong CSP, HSTS, `X-Frame-Options: DENY`, `noindex`, and a VPN-only bind.
- The spec's deploy checklist includes a security section.
- The public origin is intended to sit behind Cloudflare with UFW restricted to Cloudflare ranges.

---

## 4. Verified clean (no findings)

These were checked and should be recorded as evidence that the review was not limited to the items above.

| Area | Result | Evidence |
| :--- | :--- | :--- |
| XSS / HTML injection | **No sink found.** No `dangerouslySetInnerHTML`, `innerHTML`, `outerHTML`, `document.write`, `eval`, or `new Function`. All user-controlled values are rendered as React text nodes. | `grep` over `src/` returned no matches for those APIs. |
| Hash routing / DOM XSS | **Safe.** `window.location.hash` is compared against static page names and static service IDs. Unknown values fall back to the home page. It is never interpolated into HTML or used as a URL. | `src/App.tsx:38-61` |
| Open redirect | **None.** Navigation targets are static `PageRoute` values; there is no `window.location = userInput` or `href` sourced from the URL. | `src/App.tsx`, `Navbar.tsx`, `Footer.tsx` |
| Reverse tabnabbing | **None.** No `target="_blank"` links, and no external links at all. | `grep` for `target=` returned no matches. |
| `rel="noopener"` | **Not applicable** for the same reason. | — |
| Secrets in the repository | **No evidence found.** A pattern scan over tracked files and full `git log --all -p` found no API keys, tokens, private keys, or live credentials. `.env` is gitignored. | `git log --all -p`, `.gitignore` |
| Production dependencies | **Clean.** `npm audit --omit=dev` → 0 vulnerabilities. | npm audit |
| Lockfile integrity | **Good.** `package-lock.json` is committed and resolves only from `registry.npmjs.org`. | `package-lock.json` |
| Source maps in production | **None.** `dist/assets/*.js` and `*.css` contain no `sourceMappingURL`. | `grep -c sourceMappingURL dist/assets/*` |
| Cookies / storage | **None.** No `document.cookie`, `localStorage`, or `sessionStorage`. | `grep` over `src/` |
| External scripts | **None.** The only external subresource is Google Fonts (F-03). | `index.html` |
| `dangerouslySetInnerHTML` in dependencies | **Not user-controlled.** React escapes text; the site passes no server data into HTML. | Manual review |
| CORS | **Not applicable.** No API routes or `fetch` calls in the site. | Manual review |
| CSRF | **Not applicable.** No state-changing server actions. | Manual review |
| SQL injection / command injection | **Not applicable.** No SQL, shell, or server code in this repository. | Manual review |
| File upload / path traversal | **Not applicable.** No uploads or file-serving logic. | Manual review |
| PII in URLs | **Not currently reachable.** The forms are client-side only and the app is client-rendered, so there is no form without JavaScript. Still, use `method="post"` when wiring a backend (§7). | Manual review |

---

## 5. Ready-to-apply patches

### 5.1 `vercel.json` — final headers (after fonts are self-hosted)

Replace the current file with:

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ],
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "Content-Security-Policy",
          "value": "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; frame-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests"
        },
        {
          "key": "Strict-Transport-Security",
          "value": "max-age=63072000; includeSubDomains; preload"
        },
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
        {
          "key": "Permissions-Policy",
          "value": "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()"
        },
        { "key": "Cross-Origin-Opener-Policy", "value": "same-origin" },
        { "key": "Cross-Origin-Resource-Policy", "value": "same-origin" }
      ]
    }
  ],
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite"
}
```

Notes:

- `style-src 'unsafe-inline'` is currently required because several components use React `style={{ ... }}` attributes (for example `src/components/home/Hero.tsx:23-26` and `:50`). If you later move those to Tailwind classes, you can drop `'unsafe-inline'`.
- `font-src 'self'` assumes F-03 is fixed. Until then, use the interim CSP in §5.10.
- `form-action 'self'` assumes the future lead endpoint is on the same origin. If you use a separate API domain, add it explicitly.
- Vercel already sends `strict-transport-security: max-age=63072000; includeSubDomains; preload` (confirmed live on the test URL). The value above matches it so the configuration is portable to nginx; it does not weaken the current behavior. HSTS `includeSubDomains` requires every subdomain to support HTTPS. Before applying this to a custom domain, verify that, and submit the domain at <https://hstspreload.org> if you intend to keep `preload`. If any subdomain is HTTP-only, use a narrower HSTS policy instead of breaking it.

### 5.2 `index.html` — remove third-party font links

Delete these three lines (`index.html:9-11`):

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
```

Keep the favicon, viewport, title, and description unchanged.

### 5.3 `package.json` — dependencies, scripts, and Node floor

Install:

```bash
npm install @fontsource/inter@5.3.1 @fontsource/space-grotesk@5.3.1 @fontsource/jetbrains-mono@5.3.1
npm install -D vite@7.3.8 @vitejs/plugin-react@5.2.0
```

Add an `engines` field so the Vite requirement is explicit:

```json
{
  "engines": {
    "node": ">=20.19"
  }
}
```

The resulting `devDependencies` should include `vite: ^7.3.8` and `@vitejs/plugin-react: ^5.2.0`; the three `@fontsource` packages belong in `dependencies` because they are imported by `src/main.tsx`.

### 5.4 `src/main.tsx` — self-hosted font imports

```tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/inter/800.css';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/600.css';
import '@fontsource/space-grotesk/700.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/600.css';
import { App } from './App';
import './styles/tokens.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

### 5.5 `public/.well-known/security.txt` — disclosure policy

```text
Contact: mailto:security@kasaat.in
Expires: 2027-06-30T00:00:00.000Z
Canonical: https://kasaat.in/.well-known/security.txt
Policy: https://kasaat.in/#data-privacy
Preferred-Languages: en
```

Add `SECURITY.md` at the repository root with the same contact, scope, safe-harbor statement, and expected response time.

### 5.6 `vite.config.ts` — loopback-only dev server

```ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: '127.0.0.1',
    port: 3000,
    strictPort: true,
    cors: false,
    open: false,
  },
  preview: {
    host: '127.0.0.1',
    port: 4173,
    strictPort: true,
  },
});
```

### 5.7 nginx security-header snippet (future VPS)

Use the snippet in F-08. Include it in every `server` and in every `location` that defines its own `add_header`. Add `ssl_protocols TLSv1.2 TLSv1.3;` to the public vhost.

### 5.8 `.github/workflows/security.yml` — CI gates

```yaml
name: security

on:
  push:
    branches: [main]
  pull_request:

permissions:
  contents: read

jobs:
  audit-build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm audit --omit=dev
      - run: npm audit --audit-level=high
      - run: npm run build

  secrets:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
      - uses: gitleaks/gitleaks-action@v2
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
```

Pin `actions/checkout`, `actions/setup-node`, and `gitleaks-action` to full commit SHAs before production use. The tags above are for readability.

### 5.9 `.gitignore` — ignore Vercel CLI metadata

Add:

```gitignore
# Vercel CLI
.vercel/
```

### 5.10 Interim CSP if fonts are not yet self-hosted

Use this only during the transition. It allows the existing Google Fonts origins so the site does not break:

```text
default-src 'self';
script-src 'self';
style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
font-src 'self' https://fonts.gstatic.com;
img-src 'self' data:;
connect-src 'self';
object-src 'none';
frame-src 'none';
base-uri 'none';
form-action 'self';
frame-ancestors 'none';
upgrade-insecure-requests
```

Deploy it as `Content-Security-Policy-Report-Only` first, check for violations, then enforce. Switch to the strict §5.1 policy after F-03 is fixed.

---

## 6. Rollout and verification

### Phase 1 — Production hardening (today)

1. Apply §5.1 (headers), §5.2–5.4 (self-hosted fonts), and §5.3/§5.6 (Vite upgrade + loopback dev server).
2. Deploy a preview.
3. Run the header, font, and audit checks below.
4. Promote to production.

### Phase 2 — Repository and disclosure (this week)

1. Decide F-04: private repo or private specs. If removing specs, rewrite history.
2. Add §5.5 (`security.txt`) and `SECURITY.md`.
3. Add §5.8 (CI) and enable Dependabot alerts.
4. Add `.vercel/` to `.gitignore`.
5. Enable GitHub 2FA, secret scanning, and private vulnerability reporting.

### Phase 3 — Before lead capture goes live

1. Implement the backend and the controls in §7.
2. Add a privacy policy and update the footer link to a real page.
3. Configure SPF/DKIM/DMARC and test form notification emails.
4. Load-test rate limits and verify PII is absent from logs.

### Phase 4 — Before the admin console ships

1. Apply F-08 to the nginx configs.
2. Keep the admin console on a private hostname, VPN-only, with the spec's auth controls.
3. Run the spec's own security checklist (`kasaat-admin-console-spec.md:705-719`) before exposing anything.
4. Add the admin console's test URL to this document when it exists, then repeat the header checks, login-throttling checks, and the "not reachable from the public internet" checks from the spec.

### Verification commands

Use the current test deployment first, then repeat against the production domain after launch:

```bash
BASE=https://bob-corp-wesbitse.vercel.app

# 1. Dependency audit
npm ci
npm audit --omit=dev
npm audit

# 2. Build
npm run build

# 3. Headers
curl -sSI "$BASE/" | grep -Ei \
  'content-security-policy|strict-transport-security|x-content-type-options|x-frame-options|referrer-policy|permissions-policy|cross-origin'

# 4. Security.txt (current test URL returns the SPA fallback until the file is added)
curl -sS "$BASE/.well-known/security.txt"
curl -sSI "$BASE/.well-known/security.txt" | grep -i content-type

# 5. Fonts are first-party
# DevTools -> Network -> filter "fonts.googleapis.com" and "fonts.gstatic.com" -> expect 0 requests

# 6. No secrets in history
gitleaks detect --source . --log-opts="--all" --verbose

# 7. Confirm production bundle has no source maps
grep -R "sourceMappingURL" dist/assets || echo "no source maps"
```

**Baseline (before fixes) on the test URL:** HSTS is present; CSP, `X-Frame-Options`, `X-Content-Type-Options`, Referrer-Policy, Permissions-Policy, COOP, and CORP are absent; `/.well-known/security.txt` returns `text/html` (the SPA fallback). After the fixes, all checks below should pass.

### Expected results

| Check | Expected |
| :--- | :--- |
| `npm audit --omit=dev` | `found 0 vulnerabilities` |
| `npm audit` | `found 0 vulnerabilities` after F-02 |
| `npm run build` | exits 0; `dist/index.html` + hashed assets |
| CSP header | present, no browser violations |
| HSTS header | present (`max-age=63072000; includeSubDomains; preload`; do not downgrade) |
| `X-Frame-Options` | `DENY` |
| `X-Content-Type-Options` | `nosniff` |
| Referrer-Policy | `strict-origin-when-cross-origin` |
| Fonts | only same-origin `assets/*.woff2` |
| `security.txt` | `200`, `text/plain` |
| Secrets scan | no leaks |

---

## 7. Security requirements for the future lead backend

Do not wire the forms until these are implemented and tested. This section is deliberately specific because F-05 is the most likely place for a future regression.

### 7.1 Request handling

- Accept **`POST` only**; reject `GET` and other methods with `405`.
- Require `Content-Type: application/json` (or a form content type with an explicit parser); reject unexpected types.
- Enforce a small body limit (for example 16 KB) at the edge/proxy and in the application.
- Use a strict server-side schema (Zod, Valibot, or equivalent). Validate every field: type, length, allowed characters, email format, domain format, enum values for service/timeline.
- Normalize domains with a real parser (punycode/IDNA); reject control characters and header-injection sequences (`\r`, `\n`).
- Never trust client-side validation; it is UX only.

### 7.2 Abuse controls

- Rate-limit per IP **and** per normalized email/domain. Return `429` with `Retry-After`.
- Add a bot challenge (Cloudflare Turnstile, hCaptcha, or equivalent) and a honeypot field.
- Log rate-limit hits and alert on spikes.
- Consider blocking disposable email domains only if it does not hurt legitimate leads; do not silently drop legitimate submissions.

### 7.3 CSRF and CORS

- If the endpoint uses cookies: `SameSite=Strict` (or `Lax` if necessary), `Secure`, `HttpOnly` where applicable, plus a CSRF token bound to the session and an `Origin` check.
- If the endpoint is token-less and same-origin: require a custom header (for example `X-KC-CSRF`) and reject requests whose `Origin` is not the production site. Do not enable permissive CORS.
- Never use `Access-Control-Allow-Origin: *` on a lead endpoint.

### 7.4 PII handling

- Do not put PII in URLs, query strings, `Referer`, or front-end logs.
- Keep PII out of application logs; log a correlation ID and status code only.
- Encrypt at rest; restrict database access; define retention and deletion.
- Limit who can read leads (admin console roles).
- If the data leaves the EU/India, document the transfer mechanism.
- Publish a privacy policy that matches actual processing.

### 7.5 Email notifications

- Send through a provider with SPF, DKIM, and DMARC configured.
- Escape every user value in HTML emails. Do not concatenate raw input into HTML.
- Never place user input into email headers (`From`, `Reply-To`, `Subject`) without strict validation; this prevents header injection.
- Use a fixed template; include the lead ID, not the raw payload.
- Set a sensible `Reply-To` only after validating the email address.

### 7.6 Error handling and monitoring

- Return generic errors to the client; keep details server-side with a correlation ID.
- Alert on 5xx rates, form failures, and rate-limit spikes.
- Add uptime monitoring for the form endpoint and the static site.

### 7.7 If an admin console is added

Follow `kasaat-admin-console-spec.md` and apply F-08. The spec already covers Argon2id, mandatory TOTP, HttpOnly `__Host-` cookies, CSRF headers, rate limits, audit logs, and VPN-only exposure. Keep the public site and the admin API in separate processes, and never merge admin routes into the public bundle.

Additional spec-level hardening to verify when building it:

- Set `Cache-Control: no-store` on authentication and TOTP-enrolment responses.
- Derive the TOTP-encryption key with HKDF from `APP_SECRET` and use a random nonce per record; store nonce + ciphertext + tag.
- Add `Cross-Origin-Resource-Policy: same-origin` and `Cross-Origin-Opener-Policy: same-origin` to the admin vhost.
- Do not log request bodies, passwords, TOTP codes, or session tokens.
- Confirm `SERVE_ADMIN_STATIC` can never be `true` in production.
- Keep the admin hostname out of DNS, certificates (wildcard), `robots.txt`, the public bundle, and error messages.

---

## 8. Out-of-repo checks (cannot be confirmed from the repository)

These are not code findings, but they matter for a security firm's public posture. Verify them against the live domain before launch.

| Check | What to verify |
| :--- | :--- |
| DNS / domain | Registrar lock, 2FA, DNSSEC if supported, CAA record restricted to your CA(s). |
| Email authentication | SPF (`-all`), DKIM selector published, DMARC at `p=reject` (start with `p=none` + reporting if needed), MTA-STS/TLS-RPT optional. |
| TLS | TLS 1.2/1.3 only; strong ciphers; HSTS; check with SSL Labs. |
| Vercel | Deployment Protection for preview URLs; team 2FA; least-privilege team roles; audit log review. |
| GitHub | Branch protection, required reviews, secret scanning, Dependabot alerts, private vulnerability reporting, 2FA. |
| Email mailbox | `security@kasaat.in` monitored, with an auto-acknowledgement and a PGP key if offered. |
| Brand protection | Lookalike-domain monitoring and DMARC reporting; a security firm is a attractive phishing pretext. |
| Incident response | A named owner, contact path, and a short runbook for "site defaced / form abused / dependency compromised". |

Because `kasaat.in` did not resolve during this review, none of these could be tested live. Treat them as launch gates, not assumptions.

---

## 9. Appendix — audit evidence

### 9.1 Dependency audit summary

```
2 vulnerabilities (1 moderate, 1 high)
- esbuild  <=0.24.2  (moderate)  GHSA-67mh-4wv8-2f99
- vite     <=6.4.3   (high)      aggregate of 8 advisories
```

Installed versions at review time:

```
vite@5.4.21
esbuild@0.21.5
@vitejs/plugin-react@4.7.0
react@18.3.1
react-dom@18.3.1
```

`npm audit --omit=dev` → `found 0 vulnerabilities`.

**Upgrade validation (isolated copy):**

```
npm install -D vite@7.3.8 @vitejs/plugin-react@5.2.0
npm audit   → 0 vulnerabilities (info 0, low 0, moderate 0, high 0, critical 0)
npm run build
  vite v7.3.8 building client environment for production...
  ✓ 60 modules transformed.
  ✓ built in 476ms
```

This confirms the recommended upgrade clears the advisories without changing the application code.

### 9.2 Repository facts

- Live test deployment: <https://bob-corp-wesbitse.vercel.app/> (tested 2026-12-11)

- Remote: `https://github.com/Fnc-Jit/Bob-corp-wesbitse.git`
- Visibility: public (`"private": false`)
- Default branch: `main`
- Commits reviewed: `fea148d`, `e63291b`, `2494957`
- `dist/` and `node_modules/` are gitignored.
- No `.env` file is tracked.
- No `.github/workflows/` directory.
- No `public/.well-known/security.txt`.

### 9.3 Severity rubric used

| Severity | Meaning in this review |
| :--- | :--- |
| Critical | Unauthenticated code execution, full data-store access, or takeover of arbitrary accounts. |
| High | Defeat of an explicit security control with real consequences (auth bypass, cross-tenant read/write, stored XSS, authenticated code execution). |
| Medium | Real boundary violation with limited blast radius, uncommon preconditions, or narrow consequences. |
| Low | Real but costly attack path, low-sensitivity disclosure, or defense-in-depth gap. |
| Info | Hardening suggestion or functional/process gap with no demonstrated exploit path. |

No finding in this review met the Critical or High bar. The npm audit "high" label for Vite reflects the development-server impact; because the production artifact is static and the dev server is not deployed, the contextual severity is Medium.

---

## 10. Sign-off checklist

- [ ] F-01 headers deployed and verified on the test URL and the real domain; HSTS not downgraded.
- [ ] F-02 Vite/esbuild upgraded; `npm audit` is clean; dev server loopback-only.
- [ ] F-03 fonts self-hosted; zero Google Fonts requests; strict `font-src 'self'`.
- [ ] F-04 repository visibility/spec decision made; history purged if needed.
- [ ] F-05 forms either wired to a secure backend or copy corrected to stop claiming receipt.
- [ ] F-06 `security.txt` and `SECURITY.md` published.
- [ ] F-07 CI audit, build, and secret-scan gates active.
- [ ] F-08 nginx snippet and TLS protocols applied before the VPS launch.
- [ ] Out-of-repo DNS/email/TLS checks completed.
- [ ] This document reviewed and dated at the next release.

---

*Prepared with the senior-security review workflow: attacker capability → source-to-sink trace → evidence → minimal fix → root-cause fix → verification.*
