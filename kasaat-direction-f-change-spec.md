# Kasaat — Direction F Implementation Spec (Agency Split Redesign)

This file turns the approved **Direction F** design (black nav bar, split hero with the astronaut illustration, big KASAAT. wordmark, rotating badge, vertical sticker, vulnerability ticker, emerald-on-ink palette) into file-by-file instructions for an AI coding agent working in this repo.

It assumes the codebase described in `site-visual-spec.md` (React 18 + TS + Vite, Tailwind 3.4, hash routing in `src/App.tsx`, colors hardcoded per component).

**What this redesign changes:** brand color blue → emerald, dark navy → ink, fonts gain Space Grotesk, Navbar becomes a black bar, the announcement Banner is removed, `Hero.tsx` is fully rebuilt as the split agency hero, and a new `VulnTicker` component is added.

**What stays untouched:** routing and hash logic, the booking modal and `DomainScopeFields`, all page content on Services / Methodology / Pricing / About / Contact (already correct), forms and validation, and the severity palette (red / amber / yellow stay semantic).

Every section is tagged: `[ASSET] [FONTS] [TOKENS] [REMOVE] [REBUILD] [NEW] [RESTYLE] [VERIFY]`.

---

## 1. `[ASSET]` New file: the hero illustration

- Add the illustration file to the repo as **`public/astronaut.png`** (864 × 1152 PNG, portrait, ~79 KB). The source file is `kasaat-astronaut.png` from the mockup package — download it and commit it.
- The hero references it as `src="/astronaut.png"` (Vite serves `public/` at the root).
- Keep the 3:4 portrait aspect ratio if it is ever replaced. It is an **AI-generated placeholder**: for launch, commission an illustrator to redraw the same scene (astronaut holding a glowing wireframe globe on a string, bugs orbiting it) in the exact palette — ink navy `#0B1220` background, emerald `#34D399` glow. Do not stretch or crop it in CSS; it is used `object-cover`.

## 2. `[FONTS]` Add Space Grotesk, wire JetBrains Mono

### 2.1 `index.html` — line 11, replace the Google Fonts link with:

```html
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
```

### 2.2 `tailwind.config.js` — `theme.extend.fontFamily` (lines 31–52)

```js
fontFamily: {
  sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
  mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', '"Liberation Mono"', '"Courier New"', 'monospace'],
  display: ['Space Grotesk', 'Inter', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
},
```

Notes:
- `mono` gets `JetBrains Mono` prepended — it is already loaded but never wired, so every `font-mono` label in the site currently falls back to system mono.
- `display` is new: Space Grotesk. Used for the hero wordmark, the left tagline, and (optional) page H1s.

### 2.3 `src/styles/tokens.css` — append at the end of the file

```css
/* ---- Direction F motion utilities ---- */
@keyframes spin-slow { to { transform: rotate(360deg); } }
@keyframes marquee { to { transform: translateX(-50%); } }

.animate-spin-slow { animation: spin-slow 16s linear infinite; }
.animate-marquee { animation: marquee 30s linear infinite; }

@media (prefers-reduced-motion: reduce) {
  .animate-spin-slow,
  .animate-marquee { animation: none; }
}
```

---

## 3. `[TOKENS]` Global color migration (blue → emerald, navy → ink, gray → slate)

Run this as a project-wide find → replace across **`index.html`, `src/**/*.tsx`, `src/**/*.css`, `tailwind.config.js`** (all values are hardcoded today, so a straight replace is the intended fix).

### 3.1 Brand blue → emerald (light surfaces)

| Old | New | Role |
| :--- | :--- | :--- |
| `#0051C3` | `#047857` | primary brand: buttons, links, active tabs, icon wells, numbers |
| `#0043A4` | `#065F46` | primary hover (also in `Button.tsx`) |
| `#003585` | `#064E3B` | primary active (also in `Button.tsx`) |
| `#E6F0FF` | `#ECFDF5` | brand tint: info badges, icon wells, callout fills, selection bg |
| `#d0e3ff` | `#D1FAE5` | outline button active bg |
| `#B8D5FF` | `#A7F3D0` | tint borders (info badge, callout borders) |
| `#F0F6FF` | `#F0FDF6` | brand subtle (only in `tokens.css`) |
| `rgba(0, 81, 195, 0.4)` | `rgba(4, 120, 87, 0.4)` | focus ring (`tokens.css`) |
| `rgba(0,81,195,0.08)` | `rgba(4,120,87,0.08)` | Card hover shadow (`Card.tsx`) |
| `%230051C3` (favicon data URI, `index.html` line 5) | `%23047857` | favicon |

### 3.2 Light blues on dark surfaces → emerald

| Old | New | Role |
| :--- | :--- | :--- |
| `#3B82F6` | `#34D399` | dot grid in `FinalCta.tsx`, footer map icon, runner shield icon |
| `#60A5FA` | `#34D399` | terminal prompt / zap icon (`Hero.tsx` — deleted anyway) |
| `#93C5FD` | `#6EE7B7` | links and email accents on dark (`Banner`, `Footer`, `About`, `Contact`) |

### 3.3 Dark navy → ink family

| Old | New | Role |
| :--- | :--- | :--- |
| `#0B132B` | `#0B1220` | ink base: banner (removed), terminal, `FinalCta`, `Footer`, dark `Card`, bottom banners |
| `#111B38` | `#111A2E` | ink elevated: terminal header, runner sub-cards |
| `#070D1F` | `#070B16` | ink deep: terminal metadata box |
| `#132247` | `#12243B` | ink active row |
| `#1F2D52` | `#1F2B45` | ink line (all dark borders) |

### 3.4 Grays → slates (cooler, matches the mockup)

| Old | New |
| :--- | :--- |
| `#111827` (headings, strong text) | `#0B1220` |
| `#1d1d1f` (`index.html` body) | `#0B1220` |
| `#374151` | `#334155` |
| `#4B5563` (body text) | `#475569` |
| `#6B7280` (muted) | `#64748B` |
| `#9CA3AF` (faint) | `#94A3B8` |
| `#F9FAFB` (subtle surface) | `#F8FAFC` |
| `#F3F4F6` (muted surface) | `#F1F5F9` |
| `#E5E7EB` (borders) | `#E2E8F0` |
| `#D1D5DB` (strong borders) | `#CBD5E1` |

Plus the Tailwind gray classes: `border-gray-300` → `border-slate-300`, `border-gray-400` → `border-slate-400`, `text-gray-200` → `text-slate-200`, `text-gray-300` → `text-slate-300`, `text-gray-400` → `text-slate-400`, `text-gray-500` → `text-slate-500`.

### 3.5 Do NOT touch (semantic colors)

- Severity palette: every red, amber, and yellow — `bg-red-50`, `text-red-600`, `#DC2626` error borders, `#991B1B`, `#FEF2F2`, `#FECACA`, `#FFFBEB`, `#92400E`, `#FDE68A`, `bg-red-950/80`, `text-red-300`, `border-red-700/60`, `bg-amber-950/80`, `text-amber-300`, `border-amber-700/60`.
- Success badge family in `Badge.tsx` (`#ECFDF5` / `#065F46` / `#A7F3D0`) — after the swap, info and success badges share the emerald family. That is intentional and fine.
- Emerald-400 (`#34D399`) used for the terminal status dot and About checks — stays.
- All whites (`text-white`, `bg-white`, `ring-white`).

### 3.6 `[VERIFY]` after the replace

- `grep -rn "#0051C3\|#0043A4\|#003585\|#E6F0FF\|#B8D5FF\|#0B132B\|#1F2D52\|#93C5FD\|#3B82F6" src/ index.html` must return nothing.
- Confirm `Button.tsx` primary variant renders `#047857` bg with white text (contrast ≥ 4.5:1). Confirm `#34D399` and `#6EE7B7` are only used on dark (`#0B1220`) surfaces, never on white — they fail contrast on light backgrounds.

---

## 4. `[REMOVE]` Announcement banner

In **`src/App.tsx`**: delete the `Banner` import and the `<Banner />` usage (the `<aside aria-label="Announcement">` from Section 0A of the visual spec). Keep `src/components/layout/Banner.tsx` on disk, unused.

Rationale: the new hero carries pricing itself (price chip + subline), and the vulnerability ticker below the hero replaces the banner as the attention strip. One strip at the top and bottom of the fold was competing.

## 5. `[RESTYLE]` `src/components/layout/Navbar.tsx` — black agency bar

Keep the entire mega-menu structure, state, keyboard handling, and mobile drawer logic. Only styling changes:

1. **Header bar** (`sticky top-0 z-40 w-full ...`): replace `bg-white border-b border-[#E2E8F0]` with `bg-[#0B1220] text-white border-b border-[#1F2B45]`. Remove the scrolled shadow class (a border is enough on ink).
2. **Brand**: keep `ShieldIcon`, change the logo box to `bg-[#047857]`; brand text `Kasaat` → `text-white`; sub-label `Bengaluru Security` → `text-slate-400`.
3. **Desktop triggers** (`Services`, `Solutions`, ...): `text-slate-300 hover:text-white`; chevrons `text-slate-400`.
4. **Mega-menu panels** (all five): panel bg `bg-[#111A2E]`, borders `border-[#1F2B45]`, subheaders (`Services Offerings` etc.) `text-slate-400`, item titles `text-slate-100`, item descriptions `text-slate-400`, icon wells `bg-[#12243B]` with `text-[#34D399]` icons, the Spotlight box `bg-[#12243B]`, its `NEW` badge emerald.
5. **Right CTAs**: `Contact sales` becomes a quiet text link — `text-sm font-medium text-slate-300 hover:text-white` (drop the outline `Button`). `Book a pentest` stays a filled `Button size="sm"` (now emerald after the color swap).
6. **Mobile**: drawer bg `bg-[#0B1220]`, item text `text-slate-200`, expandable section backgrounds `bg-[#111A2E]`, dividers `border-[#1F2B45]`. The `Book` pill keeps the filled style.
7. **Label rename** (recommended earlier): rename the `Engagement Models` trigger and the mobile drawer's `Engagement Models & Pricing` to `Pricing`. Destinations stay `'pricing'`.
8. Optional, skip by default: a decorative `EN` language chip from the reference design is not needed for an Indian firm.

## 6. `[REBUILD]` `src/components/home/Hero.tsx` — complete replacement

Delete the current hero (badge, sub-label, H1, subheading, pricing teaser, trust bullets, the whole terminal demo, dot grid, caption). Replace the component with:

```tsx
import Button from '../ui/Button';

interface HeroProps {
  /*
   * Keep the EXISTING prop/context names your current Hero uses.
   * Only two behaviors matter: opening the booking modal and
   * navigating to the methodology page. Rename below to match
   * the current wiring (e.g. onBookPentest / openBookPentestModal).
   */
  onBookPentest: () => void;
  onNavigate: (page: 'methodology') => void;
}

export default function Hero({ onBookPentest, onNavigate }: HeroProps) {
  return (
    <section className="relative bg-[#F8FAFC]">
      <div className="grid lg:grid-cols-2">

        {/* ---------- LEFT: illustration panel ---------- */}
        <div className="relative h-[420px] overflow-hidden bg-[#0B1220] sm:h-[520px] lg:h-[760px]">
          <img
            src="/astronaut.png"
            alt="Astronaut holding a glowing wireframe globe on a string, with bugs orbiting it"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          {/* readability scrim */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(11,18,32,0.5) 0%, rgba(11,18,32,0) 24%, rgba(11,18,32,0) 46%, rgba(11,18,32,0.72) 70%, rgba(11,18,32,0.97) 100%)',
            }}
          />

          {/* floating scope words */}
          <span className="absolute left-11 top-9 z-10 hidden items-center gap-2.5 font-mono text-[11px] tracking-[0.24em] text-[#E6F4EC] sm:flex">
            <i className="h-[7px] w-[7px] rotate-45 border-[1.5px] border-emerald-400" aria-hidden="true" />
            WEB APPS
          </span>
          <span className="absolute right-11 top-[108px] z-10 hidden items-center gap-2.5 font-mono text-[11px] tracking-[0.24em] text-[#E6F4EC] sm:flex">
            APIS
            <i className="h-[7px] w-[7px] rotate-45 border-[1.5px] border-emerald-400" aria-hidden="true" />
          </span>
          <span className="absolute left-10 top-[47%] z-10 hidden items-center gap-2.5 font-mono text-[11px] tracking-[0.24em] text-[#E6F4EC] sm:flex">
            <i className="h-[7px] w-[7px] rotate-45 border-[1.5px] border-emerald-400" aria-hidden="true" />
            CLOUD
          </span>
          <span className="absolute right-10 top-[35%] z-10 hidden items-center gap-2.5 font-mono text-[11px] tracking-[0.24em] text-[#E6F4EC] sm:flex">
            NETWORKS
            <i className="h-[7px] w-[7px] rotate-45 border-[1.5px] border-emerald-400" aria-hidden="true" />
          </span>

          {/* tagline */}
          <div
            className="absolute inset-x-8 bottom-8 z-10 font-display text-3xl font-bold leading-[1.14] tracking-tight text-white sm:inset-x-11 sm:bottom-10 sm:text-4xl"
            style={{ textShadow: '0 2px 26px rgba(11,18,32,0.85)' }}
          >
            When nothing goes right...<br />
            <span className="text-emerald-400">GO TEST.</span>
          </div>
        </div>

        {/* ---------- RIGHT: content panel ---------- */}
        <div className="relative flex flex-col justify-center px-6 py-16 sm:px-12 lg:min-h-[760px] lg:px-24">
          {/* rotating badge (decorative) */}
          <div className="absolute right-16 top-14 hidden h-32 w-32 md:block" aria-hidden="true">
            <div className="absolute inset-2 rounded-full border border-dashed border-[#C6D2E2]" />
            <svg viewBox="0 0 128 128" className="h-full w-full animate-spin-slow">
              <defs>
                <path id="kasaat-badge-circle" d="M64,64 m-50,0 a50,50 0 1,1 100,0 a50,50 0 1,1 -100,0" />
              </defs>
              <text fontSize="10.5" letterSpacing="3" fill="#0B1220">
                <textPath href="#kasaat-badge-circle">OFFENSIVE SECURITY • BENGALURU •</textPath>
              </text>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center font-mono text-xl font-bold text-[#0B1220]">
              $_
            </div>
          </div>

          <p className="font-mono text-[11.5px] tracking-[0.18em] text-emerald-700">
            THE ATTACKERS ARE ALREADY LOOKING. WE ARE TOO.
          </p>

          <h1 className="mt-6 font-display text-6xl font-bold leading-none tracking-[-0.035em] text-[#0B1220] sm:text-7xl lg:text-[112px]">
            <span className="sr-only">Kasaat — manual penetration testing for web applications, APIs and cloud</span>
            KASAAT<span className="text-emerald-600">.</span>
          </h1>

          <p className="mt-6 max-w-[460px] text-base leading-[1.75] text-slate-600 sm:text-[16.5px]">
            We break into your web applications, APIs and cloud — with written authorization,
            in isolated environments, and only verified findings in your report.
            Based in Bengaluru, testing for teams anywhere.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <Button variant="primary" size="lg" iconRight onClick={onBookPentest}>
              Book a pentest
            </Button>
            <Button variant="secondary" size="lg" onClick={() => onNavigate('methodology')}>
              See how we work
            </Button>
          </div>

          <div className="mt-8 rounded-md border border-dashed border-[#A9BACF] px-4 py-3 font-mono text-[11.5px] tracking-wide text-[#33415C]">
            FROM ₹40,000 / DOMAIN · +₹10,000 PER SUBDOMAIN
          </div>
          <p className="mt-3.5 font-mono text-[10.5px] tracking-[0.16em] text-slate-500">
            MORE THAN 5 SUBDOMAINS → CONTACT US · FREE RETEST INCLUDED
          </p>

          {/* vertical sticker (decorative) */}
          <div
            className="absolute right-0 top-1/2 hidden -translate-y-1/2 rounded-l-lg bg-[#0B1220] px-3.5 py-5 lg:block"
            aria-hidden="true"
          >
            <span
              className="font-mono text-[10.5px] tracking-[0.26em] text-white"
              style={{ writingMode: 'vertical-rl' }}
            >
              EVERY FINDING <b className="text-emerald-400">PROVEN</b>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
```

Implementation notes for the agent:

- **Wire-up:** reuse the exact modal-open mechanism the old hero used (if the modal opens via context or a differently named prop, keep that name — do not change `App.tsx` modal state). `See how we work` uses the same navigation call the old secondary CTA used (→ `'methodology'`).
- The old trust bullets (`Every finding manually verified`, `Free retest after you fix`, `Mutual NDA before we start`) intentionally leave the hero — the subline, sticker, and existing sections carry them.
- The `sr-only` span inside the H1 keeps SEO keywords ("manual penetration testing for web applications, APIs and cloud") while showing only the wordmark.
- The `scanLogs` terminal data in `src/data/mockData.ts` becomes unused after this rebuild — remove it only after confirming nothing else references it (check `ServiceDetail` and `Methodology` imports).
- Optional cohesion: apply `font-display` to the H1s of Services, Methodology, Pricing, About, Contact for a consistent typographic voice. Do not apply it to body text.

## 7. `[NEW]` `src/components/home/VulnTicker.tsx`

Create:

```tsx
const VULNERABILITIES = [
  'SQLI',
  'XSS',
  'IDOR',
  'SSRF',
  'RCE',
  'AUTH BYPASS',
  'MISCONFIG',
  'INFO DISCLOSURE',
];

export default function VulnTicker() {
  const row = [...VULNERABILITIES, ...VULNERABILITIES]; // duplicated for a seamless loop
  return (
    <div aria-hidden="true" className="overflow-hidden border-t border-[#1F2B45] bg-[#0B1220]">
      <div className="animate-marquee flex w-max items-center whitespace-nowrap py-4 font-mono text-xs tracking-[0.16em]">
        {row.map((v, i) => (
          <span key={i} className="flex items-center">
            <span className="px-1.5 text-[#9FB3C8]">{v}</span>
            <span className="px-3 text-emerald-400">×</span>
          </span>
        ))}
      </div>
    </div>
  );
}
```

Then in **`src/pages/Home.tsx`**: import it and render **directly after `<Hero />`**:

```tsx
<Hero ... />
<VulnTicker />
```

The marquee and spin keyframes were added in section 2.3; the `prefers-reduced-motion` guard disables both for users who ask for it.

## 8. `[RESTYLE]` Dark surfaces — explicit accent checks

Most of this happens automatically via the section 3 replace. Verify these specific spots:

- **`FinalCta.tsx`**: dot-grid `backgroundImage` color must be `#34D399` (was `#3B82F6`), keep `opacity-[0.05]`. The pulsing status dot stays emerald.
- **`Footer.tsx`**: bg `#0B1220`, borders `#1F2B45`, map pin icon `#34D399`, email/link accents `#6EE7B7`.
- **`SecuritySplit.tsx`**: the dark runner card and its sub-cards pick up the ink family; the `#3B82F6` shield icon → `#34D399`; the `#93C5FD` mono accents → `#6EE7B7`.
- **`About.tsx` / `Contact.tsx`**: dark boxes `#0B1220`, `#93C5FD` email accents → `#6EE7B7`.
- **Bottom banners on Services / Methodology / Pricing**: `bg-[#0B1220] border-[#1F2B45]` via the replace — confirm the CTA buttons inside them are emerald.

## 9. `[VERIFY]` Final QA checklist

1. **Color grep** returns nothing (see 3.6).
2. **Navbar**: black bar on every page; mega-menu opens on ink surfaces with readable text; mobile drawer dark; no white flash between banner removal and navbar.
3. **Hero**: split layout renders; left panel is the illustration at 3:4 with no stretching; tagline readable over the scrim; floating words hidden below `sm`; rotating badge hidden below `md`; sticker hidden below `lg`; sticker does not overlap the CTA buttons at 1440px and 1920px widths.
4. **Ticker**: animates continuously, no jump at the loop seam (row is duplicated and track is `w-max`); `aria-hidden` set.
5. **Contrast**: `#047857` on white/light surfaces only; `#34D399` / `#6EE7B7` on `#0B1220` only.
6. **Booking modal** still opens from the hero CTA and carries the same behavior as before.
7. **No layout regressions** on Services / Methodology / Pricing / About / Contact — they should look identical apart from the color swap.
8. `npm run build` passes with no TS errors (removed `scanLogs` included).

## 10. Suggested order of work

1. Add `public/astronaut.png` (asset)
2. Fonts + tailwind config + tokens.css keyframes (section 2)
3. Global color replace + grep verify (section 3)
4. Check `Button.tsx`, `Badge.tsx`, `Card.tsx` render correctly with new palette
5. Navbar restyle (section 5)
6. Banner removal from `App.tsx` (section 4)
7. Hero rebuild (section 6)
8. VulnTicker + Home insertion (section 7)
9. Dark-surface accent pass (section 8)
10. Full QA checklist (section 9)

---

### Reference values (from the approved mockup, `direction-f-agency.html`)

| Purpose | Value |
| :--- | :--- |
| Ink base | `#0B1220` |
| Ink elevated / active / line | `#111A2E` / `#12243B` / `#1F2B45` |
| Light page bg | `#F8FAFC` |
| Accent on light | `#047857` (hover `#065F46`) |
| Accent on dark | `#34D399` (links `#6EE7B7`) |
| Ticker text on ink | `#9FB3C8` |
| Floating words on illustration | `#E6F4EC`, marker `border-emerald-400` |
| Price chip | border dashed `#A9BACF`, text `#33415C` |
| Hero wordmark | Space Grotesk 700, `tracking-[-0.035em]`, emerald period |
| Badge circle text | JetBrains Mono 10.5px, `letterSpacing 3`, ink fill |
| Sticker | ink bg, white text, `tracking-[0.26em]`, `writingMode: vertical-rl` |
