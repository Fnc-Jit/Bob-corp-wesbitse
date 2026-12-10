# Kasaat Console — Admin Implementation Spec (VPS + VPN, no Vercel)

This file tells an AI coding agent how to build the **Kasaat admin console**: a private dashboard with **metrics and graphs**, a **text/content editor** for the public site, **login activity** from the database, and the supporting pages (leads, audit log, users). It matches the **Direction F** look (ink sidebar, emerald accents, Space Grotesk + JetBrains Mono) and runs entirely on **your own VPS behind a VPN**. Nothing in this spec uses Vercel, Cloudflare Pages/Workers/D1, or any third-party SaaS.

It assumes the existing public site: React 18 + TypeScript + Vite + Tailwind 3.4, hash routing, and the Direction F tokens from `kasaat-direction-f-change-spec.md`.

Every section is tagged: `[NEW] [CHANGE] [SECURITY] [DEPLOY] [VERIFY] [DECISION]`.

---

## 0. Read this first

### 0.1 Assumptions I made. Please confirm or correct

| # | Assumption | If wrong |
| :--- | :--- | :--- |
| 1 | Backend is **Node 20 + TypeScript + Fastify**, since the site is already TS. | Swap Fastify for Express; the route list in section 5 stays the same. |
| 2 | Database is **SQLite** (`better-sqlite3`, WAL mode). Zero setup, one file, enough for a firm site. | Swap for Postgres; schema in section 3 is plain SQL and ports directly. |
| 3 | Admin UI is a **separate Vite + React app** in `admin/`, not part of the public bundle. | Do not merge it into `website/`. The public JS must never contain admin routes. |
| 4 | Charts use **Recharts**, icons use **lucide-react**. | Any equivalent works if self-hosted. |
| 5 | VPN is **WireGuard** (`wg0`, `10.8.0.0/24`). Tailscale also works: bind to its interface instead. | Only the nginx `listen` address in section 11 changes. |
| 6 | Accounts are **local** (password + TOTP), created by CLI. No public signup, no SSO. | Add SSO later. Keep TOTP as a second factor. |
| 7 | Server is Ubuntu 22.04/24.04 with root or sudo access. | Adjust package commands. |

### 0.2 Non-negotiables for the agent

1. **The admin hostname is never hardcoded.** It comes from `ADMIN_HOST` in `.env`. Do not use `admin`, `portal`, `panel`, `dashboard`, `console` or `kasaat-*` as the hostname, and never write the real hostname into the repo, README, `robots.txt`, sitemap, public JS, or error messages.
2. **No public DNS record** for the admin hostname. It resolves only inside the VPN (split DNS or `hosts` entry).
3. **Two separate API processes:** `api-public` (small, internet-facing via Cloudflare → nginx) and `api-admin` (everything else, reachable only through the VPN). The public process must not contain admin routes.
4. **No Vercel.** Ignore `vercel.json` (delete or leave unused). No Vercel, Netlify, Cloudflare Pages, or serverless config anywhere. Hash routing means nginx only needs an `index.html` fallback.
5. **No external requests from the admin UI:** no Google Fonts, no CDN scripts, no analytics SDKs, no QR-code web services. Self-host fonts with `@fontsource`, render QR codes locally with the `qrcode` package.
6. **Auth tokens live in HttpOnly cookies only.** Never `localStorage` or `sessionStorage` for tokens.
7. **Plain text only** for editable site content. The public site renders it through React (escaped). No HTML or Markdown injection from the admin.
8. **No default credentials, no seeded real accounts.** The first owner is created by CLI (section 4.1).
9. **Secrets only in `.env`** (gitignored). Commit `.env.example` only.

---

## 1. Architecture & repo layout

```
repo/
  website/            existing public Vite site (static build). Small changes only (section 6)
  admin/              NEW: admin UI (Vite + React + TS + Tailwind)
  api/                NEW: Node API, two entry points sharing one codebase
    src/
      db/             connection, migrations, queries
      auth/           password, totp, sessions, lockout
      routes/         admin routes and public routes (separate folders)
      content/        registry.ts (editable keys), publish.ts (writes content.json)
      metrics/        collector.ts, rollup.ts
      cli/            create-admin.ts, reset-totp.ts, seed-demo.ts
      server-admin.ts server-public.ts
    migrations/       001_init.sql ...
  deploy/             nginx confs, systemd units, wireguard notes, scripts
```

Runtime on the VPS:

```
Internet → Cloudflare (proxy) → nginx :443 ──┬─ static site        /var/www/kasaat/site
                                             ├─ /content.json      /var/www/kasaat/content/content.json
                                             └─ /api/public/*  →   api-public  127.0.0.1:3002

Team laptop → WireGuard wg0 → nginx 10.8.0.1:443 ──┬─ static admin UI  /var/www/kasaat/console
                                                   └─ /api/*       →   api-admin   127.0.0.1:3001

Both APIs → SQLite file  /var/lib/kasaat/kasaat.db   (owned by user `kasaat`, mode 0600)
api-admin writes content.json (atomic rename) when you click Publish
```

Why this shape: the public site stays fully static and fast, visitors never touch the admin API, and a bug in the public endpoints cannot expose admin routes because they live in a different process.

---

## 2. Environments, ports, env vars

### 2.1 Three ways to run it (all must work)

| Mode | Use | How |
| :--- | :--- | :--- |
| **A. Local dev** | build features on your laptop | `npm run dev` in `website/`, `admin/`, `api/` (ports below) |
| **B. VPS test over SSH tunnel** | test on the server before the VPN exists | API listens on `127.0.0.1` only. From your laptop: `ssh -L 3001:127.0.0.1:3001 user@VPS`, open `http://localhost:3001`. The API serves `admin/dist` itself when `SERVE_ADMIN_STATIC=true` |
| **C. VPS production-like** | real setup | WireGuard + nginx on `10.8.0.1:443` (section 11) |

### 2.2 Ports

| Service | Port | Bind |
| :--- | :--- | :--- |
| website dev (existing) | 3000 | localhost |
| admin UI dev | 5174 | localhost |
| api-admin | 3001 | `127.0.0.1` always |
| api-public | 3002 | `127.0.0.1` always |

Vite dev proxies: `website` proxies `/api/public` → `:3002`; `admin` proxies `/api` → `:3001`. In dev the public site also needs `/content.json`: serve it from `api/data/content.json` via the proxy or a static dev route.

### 2.3 `api/.env.example`

```ini
NODE_ENV=development            # production on the VPS
ADMIN_HOST=                     # random hostname, set only in .env on the server
PUBLIC_HOST=
DB_PATH=./data/kasaat.db        # prod: /var/lib/kasaat/kasaat.db
CONTENT_OUT_DIR=./data          # prod: /var/www/kasaat/content
APP_SECRET=                     # 32 random bytes, base64: openssl rand -base64 32 (encrypts TOTP secrets)
COOKIE_SECURE=false             # true in production
SERVE_ADMIN_STATIC=false        # true only for mode B tests
ADMIN_PORT=3001
PUBLIC_PORT=3002
TRUSTED_PROXY=127.0.0.1         # only trust X-Real-IP from this address
RETENTION_EVENTS_DAYS=30
RETENTION_LOGIN_DAYS=180
```

---

## 3. `[NEW]` Database schema (`api/migrations/001_init.sql`)

Run with `PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON;` set on every connection. All timestamps are UTC ISO-8601 text. Use **parameterised queries only**.

```sql
CREATE TABLE users (
  id                    INTEGER PRIMARY KEY,
  username              TEXT NOT NULL UNIQUE COLLATE NOCASE,
  display_name          TEXT NOT NULL,
  password_hash         TEXT NOT NULL,                 -- argon2id
  role                  TEXT NOT NULL CHECK (role IN ('owner','editor','viewer')),
  totp_secret_enc       TEXT,                          -- AES-256-GCM(APP_SECRET), base64
  totp_enabled          INTEGER NOT NULL DEFAULT 0,
  backup_codes_hash     TEXT,                          -- JSON array of SHA-256 hex (codes are high-entropy random)
  must_change_password  INTEGER NOT NULL DEFAULT 0,
  is_active             INTEGER NOT NULL DEFAULT 1,
  created_at            TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  last_login_at         TEXT
);

CREATE TABLE sessions (
  id            TEXT PRIMARY KEY,                      -- SHA-256 of the cookie token (never store the raw token)
  user_id       INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at    TEXT NOT NULL,
  last_seen_at  TEXT NOT NULL,
  expires_at    TEXT NOT NULL,                         -- absolute expiry
  ip            TEXT,
  user_agent    TEXT,
  revoked_at    TEXT
);
CREATE INDEX idx_sessions_user ON sessions(user_id);

CREATE TABLE login_events (
  id            INTEGER PRIMARY KEY,
  ts            TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  user_id       INTEGER REFERENCES users(id) ON DELETE SET NULL,
  username      TEXT NOT NULL,                         -- as typed (truncate to 64 chars)
  success       INTEGER NOT NULL,                      -- 1 / 0
  reason        TEXT NOT NULL,                         -- ok | bad_password | unknown_user | bad_totp | locked | inactive | logout | session_expired | session_revoked
  ip            TEXT,
  user_agent    TEXT
);
CREATE INDEX idx_login_ts   ON login_events(ts);
CREATE INDEX idx_login_user ON login_events(user_id, ts);
CREATE INDEX idx_login_ip   ON login_events(ip, ts);

CREATE TABLE content (
  key           TEXT PRIMARY KEY,                      -- e.g. hero.subline
  value         TEXT,                                  -- published JSON value (null = use site default)
  draft         TEXT,                                  -- unpublished JSON value (null = no draft)
  updated_by    INTEGER REFERENCES users(id),
  updated_at    TEXT,
  published_by  INTEGER REFERENCES users(id),
  published_at  TEXT
);

CREATE TABLE content_versions (
  id        INTEGER PRIMARY KEY,
  key       TEXT NOT NULL,
  value     TEXT NOT NULL,
  saved_by  INTEGER REFERENCES users(id),
  saved_at  TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  note      TEXT
);
CREATE INDEX idx_versions_key ON content_versions(key, saved_at);

CREATE TABLE audit_log (
  id       INTEGER PRIMARY KEY,
  ts       TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  user_id  INTEGER REFERENCES users(id) ON DELETE SET NULL,
  action   TEXT NOT NULL,                              -- see section 5.3
  target   TEXT,
  detail   TEXT,                                       -- JSON, never contains secrets or full passwords
  ip       TEXT
);
CREATE INDEX idx_audit_ts ON audit_log(ts);

CREATE TABLE leads (
  id              INTEGER PRIMARY KEY,
  ts              TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  name            TEXT NOT NULL,
  email           TEXT NOT NULL,
  company         TEXT,
  base_domain     TEXT,
  extra_subdomains TEXT,                               -- '0'..'5' | 'more_than_5'
  service         TEXT,
  timeline        TEXT,
  message         TEXT,
  estimate_inr    INTEGER,                             -- null when 'more_than_5'
  source          TEXT NOT NULL,                       -- 'modal' | 'contact_page'
  ip_hash         TEXT,                                -- daily-salted hash, not the raw IP
  status          TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new','contacted','closed','spam')),
  notes           TEXT
);
CREATE INDEX idx_leads_ts ON leads(ts);

CREATE TABLE events (                                  -- raw, privacy-friendly, kept RETENTION_EVENTS_DAYS
  id            INTEGER PRIMARY KEY,
  ts            TEXT NOT NULL,
  day           TEXT NOT NULL,                         -- YYYY-MM-DD
  type          TEXT NOT NULL CHECK (type IN ('pageview','click')),
  path          TEXT,                                  -- hash route, e.g. #pricing
  target        TEXT,                                  -- for clicks: book_pentest | see_methodology | contact_sales ...
  referrer_host TEXT,
  country       TEXT,                                  -- from CF-IPCountry (2 letters) or null
  device        TEXT,                                  -- mobile | tablet | desktop
  visitor_hash  TEXT                                   -- sha256(daily_salt + ip + ua); salt rotates daily; no cookies
);
CREATE INDEX idx_events_day ON events(day, type);

CREATE TABLE daily_stats (
  day        TEXT PRIMARY KEY,
  visitors   INTEGER NOT NULL DEFAULT 0,
  pageviews  INTEGER NOT NULL DEFAULT 0,
  clicks_book INTEGER NOT NULL DEFAULT 0,
  leads      INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE daily_breakdown (                         -- top pages, countries, referrers, cta, lead service
  day        TEXT NOT NULL,
  dimension  TEXT NOT NULL,                            -- page | country | referrer | cta | lead_service | device
  key        TEXT NOT NULL,
  count      INTEGER NOT NULL,
  PRIMARY KEY (day, dimension, key)
);

CREATE TABLE daily_salts ( day TEXT PRIMARY KEY, salt TEXT NOT NULL );
```

Retention job (daily, 00:10 UTC): delete `events` older than `RETENTION_EVENTS_DAYS`, `login_events` older than `RETENTION_LOGIN_DAYS`, expired/revoked `sessions` older than 7 days, and old `daily_salts`. Never auto-delete `audit_log` or `content_versions`.

---

## 4. `[SECURITY]` Authentication & sessions

### 4.1 Accounts

- **No signup route.** The first owner is created on the server: `npm run create-admin` (interactive prompts for username, display name, password). Further users are created by an owner in the Users page.
- Password: minimum 14 characters, hashed with **argon2id** (`argon2` package, default parameters or stronger). A user created by an owner gets a one-time temporary password (shown once, `must_change_password=1`).
- **TOTP is mandatory** for every account. On first login the user enrols: server generates the secret, shows an `otpauth://` QR rendered **locally** (`qrcode` package) plus the text secret, and the user confirms with a code. Store the secret encrypted (AES-256-GCM, key derived from `APP_SECRET`). Generate **10 backup codes** (shown once, stored as SHA-256 hashes, single use).
- Roles: `owner` (everything, including users and pricing keys), `editor` (content except owner-only keys, leads, dashboard), `viewer` (dashboard and login activity read-only).
- `npm run reset-totp -- <username>` clears a user's TOTP so they can re-enrol (for lost devices). Log it.

### 4.2 Login flow

1. `POST /api/auth/login {username, password}`.
   - Unknown user: still run a dummy argon2 verify so timing does not reveal valid usernames. Respond with the same generic `Invalid credentials` for unknown user, wrong password, inactive, or locked.
   - On success, respond `{step: 'totp'}` or `{step: 'enroll', secret, otpauthUri}` with a short-lived (5 min), signed, single-purpose challenge cookie.
2. `POST /api/auth/totp {code}` (or `{backupCode}`) completes login and issues the session cookie. Allow a ±1 time-step window and reject a code that was already used.
3. Every outcome writes a `login_events` row (`success`, `reason`, `ip`, `user_agent`).

### 4.3 Lockout & rate limits

| Rule | Limit |
| :--- | :--- |
| Failed attempts per **username** | 5 in 15 min → locked 15 min (reason `locked`) |
| Failed attempts per **IP** | 20 in 15 min → blocked 15 min |
| `/api/auth/*` request rate | 10 / min / IP (nginx `limit_req` and app-level) |
| General admin API | 300 / min / session |

A lock never reveals itself in the response text. It shows only in the login activity page.

### 4.4 Sessions & cookies

- Cookie name: `__Host-kc_sid` in production (requires `Secure`, `Path=/`, no `Domain`); `kc_sid` in dev when `COOKIE_SECURE=false`. Flags: `HttpOnly`, `Secure` (prod), `SameSite=Strict`.
- Token: 32 random bytes, base64url. Store only its SHA-256 in `sessions.id`.
- **Idle timeout 30 min** (slides on use), **absolute timeout 8 h**. Rotate the session id after login and after password change.
- **CSRF:** all state-changing routes require a custom header `X-KC-CSRF` whose value comes from `GET /api/auth/me` (token bound to the session), in addition to `SameSite=Strict`. Reject requests whose `Origin` does not match `https://<ADMIN_HOST>` in production.
- Logout and "revoke session" set `revoked_at` and write a `login_events` row (`logout` / `session_revoked`).

### 4.5 Client IP handling

- `api-admin` sits behind nginx on the VPN, so the real client IP is the WireGuard peer address that nginx forwards as `X-Real-IP`. Trust `X-Real-IP` **only** when the socket address equals `TRUSTED_PROXY` (`127.0.0.1`).
- `api-public` also trusts `X-Real-IP` from nginx only. nginx derives it from `CF-Connecting-IP` after validating that the request came from a Cloudflare range (section 11.3). Never read `CF-Connecting-IP` directly in the app.

---

## 5. `[NEW]` API

All JSON. Validate every body and query with **zod**. Return generic errors (no stack traces, no SQL). Admin routes require a valid session and the role shown.

### 5.1 `api-public` (port 3002, internet-facing, minimal)

| Method | Path | Purpose |
| :--- | :--- | :--- |
| POST | `/api/public/event` | beacon: `{type, path, target?}`. Ignore bots by user-agent. Respect `DNT: 1` (return 204, store nothing). Rate limit 60/min/IP. Body ≤ 2 KB |
| POST | `/api/public/lead` | contact/booking form. Fields in the `leads` table. Honeypot field `website` (must be empty, else silently 204). Rate limit 5/hour/IP. Body ≤ 16 KB. Email and domain format validated. Compute `estimate_inr` server-side from the published pricing values, never trust a client estimate |

Responses are `204` or `{ok:true}`. No data is ever returned from the database on these routes.

### 5.2 `api-admin` (port 3001, VPN only)

| Method | Path | Role | Purpose |
| :--- | :--- | :--- | :--- |
| POST | `/api/auth/login`, `/api/auth/totp`, `/api/auth/logout` | public | section 4 |
| GET | `/api/auth/me` | any | current user, role, CSRF token, session expiry |
| POST | `/api/auth/change-password` | any | requires current password; revokes other sessions |
| POST | `/api/auth/backup-codes` | any | regenerate (requires TOTP code) |
| GET | `/api/metrics/summary?range=7d\|30d\|90d` | viewer+ | KPI totals and deltas vs previous period |
| GET | `/api/metrics/timeseries?range=` | viewer+ | per day: visitors, pageviews, leads |
| GET | `/api/metrics/breakdown?dimension=&range=` | viewer+ | top pages, countries, referrers, cta, lead_service |
| GET | `/api/logins?from=&to=&user=&success=&ip=&page=` | viewer+ | login activity, paginated (50/page), with computed flags |
| GET | `/api/logins/summary?range=` | viewer+ | per day successes vs failures, top failing IPs |
| GET | `/api/sessions` | any | own active sessions |
| DELETE | `/api/sessions/:id` | any (own) / owner (any) | revoke |
| GET | `/api/content/schema` | editor+ | registry of editable keys (section 7) |
| GET | `/api/content` | editor+ | all keys: default, published, draft, status |
| PUT | `/api/content/:key` | editor+ (owner for owner-only keys) | save draft, creates a `content_versions` row |
| DELETE | `/api/content/:key/draft` | editor+ | discard draft |
| GET | `/api/content/:key/versions` | editor+ | history |
| POST | `/api/content/:key/revert/:versionId` | editor+ | loads that version into the draft |
| POST | `/api/content/publish` | editor+ | publishes all drafts (or `{keys:[...]}`), rewrites `content.json` atomically |
| GET | `/api/leads?status=&page=` | editor+ | list |
| PATCH | `/api/leads/:id` | editor+ | change `status`, `notes` |
| GET | `/api/leads/export.csv` | editor+ | CSV export. **Prefix any cell starting with `= + - @` with `'`** to prevent spreadsheet formula injection |
| GET | `/api/audit?page=&user=&action=` | owner | audit log |
| GET/POST | `/api/users` | owner | list / create user |
| PATCH | `/api/users/:id` | owner | role, active, force password change, reset TOTP, revoke all sessions |

### 5.3 Audit actions (write a row for each)

`login`, `logout`, `login_failed`, `password_changed`, `totp_enrolled`, `totp_reset`, `backup_codes_regenerated`, `user_created`, `user_updated`, `user_deactivated`, `session_revoked`, `content_draft_saved`, `content_draft_discarded`, `content_published`, `content_reverted`, `lead_status_changed`, `leads_exported`.

---

## 6. `[CHANGE]` Public site changes (`website/`)

Keep these small. The public site must keep working if the API or `content.json` is down.

1. **`src/lib/content.ts` (NEW):** fetch `/content.json` once on load (`cache: 'no-cache'`), validate each value's type against the defaults, and expose `useContent(key, fallback)`. On any error or unknown key, silently use the bundled default. Render content as plain text only.
2. **Wire these components to `useContent`** (keys in section 7): `Hero.tsx` (eyebrow, subline, price chip, tagline), pricing numbers (used by the booking modal estimate, `Pricing.tsx`, the pricing calculator), `FaqAccordion.tsx` (`faq.items`), `FinalCta.tsx` (headline), `Contact.tsx` (email, address).
3. **`src/lib/track.ts` (NEW):** `navigator.sendBeacon('/api/public/event', ...)` for pageviews (on each hash route change) and clicks (`book_pentest`, `see_methodology`, `contact_sales`). No cookies, no localStorage, no third-party scripts. Skip entirely if `navigator.doNotTrack === '1'`.
4. **Forms:** the booking modal and Contact page `POST /api/public/lead`. Add the hidden honeypot field `website`. Show the existing confirmation state on `{ok:true}`.
5. **Vite dev proxy:** `/api/public` → `http://127.0.0.1:3002`.
6. **Delete or ignore `vercel.json`.** Add nothing Vercel-related.
7. **Meta:** the public `index.html` stays as is. The admin has its own `index.html` with `noindex`.

---

## 7. `[NEW]` Editable content registry (`api/src/content/registry.ts`)

Each entry: `key`, `label`, `group`, `type` (`text` | `textarea` | `number` | `faqList`), `maxLength` or `min/max`, `defaultValue` (copy the current site text exactly), `ownerOnly`.

| Key | Group | Type | Limit | Owner only |
| :--- | :--- | :--- | :--- | :--- |
| `hero.eyebrow` | Hero | text | 80 | no |
| `hero.subline` | Hero | textarea | 320 | no |
| `hero.taglineLine1` | Hero | text | 60 | no |
| `hero.taglineLine2` | Hero | text | 40 | no |
| `hero.priceChip` | Hero | text | 90 | no |
| `hero.priceSubline` | Hero | text | 120 | no |
| `pricing.basePrice` | Pricing | number 1–10,000,000 | | **yes** |
| `pricing.subdomainPrice` | Pricing | number 1–10,000,000 | | **yes** |
| `pricing.maxAdditionalSubdomains` | Pricing | number 0–50 | | **yes** |
| `faq.items` | FAQ | faqList (`{q,a}`, up to 20, q ≤ 160, a ≤ 800) | | no |
| `finalCta.headline` | Final CTA | text | 80 | no |
| `contact.email` | Contact | text (email format) | 120 | **yes** |
| `contact.address` | Contact | text | 160 | no |

Rules:
- `hero.priceChip` and the pricing numbers must stay consistent. The editor shows a warning when `hero.priceChip` text does not contain the formatted base price.
- Values are stored as JSON strings in `content.value` / `content.draft`.
- `content.json` shape: `{ "version": 1, "publishedAt": "<ISO>", "values": { "<key>": <value>, ... } }`. Only **published** keys appear. Write to a temp file in the same directory, `fsync`, then `rename` so nginx never serves a half-written file.
- Adding a new editable field later = add a registry entry and one `useContent` call. No schema change.

---

## 8. `[NEW]` Metrics pipeline

1. The public site beacons events (section 6.3). `api-public` stores a row in `events` with `visitor_hash = sha256(daily_salt + ip + user_agent)`. The daily salt is random, created at first use each UTC day, and old salts are deleted. This gives unique-visitor counts without storing IPs or setting cookies.
2. `country` comes from the `CF-Country`/`CF-IPCountry` value that nginx forwards as `X-Country` (only when the request passed the Cloudflare range check). Otherwise null.
3. `device` is derived from the user-agent (mobile / tablet / desktop). Drop events whose user-agent matches common bot patterns.
4. **Rollup job** (in `api-admin`, `setInterval` every 5 min plus a finalise at 00:10 UTC): recompute today's and yesterday's rows in `daily_stats` and `daily_breakdown` from `events` and `leads`. Dashboards read only from the rollup tables, never scan raw events.
5. **Dashboard numbers:**
   - Visitors = sum of daily unique visitors (state in the UI that this is a daily-unique sum).
   - Conversion = leads ÷ visitors.
   - Delta = current period vs the previous period of equal length.
6. **Optional phase 2:** a Cloudflare Analytics (GraphQL) card for edge-level traffic. Needs a scoped read-only API token in `.env`. Skip for testing.
7. **Demo data:** `npm run seed:demo` generates 90 days of fake events, leads, and login events so charts have content during testing. It must refuse to run when `NODE_ENV=production`.

---

## 9. `[NEW]` Admin UI design (Direction F)

The console must look like it belongs to the same brand: ink surfaces, emerald accents, Space Grotesk headings, JetBrains Mono labels.

### 9.1 Setup

- `admin/` uses the **same `tailwind.config.js` theme as the website** (copy it) and the same `tokens.css` utilities (`animate-spin-slow` is not needed; keep the `prefers-reduced-motion` guard).
- Fonts via npm (no Google Fonts request): `@fontsource/space-grotesk` (500, 600, 700), `@fontsource/inter` (400, 500, 600, 700), `@fontsource/jetbrains-mono` (400, 500, 600). Same `font-sans` / `font-mono` / `font-display` mapping as the website.
- Copy `Button.tsx`, `Badge.tsx`, `Card.tsx`, `ShieldIcon` from `website/src/components` so buttons, badges, and cards are identical.
- `admin/index.html`: `<meta name="robots" content="noindex,nofollow">`, a neutral `<title>Console</title>`, and the Kasaat emerald favicon data URI.

### 9.2 Tokens (same as the public site)

| Purpose | Value |
| :--- | :--- |
| Sidebar / dark surfaces | `#0B1220` (elevated `#111A2E`, active `#12243B`, line `#1F2B45`) |
| Page background | `#F8FAFC` |
| Card | white, `border border-[#E2E8F0]`, `rounded-xl` |
| Primary (on light) | `#047857` (hover `#065F46`) |
| Accent (on dark only) | `#34D399` (links `#6EE7B7`) |
| Text strong / body / muted | `#0B1220` / `#475569` / `#64748B` |
| Success / warning / danger | emerald family / amber (`#FFFBEB`, `#92400E`, `#FDE68A`) / red (`#FEF2F2`, `#991B1B`, `#FECACA`) |
| Mono label | `font-mono text-[11px] tracking-[0.18em] uppercase text-slate-500` |
| Dashed chip | `rounded-md border border-dashed border-[#A9BACF] px-3 py-1.5 font-mono text-[11.5px] text-[#33415C]` |

Chart colours (light cards): primary series `#047857`, secondary `#0B1220`, muted `#94A3B8`, failures `#DC2626`, grid `#E2E8F0`, tooltip ink `#0B1220` with white text. Never use `#34D399` on a white card.

### 9.3 Shell

- **Sidebar** (240 px, `bg-[#0B1220] border-r border-[#1F2B45]`, drawer on mobile):
  - Brand: emerald square with the shield icon, `Kasaat` in white (`font-display`), sub-label `CONSOLE` in mono `text-slate-400`.
  - Nav items (lucide icons): **Dashboard**, **Content**, **Leads**, **Login activity**, **Audit log** (owner), **Users** (owner), **Account**.
  - Item: `text-slate-300 hover:text-white hover:bg-[#111A2E]`. Active: `bg-[#12243B] text-white`, 2 px emerald left bar, icon `text-[#34D399]`.
  - Bottom: user chip (display name, role in mono), session time remaining in mono, `Sign out`.
- **Top bar:** `h-14 bg-white border-b border-[#E2E8F0]`, page title in `font-display font-bold`, right side shows an amber mono chip `TEST ENVIRONMENT` when the API reports `NODE_ENV != production`.
- **Main:** `bg-[#F8FAFC] px-6 py-6 lg:px-8 max-w-[1400px]`.
- Focus ring everywhere: emerald, `rgba(4,120,87,0.4)`.

### 9.4 Login page (echoes the hero)

```
┌─────────────────────────────┬──────────────────────────────┐
│ ink panel                   │  THE ATTACKERS ARE ALREADY   │
│ /astronaut.png object-cover │  LOOKING. WE ARE TOO.   (mono│
│ scrim, floating mono words  │                              │
│                             │  KASAAT.   (font-display 72) │
│ When nothing goes right...  │  CONSOLE   (mono, emerald)   │
│ GO TEST.                    │                              │
│                             │  [ username          ]       │
│                             │  [ password          ]       │
│                             │  [ Continue  →       ]       │
│                             │  step 2: 6-digit code input  │
└─────────────────────────────┴──────────────────────────────┘
```

- Copy `astronaut.png` into `admin/public/`. Left panel hidden below `lg`.
- Form: labels above inputs, no placeholder-only labels, `autocomplete="username"`, `current-password`, and `one-time-code` for the TOTP field.
- Errors: one generic red callout, `Invalid credentials or code`. Never say which part was wrong.
- Enrol step: QR on a white tile, text secret in mono with a copy button, then the backup codes screen with a required "I saved these" checkbox before continuing.

---

## 10. `[NEW]` Pages

### 10.1 Dashboard (`#/` )

```
[ 7d | 30d | 90d ]                                   Updated 2 min ago
┌ Visitors ┐ ┌ Pageviews ┐ ┌ Book clicks ┐ ┌ Leads ┐ ┌ Conversion ┐
 value + delta vs previous period (emerald ▲ / red ▼, mono)
┌──────────── Visitors & pageviews (line) ────────────┐ ┌ Leads by service (bar) ┐
┌ Top pages ┐ ┌ Countries ┐ ┌ Referrers ┐ ┌ CTA clicks ┐   (compact tables with bars)
┌ Recent leads (5) ───────────┐ ┌ Recent logins (5) ───────────┐
```

- KPI card: mono label, value in `font-display text-3xl font-bold`, delta in mono.
- Empty state: `NO DATA YET` mono label plus one line explaining the beacon needs traffic. Do not render empty charts with fake data.
- Range switcher is a segmented control, keyboard accessible, default 30d.
- Recent logins shows a red badge for failures and links to the full page.

### 10.2 Content (text editor)

- Left: grouped list of fields (Hero, Pricing, FAQ, Final CTA, Contact), each with a status chip: `PUBLISHED`, `DRAFT CHANGES` (amber), `DEFAULT` (slate).
- Right: the editor for the selected field: label, input by type, character counter, **diff** of draft vs published (simple before/after panels), buttons `Save draft`, `Discard draft`, and `Version history` (drawer with timestamp, user, `Load into draft`).
- FAQ editor: list of question/answer pairs with add, remove, and up/down reorder buttons (no drag-and-drop library needed).
- **Publish bar** (sticky, bottom): `N unpublished changes` + `Publish changes` (primary). A confirm dialog lists the keys that will change. After publishing, show the time and a mono line `content.json updated`.
- Owner-only keys show a lock icon. For pricing keys show an amber callout: *Changes the price shown on the public site and in the booking estimate.*
- Editors cannot change owner-only keys. The API enforces it, the UI only hides the inputs.

### 10.3 Leads

- Table: time, name, company, domain, subdomains, estimate (₹ with Indian grouping, or `Custom`), service, status badge. Filter by status. Row opens a detail drawer with the full message and a notes field.
- Status select: `new`, `contacted`, `closed`, `spam`. Changing it writes an audit row.
- `Export CSV` button (see the formula-injection rule in section 5.2).
- Show a small note: *Contains personal data. Delete leads you no longer need.* Add a per-lead `Delete` for owners.

### 10.4 Login activity (from the database)

- Filters: date range, user, result (all / success / failed), IP.
- Table columns: time, user (as typed), result badge, reason (mono), IP, browser/OS parsed from user-agent, flags.
- **Computed flags** (compute at query time, show as chips):
  - `NEW IP`: this IP has no earlier successful login for that user.
  - `BURST`: 3 or more failures from the same IP or for the same username within 10 minutes.
  - `FAIL → OK`: a success right after failures for the same username.
  - `LOCKED`: the attempt was rejected by lockout.
- Top: a bar chart of successes vs failures per day (failures `#DC2626`) and a "Top failing IPs" list.
- **Active sessions** panel: the current user's sessions (browser, IP, last seen) with `Revoke`. Owners can view and revoke any user's sessions from the Users page.
- No IP geolocation lookups to third parties. Show the raw IP only.

### 10.5 Audit log (owner)

Read-only table of `audit_log` with filters for user and action. `detail` shown as a collapsed JSON view. No edit or delete controls.

### 10.6 Users (owner)

Create user (display name, username, role) → shows the temporary password **once**. Actions per user: change role, deactivate/reactivate, force password change, reset TOTP, revoke all sessions. An owner cannot deactivate or demote themselves, and there must always be at least one active owner.

### 10.7 Account

Change password, regenerate backup codes (requires a TOTP code), list own sessions.

### 10.8 Accessibility & behaviour

Semantic tables with `<th scope>`, visible focus states, labelled form fields, charts have a text summary or a data table toggle, everything works at 360 px width, `prefers-reduced-motion` respected. Show a clear "session expired" screen and return to login without losing unsaved draft text (keep unsaved editor text in component state only, warn on navigation).

---

## 11. `[DEPLOY]` VPS deployment

### 11.1 Server prep

```bash
# as root or via sudo, Ubuntu 22.04/24.04
adduser --system --group --home /var/lib/kasaat kasaat
mkdir -p /var/lib/kasaat /var/www/kasaat/{site,console,content} /etc/kasaat
chown -R kasaat:kasaat /var/lib/kasaat
chown -R kasaat:www-data /var/www/kasaat/content && chmod 775 /var/www/kasaat/content
apt install -y nginx sqlite3 wireguard ufw
# Node 20 LTS from NodeSource (or nvm); build on your laptop or the server
```

Put production env in `/etc/kasaat/api.env` (mode 0640, owner `root:kasaat`).

### 11.2 WireGuard (VPN)

- Server `/etc/wireguard/wg0.conf`: `Address = 10.8.0.1/24`, `ListenPort = 51820`, one `[Peer]` per team member with `AllowedIPs = 10.8.0.X/32`.
- `systemctl enable --now wg-quick@wg0`.
- Make nginx wait for the interface, otherwise it fails to bind `10.8.0.1`: `systemctl edit nginx` →
  ```ini
  [Unit]
  After=wg-quick@wg0.service
  Wants=wg-quick@wg0.service
  ```
- Each team member's client config sets DNS or a `hosts` entry so `<ADMIN_HOST>` resolves to `10.8.0.1`. Do **not** create a public DNS record.

### 11.3 Firewall (ufw) and Cloudflare-only origin

```bash
ufw default deny incoming && ufw default allow outgoing
ufw allow 51820/udp                       # WireGuard
ufw allow in on wg0 to any port 22 proto tcp     # SSH only through the VPN
ufw allow in on wg0 to any port 443 proto tcp    # admin UI
# public 443 only from Cloudflare ranges (script below adds them)
ufw enable
```

`deploy/update-cf-ips.sh` (run weekly via cron) downloads `https://www.cloudflare.com/ips-v4` and `/ips-v6`, rewrites ufw rules for port 443 (`ufw allow from <range> to any port 443 proto tcp`), and writes `/etc/nginx/cloudflare-realip.conf`:

```nginx
# generated: one line per Cloudflare range
set_real_ip_from 173.245.48.0/20;   # ...all ranges...
real_ip_header   CF-Connecting-IP;
real_ip_recursive on;
```

Use the **live** lists, never a copy pasted into the repo. Before closing SSH to the public internet, confirm the VPN works from a second terminal. Disable SSH password login (`PasswordAuthentication no`) and root login.

### 11.4 nginx

`/etc/nginx/sites-available/kasaat-public`:

```nginx
include /etc/nginx/cloudflare-realip.conf;
limit_req_zone $binary_remote_addr zone=lead:10m rate=5r/m;

server {                                   # catch-all: unknown hostnames get nothing
  listen 80 default_server;
  listen 443 ssl default_server;
  ssl_reject_handshake on;
  return 444;
}

server {
  listen 443 ssl http2;
  server_name <PUBLIC_HOST> www.<PUBLIC_HOST>;
  ssl_certificate     /etc/ssl/kasaat/origin.pem;     # Cloudflare Origin CA cert (or Let's Encrypt)
  ssl_certificate_key /etc/ssl/kasaat/origin.key;
  root /var/www/kasaat/site;
  index index.html;

  add_header X-Content-Type-Options nosniff always;
  add_header Referrer-Policy strict-origin-when-cross-origin always;

  location = /content.json {
    alias /var/www/kasaat/content/content.json;
    add_header Cache-Control "public, max-age=60";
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
  location /api/ { return 404; }           # the admin API is never exposed here
  location /     { try_files $uri $uri/ /index.html; }
}
```

`/etc/nginx/sites-available/kasaat-admin` (**VPN only**):

```nginx
limit_req_zone $binary_remote_addr zone=auth:10m rate=10r/m;

server {
  listen 10.8.0.1:443 ssl http2;           # wg0 address only, never 0.0.0.0
  server_name <ADMIN_HOST>;
  allow 10.8.0.0/24; deny all;             # second layer behind the interface bind

  ssl_certificate     /etc/letsencrypt/live/<PUBLIC_HOST>/fullchain.pem;   # wildcard, see 11.5
  ssl_certificate_key /etc/letsencrypt/live/<PUBLIC_HOST>/privkey.pem;
  ssl_protocols TLSv1.2 TLSv1.3;

  root /var/www/kasaat/console;
  add_header Strict-Transport-Security "max-age=31536000" always;
  add_header X-Frame-Options DENY always;
  add_header X-Content-Type-Options nosniff always;
  add_header Referrer-Policy no-referrer always;
  add_header X-Robots-Tag "noindex, nofollow" always;
  add_header Content-Security-Policy "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'" always;

  location /api/auth/ {
    limit_req zone=auth burst=5 nodelay;
    proxy_pass http://127.0.0.1:3001;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header Host $host;
  }
  location /api/ {
    proxy_pass http://127.0.0.1:3001;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header Host $host;
  }
  location / { try_files $uri /index.html; }
}
```

Run `nginx -t` before every reload.

### 11.5 Certificates without leaking the admin hostname

Use a **wildcard** certificate (`*.<PUBLIC_HOST>`) from Let's Encrypt via the **DNS-01** challenge with a Cloudflare API token scoped to `Zone:DNS:Edit` for that one zone (`certbot-dns-cloudflare`). The specific admin hostname never appears in Certificate Transparency logs and the server does not need to be reachable from the internet for issuance. For quick tests only: `mkcert` or a self-signed certificate for `<ADMIN_HOST>`, trusted on the tester's machine.

Optional hardening: turn on Cloudflare **Authenticated Origin Pulls** for the public hostname.

### 11.6 systemd units

`/etc/systemd/system/kasaat-api-admin.service` (duplicate as `kasaat-api-public.service` with `server-public.js` and `PUBLIC_PORT`):

```ini
[Unit]
Description=Kasaat admin API
After=network.target

[Service]
User=kasaat
Group=kasaat
WorkingDirectory=/opt/kasaat/api
EnvironmentFile=/etc/kasaat/api.env
ExecStart=/usr/bin/node dist/server-admin.js
Restart=on-failure
NoNewPrivileges=true
ProtectSystem=strict
ProtectHome=true
PrivateTmp=true
ReadWritePaths=/var/lib/kasaat /var/www/kasaat/content

[Install]
WantedBy=multi-user.target
```

### 11.7 Deploy & backups

- `deploy/deploy.sh`: build `website`, `admin`, `api`; `rsync -a --delete website/dist/ /var/www/kasaat/site/`; `rsync -a --delete admin/dist/ /var/www/kasaat/console/`; copy `api/dist` and `api/migrations` to `/opt/kasaat/api`; run migrations; `systemctl restart kasaat-api-admin kasaat-api-public`; `nginx -t && systemctl reload nginx`.
- Nightly backup (cron): `sqlite3 /var/lib/kasaat/kasaat.db ".backup '/var/backups/kasaat/kasaat-$(date +%F).db'"`, keep 14 days, `chmod 600`. Copy off-box later, encrypted.
- Logs: `journalctl -u kasaat-api-admin`. Never log passwords, TOTP codes, session tokens, or full request bodies.

---

## 12. `[SECURITY]` Checklist for the agent

- [ ] Argon2id hashing, TOTP required, backup codes hashed, TOTP secrets encrypted at rest.
- [ ] Generic login errors, dummy hash for unknown users, lockout and rate limits as in 4.3.
- [ ] `HttpOnly` + `SameSite=Strict` + `Secure` (prod) + `__Host-` cookie; idle and absolute timeouts; session rotation.
- [ ] CSRF header and `Origin` check on all state-changing admin routes.
- [ ] zod validation on every route; parameterised SQL only; body size limits.
- [ ] Strict CSP, `X-Frame-Options: DENY`, `noindex`; no third-party requests from the admin UI.
- [ ] `api-admin` and `api-public` bound to `127.0.0.1`; admin reachable only via `wg0`.
- [ ] Role checks enforced in the API, not just hidden in the UI. Owner-only keys enforced server-side.
- [ ] CSV export neutralises formula characters.
- [ ] No IPs or cookies stored for analytics; `DNT` respected; retention jobs running.
- [ ] No secrets, hostnames, or real accounts committed. `.env` gitignored.
- [ ] Audit rows written for every action in 5.3.

---

## 13. `[VERIFY]` QA checklist

1. **Modes:** A (local), B (SSH tunnel with `SERVE_ADMIN_STATIC=true`), and C (WireGuard + nginx) all load the console and log in.
2. **Exposure:** from outside the VPN, `https://<PUBLIC_HOST>/api/auth/login` returns 404, the admin hostname does not resolve, `curl -k https://<VPS_IP>/` returns nothing (444), and `ss -tlnp` shows 3001/3002 bound to `127.0.0.1` only.
3. **Auth:** wrong password, wrong TOTP, and unknown user all show the same message; the 6th failure locks the account; a lock expires after 15 minutes; backup code works once; idle timeout and absolute timeout end the session.
4. **Login activity:** every attempt above appears with the right reason; flags `BURST`, `FAIL → OK`, `NEW IP` appear when triggered.
5. **Content:** edit a text field → draft shows `DRAFT CHANGES` → publish → `content.json` updates → the public site shows the new text within about 60 s without a rebuild. Stop the API: the public site still renders using bundled defaults.
6. **Pricing keys:** an `editor` account cannot change them (API returns 403); changing base price updates the booking estimate and the pricing page.
7. **Metrics:** `seed:demo` fills all charts; real beacons from the public site appear after the next rollup; `DNT: 1` stores nothing; a bot user-agent is ignored.
8. **Leads:** submitting the booking modal creates a lead with a server-computed estimate; the honeypot field silently discards; the 6th submission within an hour is rate limited; CSV export of `=cmd|...` text is neutralised.
9. **Design:** matches Direction F (ink sidebar, emerald accents, mono labels); emerald `#34D399` appears only on dark surfaces; works at 360 px and 1440 px; keyboard-only navigation works.
10. **Build:** `npm run build` passes in `website/`, `admin/`, and `api/` with no TypeScript errors, and `grep -ri vercel website/src admin/src api/src` returns nothing.

---

## 14. Suggested order of work

1. `api/`: project, migrations, db module, `create-admin` CLI.
2. Auth: login, TOTP enrolment, sessions, lockout, `login_events`.
3. `admin/`: setup (tokens, fonts, shared UI), shell, login page, Account page.
4. Login activity page and API (first real data end to end).
5. Content registry, API, editor page, publish → `content.json`.
6. Public site: `useContent`, wire components, verify fallbacks.
7. `api-public`: lead and event endpoints; `track.ts`; wire forms.
8. Metrics rollup, Dashboard page, Leads page, `seed:demo`.
9. Audit log and Users pages.
10. `deploy/`: nginx, systemd, ufw, WireGuard notes, scripts. Test modes B then C.
11. Full QA (section 13) and security checklist (section 12).
