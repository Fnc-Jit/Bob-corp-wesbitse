# Kasaat Website — Content & Change Spec

This replaces the "Bob Corp" mockup inventory. It is organised in the same hierarchy as your site so each section maps to a file you can edit. Every section is tagged:

- **[RENAME]** brand name or domain changes only
- **[CHANGE]** existing content that must be altered
- **[ADD]** new content or a new section
- **[EXPAND]** same content, richer copy (new copy is written out below)
- **[REVIEW]** claims you should confirm are true before publishing

---

## 0. Read this first

### 0.1 Pricing you provided (the only pricing in this document)

| Item | Price |
| :--- | :--- |
| Base domain | ₹40,000 |
| Each additional subdomain | ₹10,000 |
| More than 5 | Contact us |

**Assumptions I made. Please confirm or correct:**

1. Currency is INR (₹), since the firm is in Bengaluru.
2. "More than 5" means more than 5 *additional* subdomains on top of the base domain. If you meant 5 in-scope targets in total, change the cut-off in section 6.1.
3. I have **not** added any prices for the retainer, enterprise, cloud, network, or red team work. Those stay "Contact us / Custom", as you asked.
4. I have not mentioned taxes (GST). Add a line if you want one.

### 0.2 Highest-priority changes

1. Rename Bob Corp to **Kasaat** everywhere (section 1).
2. Replace the qualitative pricing with the domain-based pricing (section 6).
3. Add a new **Methodology** page, "How we do a complete vulnerability analysis" (section 5). This is the biggest content gap.
4. Add pricing FAQs and a "what counts as a subdomain" explainer (sections 6 and 8).
5. Remove or soften claims that are fabricated or risky to promise (section 11).

---

## 1. Rename Map [RENAME]

| Old | New |
| :--- | :--- |
| `Bob Corp` / `BobCorp` | `Kasaat` |
| `Bob Corp Technologies Pvt. Ltd.` | `[Kasaat legal entity name. Confirm before using "Pvt. Ltd."]` |
| `bobcorp-recon-engine v2.6.4` | `kasaat-recon-engine` (drop the fake version number or keep it clearly as a demo) |
| `BOB-CORP ISOLATED RUNNER` | `KASAAT ISOLATED RUNNER` |
| `ws-bcorp-9481a` | `ws-kasaat-xxxxx` |
| `security@bobcorp.in` | `[your real Kasaat email]` |
| `About Bob Corp` | `About Kasaat` |
| `Bob Corp` in the Footer, Navbar, FAQ, testimonials, and meta tags | `Kasaat` |

**Files to search and replace:** `index.html`, `src/components/layout/Navbar.tsx`, `Footer.tsx`, `Banner.tsx`, `src/components/home/Hero.tsx`, `SecuritySplit.tsx`, `src/pages/About.tsx`, `Contact.tsx`, `src/data/mockData.ts`.

---

## 2. Global Chrome

### 2.1 Document Metadata (`index.html`) [CHANGE]

- **Title:** `Kasaat | Penetration Testing & Vulnerability Analysis, Bengaluru`
- **Meta description:** `Kasaat delivers manual-led penetration testing and complete vulnerability analysis for web applications, APIs, cloud, and networks. Transparent domain-based pricing. Based in Bengaluru.`

### 2.2 Announcement Banner (`Banner.tsx`) [CHANGE]

- **Badge:** `New`
- **Message (replace):** `Transparent pricing: ₹40,000 for your base domain, ₹10,000 per additional subdomain.`
- **CTA:** `See pricing` → `#pricing`
- *Optional second banner for later:* the original AI-assisted scanning message, once the workflow is live.

### 2.3 Navbar & Mega-Menus (`Navbar.tsx`, `NAVIGATION_DATA`)

- **Brand:** `Kasaat` / `Bengaluru Security` [RENAME]
- [ADD] A new top-level link `Methodology` → `#methodology` (see section 5). Place it between `Solutions` and `Resources`.
- [CHANGE] Under **Services**, add a pinned first item: `Complete Vulnerability Analysis`, with description: *Our end-to-end assessment: discovery, scanning, manual validation, exploitation proof, and a prioritised fix plan.* Link to `#methodology`.
- [CHANGE] Under **Solutions**, the three audience items currently link to `#pricing`. Keep that, but update the descriptions to remove timeline promises you cannot yet guarantee (section 11).
- [EXPAND] Services mega-menu descriptions (replace the existing one-liners):
  - **Web Application Pentesting:** *Manual testing of your application's logic, authentication, sessions, and data handling against the OWASP Top 10 and beyond.*
  - **API Security Testing:** *REST, GraphQL, and gRPC endpoints tested for broken authorization, excessive data exposure, mass assignment, and abuse of business logic.*
  - **Cloud & Infrastructure Review:** *Configuration and identity review of your AWS, GCP, or Azure environment, including IAM privilege paths, storage exposure, and container security.*
  - **Network Penetration Testing:** *External and internal testing to show how an attacker could move from one foothold to your critical systems.*
  - **Continuous Vulnerability Assessment:** *Ongoing discovery and monitoring of your public attack surface, with every alert reviewed by a human before it reaches you.*
  - **Red Teaming & Adversary Simulation:** *Goal-driven exercises that test how well your people, processes, and detection hold up against a realistic attacker.*
- **CTAs:** `Contact sales`, `Book a pentest`, unchanged.

### 2.4 "Book a Pentest" Modal (`App.tsx`) [CHANGE / ADD]

- **Placeholders:** keep, but swap the persona/company examples to neutral ones: `e.g. Priya Nair`, `e.g. priya@yourcompany.com`, `e.g. Your Company Pvt. Ltd.`
- [ADD] Two new fields **before** the free-text scope notes:
  - **Base domain** (text): `e.g. yourcompany.com`
  - **Number of additional subdomains** (dropdown): `0`, `1`, `2`, `3`, `4`, `5`, `More than 5 (we'll contact you)`
- [ADD] A **live estimate line** under those fields:
  - For 0 to 5 additional subdomains: `Estimated price: ₹{40,000 + 10,000 × n}`
  - For "More than 5": `Custom quote. Our team will contact you.`
  - Small text under it: `Final scope is confirmed after your scoping call.`
- **Service dropdown:** keep the six options. [ADD] `Complete Vulnerability Analysis` as the first option.
- **Confirmation state:** keep the structure. [REVIEW] The "within 4 business hours" promise should only stay if you can meet it.

### 2.5 Footer (`Footer.tsx`)

- [RENAME] Legal entity and copyright line.
- [REVIEW] Address: if you do not have a registered Indiranagar office yet, use `Bengaluru, Karnataka, India` only.
- [REVIEW] The status line `Security Operations Active • All systems operational` suggests a live status system. Remove it unless one exists.
- [CHANGE] Footer links: add `Methodology` under Company and `Pricing` under Resources & Legal.
- [REVIEW] Do not link `SOC 2 & ISO 27001 Alignment` unless you can back it up (section 11).

---

## 3. Home Page

### 3.1 Hero & Terminal (`Hero.tsx`) [EXPAND / CHANGE]

- **Badge:** `Offensive Security · Bengaluru`
- **H1:** `Offensive security, built for speed.` (keep)
- **New subheading (ADD):** *Kasaat finds the weaknesses in your web applications, APIs, and cloud before attackers do. We combine automated discovery with hands-on manual testing, and we only report what we have verified.*
- **Pricing teaser line (ADD):** *Pentests from ₹40,000 per domain. No hidden tiers.*
- **Trust bullets (CHANGE):**
  - `Every finding manually verified`
  - `Free retest after you fix`
  - `Mutual NDA before we start`
- **Primary CTA:** `Book a pentest`. **Secondary CTA (ADD):** `See how we work` → `#methodology`
- **Terminal mockup:** keep it, but label it clearly as a demo: add a small caption `Illustrative output. No real client data.` [REVIEW] Remove the `OSCP #84912` operator ID, since it reads as a real certificate number.

### 3.2 Partner Trust Strip (`TrustStrip.tsx`) [CHANGE / REVIEW]

The six placeholder logos (`NEXUS PAY`, `CLOUDPULSE`, etc.) are fictional. Replace with one of:

- **Option A (recommended until you have clients):** replace the strip with a "Standards we test against" row: `OWASP`, `NIST`, `MITRE ATT&CK`, `CIS Benchmarks`, `CVSS`.
- **Option B:** remove the section.

Never show logos of companies that are not real clients.

### 3.3 Stats Row (`StatsRow.tsx`, `STATS_DATA`) [CHANGE]

The current numbers (14,800+ vulnerabilities, 450+ assets, 99.8% pass rate) are placeholders and are not true for a new firm. Replace with **process facts** you can stand behind:

1. **`100%`** — *Findings manually verified* (`No scanner output goes into a report unchecked`)
2. **`6`** — *Testing disciplines* (`Web, API, cloud, network, continuous, red team`)
3. **`Free`** — *Retest after fixes* (`Confirm your fixes at no extra cost`) [REVIEW the retest window]
4. **`₹40,000`** — *Starting price per domain* (`₹10,000 per additional subdomain`)

### 3.4 Services Grid (`ServicesGrid.tsx`)

- [ADD] A **first card**: `Complete Vulnerability Analysis`, tag `Full Assessment`, summary: *A structured end-to-end assessment of your domain and its subdomains. See the methodology.*
- [EXPAND] On each of the six existing cards, add a one-line "Best for" line. Examples:
  - Web App: `Best for: SaaS products, customer portals, e-commerce`
  - API: `Best for: mobile backends, partner integrations, microservices`
  - Cloud: `Best for: teams that have recently migrated or scaled on AWS/GCP/Azure`
  - Network: `Best for: companies with offices, VPNs, or on-premise servers`
  - Continuous: `Best for: fast-shipping teams whose attack surface changes every sprint`
  - Red team: `Best for: mature teams that want to test detection and response`
- [REVIEW] The durations (e.g. `5 - 10 Business Days`) should be estimates you can meet. Add the word `Typical`.

### 3.5 Workflow Timeline (`WorkflowTimeline.tsx`, `WORKFLOW_STEPS`) [EXPAND]

Keep the four phases and rewrite the action items as follows.

**Step 01 — Scoping & Rules of Engagement** (`Typical: Day 1 - 2`)
- Deliverable: `Signed Scope & Rules of Engagement`
- We confirm your base domain and the subdomains in scope.
- We agree on testing windows, off-limits systems, and an emergency contact.
- We sign a mutual NDA and a written authorization to test.
- You provide test accounts for each user role.
- We open a shared channel (Slack or Teams) for questions and urgent findings.

**Step 02 — Discovery, Analysis & Manual Testing** (`Typical: Day 3 - 7`)
- Deliverable: `Live findings channel`
- We map what is actually exposed: pages, endpoints, parameters, technologies, and third-party services.
- Automated tools sweep for known weaknesses and misconfigurations.
- A human tester validates each result, discards false alarms, and attempts safe proof-of-exploitation.
- We test the logic scanners cannot: access control, multi-tenant separation, business-flow abuse.
- Critical issues are reported to you immediately, not saved for the final report.

**Step 03 — Reporting** (`Typical: Day 8 - 9`)
- Deliverable: `Full report (PDF)`
- Executive summary for leadership and auditors.
- Technical detail for every finding: where it is, how to reproduce it, why it matters.
- Prioritised remediation guidance with code-level examples where possible.
- A walkthrough call with your engineers.

**Step 04 — Retest & Closure** (`Within the retest window`)
- Deliverable: `Updated report & closure letter`
- You fix; we re-test each finding.
- Every finding is marked fixed, partially fixed, or still open.
- You receive an updated report reflecting the current state.

**Sidebar metadata (CHANGE):** Communication: `Dedicated Slack / Teams channel` | Auditor acceptance: replace the `100% Guaranteed` claim (section 11).

### 3.6 Security & Isolation Split (`SecuritySplit.tsx`) [EXPAND / REVIEW]

- [EXPAND] Intro paragraph (ADD): *You are trusting us with access to your systems. We treat your data as if it were ours to lose: encrypted, access-limited, and deleted when the engagement ends.*
- Keep the four pillars, with expanded descriptions:
  1. **End-to-End Encryption:** Data is encrypted in transit and at rest.
  2. **Strict Least-Privilege Access:** Only the testers assigned to your engagement can see your data.
  3. **Per-Client Isolated Workspaces:** Each client gets a separate workspace and folder. Nothing is shared between clients.
  4. **Abstracted AI Recon:** Where we use AI assistance, we feed it abstracted, de-identified data, never your raw client or personal data.
- [REVIEW] Technical specifics in the diagram (`AES-256-GCM`, `TLS 1.3 Mutual Auth`, `Memory Scrubbing: Post-Test Zeroed`, `Zero artifacts held post-attestation`). Keep only what you actually implement. Replace others with the plain statements above.

### 3.7 Compliance Band (`ComplianceBand.tsx`, `COMPLIANCE_ITEMS`) [CHANGE]

Relabel the section **"Standards we test against"** instead of implying certification:

1. `OWASP ASVS / Top 10` — *Web & API standard*
2. `NIST SP 800-115` — *Technical testing guide*
3. `MITRE ATT&CK` — *Adversary behaviour framework*
4. `CIS Benchmarks` — *Cloud and system hardening*
5. `CVSS v3.1` — *Severity scoring*

Add a sentence: *Our reports are structured to support your ISO 27001, SOC 2, and PCI DSS evidence needs. Kasaat itself does not hold these certifications.* [REVIEW: only keep the second sentence if true.]

### 3.8 Testimonials (`Testimonials.tsx`) [CHANGE / REVIEW]

The three testimonials are fictional. Do not publish fabricated client quotes. Options:

- **Remove the section** until you have real quotes.
- **Replace with a "What you can expect" section** with three cards: *Clear reports* ("Every finding includes steps to reproduce it"), *Direct access* ("You talk to the tester who found the issue"), *Fixes, not just findings* ("Remediation guidance for your stack").

### 3.9 FAQ Accordion (`FaqAccordion.tsx`, `FAQ_DATA`) [EXPAND / ADD]

Keep the six existing questions (update answers to match section 6 and remove the guarantees noted in section 11) and **add** these (full copy in section 8).

### 3.10 Final CTA (`FinalCta.tsx`) [CHANGE]

- Badge: `Now booking engagements`
- Headline: `Find the gaps before attackers do.` (keep)
- Guarantees (replace): `✓ Transparent pricing from ₹40,000` · `✓ Free retest after fixes` · `✓ Based in Bengaluru`
- CTA: `Book a pentest`

---

## 4. Services Pages

### 4.1 Services Directory (`#services`) [CHANGE / ADD]

- Add the `Complete Vulnerability Analysis` service (section 4.2) as the first entry and add `Full Assessment` to the category filter tabs.
- Bottom banner (EXPAND): *Need more than 5 additional subdomains, or a mix of web, cloud, and network? Contact us for a tailored scope.* CTA `Get a tailored scope`.

### 4.2 Service Detail — NEW service: `complete-vulnerability-analysis` [ADD]

Add this entry to `SERVICES_DATA`.

- **Title:** `Complete Vulnerability Analysis`
- **Category:** `Full Assessment`
- **Summary:** *A structured, end-to-end assessment of your domain and its in-scope subdomains. We find what is exposed, test how it can be abused, prove which issues are real, and tell you exactly how to fix them.*
- **Target audience:** Startups, SaaS companies, and growing businesses preparing for an audit, a launch, or a customer security review.
- **Methodology (8 items):** see the full phase breakdown in section 5.2.
- **Deliverables (5 items):** Executive summary; technical findings with reproduction steps; severity-ranked remediation plan; scope & coverage statement; free retest and updated report.
- **Scope checklist (4 items):** Base domain; list of subdomains in scope (each additional subdomain is charged per section 6); test accounts for each user role; testing windows and off-limits systems.
- **Pricing note (ADD):** *Priced per domain: ₹40,000 for the base domain, ₹10,000 per additional subdomain. More than 5 additional subdomains, contact us.*

### 4.3 Existing six services — [EXPAND]

For each existing detail page, **add two new blocks** and keep all existing data (methodology, deliverables, scope, sample findings):

1. **"How we test this" (ADD):** a short paragraph, written below.
2. **"Pricing" (ADD):** a pricing note.

**Web Application Pentesting**
- *How we test this:* We use your application the way a customer would, then the way an attacker would. We log in as each role (admin, user, auditor) and check whether one can read or change another's data, bypass approval steps, or hijack a session. Automated scanners are used for coverage, but every issue in the report was confirmed by a person.
- *Pricing:* Per domain: ₹40,000 base, ₹10,000 per additional subdomain. More than 5, contact us.

**API Security Testing**
- *How we test this:* We start from your API specification (or build one by observing traffic) and test every endpoint for authentication gaps, broken object-level authorization, excessive data in responses, mass assignment, and missing rate limits. For GraphQL, we also test query depth, batching, and introspection exposure.
- *Pricing:* APIs hosted on your domain or its subdomains are priced per the domain model. Large or multi-service APIs: contact us.

**Cloud & Infrastructure Review**
- *How we test this:* With read-only access, we review identity and access policies, storage permissions, network rules, secrets handling, and container configuration, then map how a stolen credential could be chained into broader access.
- *Pricing:* Contact us. Cloud scope depends on the size of the environment.

**Network Penetration Testing**
- *How we test this:* From the outside we identify exposed services and test them for weak configuration and known flaws. For internal testing, we start from the position of a compromised workstation or visitor and see how far an attacker can get.
- *Pricing:* Contact us.

**Continuous Vulnerability Assessment**
- *How we test this:* We monitor your public domains, subdomains, and exposed services over time, flag new or changed assets, and have an analyst review every alert before it reaches you.
- *Pricing:* Contact us.

**Red Team & Adversary Simulation**
- *How we test this:* We agree on a target (for example, access to a specific system or dataset) and attempt to reach it by any approved means, including phishing and lateral movement, while your defenders respond as normal. The goal is to measure detection and response, not just find bugs.
- *Pricing:* Contact us.

---

## 5. NEW PAGE — Methodology (`#methodology`, `src/pages/Methodology.tsx`) [ADD]

Add to `src/App.tsx` routing and the Navbar. Suggested structure: hero, phase timeline (8 phases), "what you receive", "what we don't do", CTA.

### 5.1 Page hero

- **H1:** `How we perform a complete vulnerability analysis`
- **Intro:** *A vulnerability scan tells you what a tool noticed. A vulnerability analysis tells you what is actually exploitable, how bad it is for your business, and what to fix first. Here is how every Kasaat engagement works, from the first call to the final retest.*

### 5.2 The eight phases

**Phase 1: Scoping & authorization**
We confirm your base domain and which subdomains are in scope. Everything not listed is out of bounds. We agree on testing windows, systems to avoid, and who to call if something breaks. Testing begins only after we have signed a mutual NDA and a written authorization.

**Phase 2: Discovery & mapping**
We build a picture of your attack surface the way an outsider would see it: subdomains and DNS records, open ports and services, technologies and versions, login pages and hidden paths, API endpoints, and third-party components. The result is an inventory of everything in scope, including assets your team may have forgotten.

**Phase 3: Automated vulnerability scanning**
We run scanners across the mapped surface to cover known weaknesses quickly: outdated software, missing security headers, weak TLS settings, exposed files, and common misconfigurations. This gives breadth. Scanner output is treated as a list of leads, never as findings.

**Phase 4: Manual testing & validation**
This is where most of the value is. A human tester works through each lead and then goes beyond the scanner: testing authentication and session handling, access control between roles and between customers, input handling (injection and cross-site scripting), file uploads, business logic such as pricing or workflow abuse, and API behaviour. Each issue is confirmed with a safe proof-of-concept. If we cannot reproduce it, it does not go in the report.

**Phase 5: Exploitation & impact analysis**
For confirmed issues we show what an attacker could actually achieve: read another customer's data, take over an account, escalate privileges, or reach internal systems. We also check whether low-severity issues can be chained into something serious. We do this carefully and within the agreed rules, and we do not damage data or disrupt service.

**Phase 6: Risk rating & prioritisation**
Each finding is scored with CVSS v3.1, then adjusted for your context: how easy it is to exploit, what data is exposed, and whether the asset is public. You get a clear order of work: fix these first, then these, then these.

**Phase 7: Reporting & remediation guidance**
You receive an executive summary for leadership and auditors, and a technical section with, for every finding, the affected URL or component, step-by-step reproduction, evidence, business impact, and a specific fix (with code or configuration examples where possible). We then walk your engineers through the report on a call.

**Phase 8: Retest & closure**
After you apply fixes, we re-test every finding and mark each as fixed, partially fixed, or still open, and issue an updated report. This is how you prove to customers and auditors that the issues were resolved.

### 5.3 What you receive (ADD)

- Executive summary (plain language)
- Technical findings with reproduction steps and evidence
- Severity-ranked remediation plan
- Scope and coverage statement (what was tested, what was not)
- Walkthrough call with your engineers
- Retest and updated report

### 5.4 What we don't do (ADD)

- We do not test anything outside the written scope.
- We do not run denial-of-service attacks unless explicitly agreed.
- We do not keep or share your data after the engagement ends beyond what is agreed in the NDA.
- We do not pad reports with unverified scanner output.

### 5.5 How pricing maps to this process (ADD)

*Each domain gets the full eight-phase analysis. The base domain is ₹40,000. Each additional subdomain you add to scope is ₹10,000, and receives the same phases. Need more than 5 additional subdomains? Contact us and we will scope it together.*

---

## 6. Engagement Models & Pricing (`#pricing`, `Pricing.tsx`, `PRICING_PLANS`) [CHANGE / ADD]

### 6.1 NEW section at the top: "Simple, domain-based pricing"

- **H2:** `Simple, transparent pricing`
- **Intro:** *Price depends on what is in scope. Start with your base domain, add the subdomains you want tested, and see your price up front.*

| What | Price |
| :--- | :--- |
| Base domain | **₹40,000** |
| Each additional subdomain | **+ ₹10,000** |
| More than 5 additional subdomains | **Contact us** |

**Examples (ADD as a small table or cards):**

| Scope | Price |
| :--- | :--- |
| Base domain only | ₹40,000 |
| Base + 1 subdomain | ₹50,000 |
| Base + 2 subdomains | ₹60,000 |
| Base + 3 subdomains | ₹70,000 |
| Base + 4 subdomains | ₹80,000 |
| Base + 5 subdomains | ₹90,000 |
| Base + more than 5 subdomains | Contact us |

*(These are simply your two prices multiplied out. No new pricing has been added.)*

**What is included in every engagement (ADD):**
- The full eight-phase vulnerability analysis (link to `#methodology`)
- Executive and technical report
- Walkthrough call with your engineers
- Free retest after fixes [REVIEW the retest window before publishing]

**Interactive price calculator (ADD, optional):** a dropdown for 0 to 5 additional subdomains that shows the price, and shows `Contact us` for "More than 5". Reuse the same logic as the modal in section 2.4.

**"What counts as a subdomain?" (ADD):** *A subdomain is any separate hostname under your domain, such as `app.yourcompany.com`, `api.yourcompany.com`, or `admin.yourcompany.com`. Your base domain (`yourcompany.com`) is the first item. Different paths on the same hostname (for example `/login` and `/dashboard`) do not count as separate subdomains.*

### 6.2 The three engagement cards (`PRICING_PLANS`)

Reframe the three cards so that the first uses the domain price and the other two stay custom. **Do not add numbers to the second and third.**

1. **Per-Domain Pentest** (replaces "Fixed-Scope Pentest")
   - Price label: `From ₹40,000`
   - Sub-label: `₹10,000 per additional subdomain`
   - CTA: `Book a Pentest`
   - Features: Complete vulnerability analysis; manual exploitation and validation; executive + technical report; walkthrough call; free retest; same-day notification of critical findings; dedicated channel (Slack/Teams).
   - Remove from this plan: `1 Web App or API (up to 30 endpoints)` and `5–7 business days`. These conflict with the new domain model.
2. **Security Retainer** (keep as is)
   - Price label: `Custom`
   - Description (EXPAND): *For teams that ship often. Regular testing through the year, so new features are checked before attackers find the gaps.*
   - CTA: `Talk to us about a retainer`
3. **Enterprise Custom** (keep as is)
   - Price label: `Custom`
   - Description (EXPAND): *For larger or more complex environments: many applications, cloud and network scope, red team exercises, and bespoke reporting.*
   - CTA: `Contact Enterprise Sales`

### 6.3 Comparison matrix (`comparisonMatrix`) [CHANGE]

- Keep the four categories.
- [REVIEW] Remove or reword rows that rely on guarantees (`Zero False Positives Guarantee`, `Signed Certificate of Attestation`, `SOC 2 / ISO 27001 Auditor Deck`) unless you deliver them.
- [ADD] A top row, `Pricing basis`: `Per domain` | `Custom` | `Custom`.
- [ADD] A row, `Scope`: `Base domain + up to 5 additional subdomains` | `Multiple scopes through the year` | `Unlimited scope, tailored`.

### 6.4 "More than 5?" banner (ADD)

At the bottom of the pricing page:
**Headline:** `Testing more than 5 additional subdomains?`
**Copy:** *Larger scopes are quoted individually so we can plan the work properly. Tell us what you have and we will respond with a tailored scope.*
**CTA:** `Contact us`

---

## 7. About & Team (`About.tsx`, `TEAM_MEMBERS`)

### 7.1 Story [EXPAND / ADD]

- **Heading:** `Security testing that engineers respect`
- **Story paragraph (ADD):** *Kasaat was founded in Bengaluru by a team of security practitioners and engineers who were tired of reports full of scanner noise. We built the firm around three ideas: test like an attacker, report like an engineer, and price in the open.*
- [REVIEW] Do not claim an "origin year", "years of experience", or number of vulnerabilities disclosed unless true.
- Replace the metrics `100% manual exploit verification` and `24 hrs median scoping turnaround` with items you can meet, e.g. `Every finding verified by a person` and `Scoping response within 1 business day`.

### 7.2 Values — keep the four and [EXPAND]

1. **Technical rigor over scanner output:** *Tools find leads. People find vulnerabilities.*
2. **Zero noise:** *If we cannot reproduce it, we do not report it.*
3. **Engineering empathy:** *Every finding comes with a fix your developers can actually apply.*
4. **Responsible, safe testing:** *We test only inside written scope and never put your service at risk.*

### 7.3 Team (`TEAM_MEMBERS`) [CHANGE / REVIEW]

The five fictional profiles (Karan Rathore and others), their certifications (OSCE, OSCP, CISSP, CREST), and numbers such as "150+ critical vulnerabilities disclosed" are fabricated. Replace with the **real Kasaat team**: name, role, one-line focus area, and only the certifications each person actually holds. Suggested card format:

- **Name** — *Role*
- *Focus:* e.g. Application security, Cloud security
- *Certifications:* only those held (or leave blank)
- *One-line bio*

If you prefer not to name individuals yet, use a "Our team" section with role descriptions instead.

### 7.4 Security Advisory Blog link [CHANGE]

The navbar points `Security Advisory Blog` at `#about`. Either remove it or point to a real blog page later.

---

## 8. FAQ (`FAQ_DATA`) [EXPAND / ADD]

### 8.1 Existing six (updated answers)

1. **How do you determine the scope and pricing for a pentest?** *Pricing is based on domains. The base domain is ₹40,000 and each additional subdomain is ₹10,000. For more than 5 additional subdomains, or for cloud, network, and red team work, we scope and quote individually after a short call.*
2. **What is your typical turnaround?** *Most single-domain engagements take about one to two weeks from kickoff to report, depending on size and how quickly we receive access. We confirm a timeline when we agree scope.*
3. **What is included in the final report?** *An executive summary, technical findings with reproduction steps and evidence, risk ratings, and a prioritised remediation plan with specific fixes. We also run a walkthrough call with your engineers.*
4. **Do you charge extra for retesting?** *No. A retest after you apply fixes is included. We re-test each finding and issue an updated report.* [REVIEW window]
5. **How do you protect our confidential data?** *We sign an NDA before testing, restrict access to the testers on your engagement, keep each client's data in a separate workspace, encrypt data in transit and at rest, and delete or return it at the end of the engagement as agreed.*
6. **Will auditors accept your reports?** *Our reports document scope, method, findings, and retest results, which is the evidence auditors typically ask for. Acceptance is always the auditor's decision, so if you have a specific auditor, share their requirements with us at scoping.* (replaces any "100% guaranteed" claim)

### 8.2 NEW questions to add

7. **What is included in a complete vulnerability analysis?** *Eight phases: scoping, discovery, automated scanning, manual testing, exploitation and impact analysis, risk rating, reporting, and retest. See our methodology page for details.*
8. **What counts as a subdomain?** *Any separate hostname under your base domain, for example `app.`, `api.`, or `admin.`. Different pages or paths on one hostname are not separate subdomains.*
9. **What if I have more than 5 subdomains?** *Contact us. Larger scopes are quoted individually so we can plan the work properly.*
10. **Is the price per domain or per application?** *Per domain, with an additional charge for each extra subdomain in scope.*
11. **How is a vulnerability analysis different from a vulnerability scan?** *A scan is automated and reports what a tool detected, including false alarms. An analysis adds manual testing, proof that each issue is real, impact assessment, prioritisation, and fix guidance.*
12. **Will testing disrupt my live site?** *We agree testing windows and off-limits systems up front, avoid destructive tests, and keep a direct channel open so we can pause immediately if something looks wrong. For sensitive production systems, we can test a staging copy.*
13. **What do you need from us to start?** *Your base domain, the list of subdomains in scope, test accounts for each user role, and a named contact for the engagement.*
14. **Can you test cloud, network, or run a red team exercise?** *Yes. These are scoped and priced individually. Contact us.*

---

## 9. Contact & Scoping (`Contact.tsx`)

### 9.1 Form [CHANGE / ADD]

- **Placeholders (neutral):** Full name `e.g. Priya Nair`; email `e.g. priya@yourcompany.com`; company `e.g. Your Company Pvt. Ltd.`
- [ADD] Fields: `Base domain`, `Number of additional subdomains` (dropdown 0 to 5, "More than 5"), same as the modal in section 2.4, with the estimate line.
- **Service interest options:** keep the 7, and [ADD] `Complete Vulnerability Analysis` first.
- **Timeline options:** keep the 4.
- **Confirmation message:** *Thanks. We will review your scope and reply within one business day with next steps and a calendar link.* [REVIEW the promised response time]

### 9.2 Sidebar details [REPLACE with real data]

- **Email:** `[real Kasaat email]`
- **Phone:** `[real number or remove]`
- **PGP key:** remove unless you publish a real one
- **Address:** `[real address or "Bengaluru, Karnataka, India"]`
- **Legal entity:** `[confirm]`
- [ADD] Short copy: *Tell us your domain and what you want tested. We will confirm scope and price before any work starts.*

---

## 10. Suggested New Legal / Trust Pages [ADD]

Optional small pages that make the site more credible:

1. **Rules of Engagement & Authorization:** what we need signed before testing.
2. **Responsible Disclosure:** how researchers can report issues to Kasaat itself.
3. **Privacy Policy & Terms of Engagement:** required if the contact form collects data.
4. **Data Handling Summary:** one page repeating the four security pillars in plain language.

---

## 11. Claims to Remove, Soften, or Verify [REVIEW]

These appear in the old mockup. Each is risky to publish unless it is literally true.

| Old claim | Why risky | Replacement |
| :--- | :--- | :--- |
| `Zero false positives guaranteed` | Absolute guarantees are hard to meet | `Every finding manually verified` |
| `Auditor Acceptance: 100% Guaranteed` | Acceptance is the auditor's decision | `Reports structured to support audit evidence` |
| `SOC 2 & ISO 27001 Aligned` badge | Implies certification | `Reports support SOC 2 / ISO 27001 evidence` |
| `99.8% retest pass rate`, `14,800+ vulnerabilities`, `450+ assets` | Fabricated statistics | Process facts (section 3.3) |
| Named testimonials and client logos | Fabricated clients | Remove or replace (3.2, 3.8) |
| Fictional team with certifications | Fabricated credentials | Real team only (7.3) |
| `OSCP #84912` | Looks like a real certificate number | Remove |
| `Fixed-price scoping in 24 hours`, `4 business hours` response | Operational promises | Only keep if you can meet them |
| `Zero artifacts held post-attestation`, `Memory scrubbing: post-test zeroed` | Technical claims | Keep only what you implement |
| `AI-assisted scanning is now live` | Not true until the workflow is built | Pricing banner (2.2) |
| Footer `All systems operational` | Implies a live status system | Remove |
| `CERT-In aligned`, `PCI DSS Requirement 11.3` mappings | Compliance claims | Reword as "standards we test against" |

---

## 12. Source-File Change Map

| File | Change type | What to do |
| :--- | :--- | :--- |
| `index.html` | RENAME, CHANGE | New title and meta description (2.1) |
| `src/App.tsx` | CHANGE, ADD | Modal fields and estimate (2.4); add `#methodology` route |
| `src/components/layout/Banner.tsx` | CHANGE | Pricing banner (2.2) |
| `src/components/layout/Navbar.tsx` + `NAVIGATION_DATA` | RENAME, ADD, EXPAND | Brand, Methodology link, new descriptions (2.3) |
| `src/components/layout/Footer.tsx` | RENAME, REVIEW | Entity, address, status line, links (2.5) |
| `src/components/home/Hero.tsx` | EXPAND, CHANGE | Subheading, pricing teaser, bullets, terminal caption (3.1) |
| `src/components/home/TrustStrip.tsx` | CHANGE | Replace partners with standards (3.2) |
| `src/components/home/StatsRow.tsx` + `STATS_DATA` | CHANGE | Process facts (3.3) |
| `src/components/home/ServicesGrid.tsx` | ADD, EXPAND | New first card, "Best for" lines (3.4) |
| `src/components/home/WorkflowTimeline.tsx` + `WORKFLOW_STEPS` | EXPAND | Rewritten steps (3.5) |
| `src/components/home/SecuritySplit.tsx` | EXPAND, REVIEW | Intro, pillar descriptions (3.6) |
| `src/components/home/ComplianceBand.tsx` + `COMPLIANCE_ITEMS` | CHANGE | "Standards we test against" (3.7) |
| `src/components/home/Testimonials.tsx` + `TESTIMONIALS_DATA` | CHANGE | Remove or replace (3.8) |
| `src/components/home/FaqAccordion.tsx` + `FAQ_DATA` | EXPAND, ADD | 14 questions (8) |
| `src/components/home/FinalCta.tsx` | CHANGE | Badge and guarantees (3.10) |
| `src/pages/Services.tsx` + `SERVICES_DATA` | ADD, EXPAND | New service, "How we test this", pricing notes (4) |
| `src/pages/ServiceDetail.tsx` | ADD | Render "How we test this" and "Pricing" blocks |
| `src/pages/Methodology.tsx` (new) | ADD | Full methodology page (5) |
| `src/pages/Pricing.tsx` + `PRICING_PLANS` | CHANGE, ADD | Domain pricing section, reframed cards, matrix, banner (6) |
| `src/pages/About.tsx` + `TEAM_MEMBERS` | EXPAND, CHANGE | Story, values, real team (7) |
| `src/pages/Contact.tsx` | CHANGE, ADD | Domain fields, real contact details (9) |

---

## 13. Suggested Order of Work

1. Rename to Kasaat (section 1).
2. Strip or soften fabricated claims (section 11).
3. Implement pricing section, modal fields, and calculator (sections 2.4, 6).
4. Add the Methodology page (section 5).
5. Add the new service and "How we test this" blocks (section 4).
6. Expand the FAQ, workflow, and About copy (sections 3, 7, 8).
7. Replace placeholder contact, team, and legal details with real ones (sections 7.3, 9.2, 10).
