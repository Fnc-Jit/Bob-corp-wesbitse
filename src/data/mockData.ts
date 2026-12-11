import {
  ServiceItem,
  WorkflowStep,
  FaqItem,
  PricingPlan,
  TeamMember,
  NavSection,
} from '../types';

export const NAVIGATION_DATA: Record<string, NavSection> = {
  services: {
    title: 'Services',
    items: [
      {
        title: 'Complete Vulnerability Analysis',
        description:
          'Our end-to-end assessment: discovery, scanning, manual validation, exploitation proof, and a prioritised fix plan.',
        href: '#methodology',
        iconName: 'shield',
        badge: 'Core',
      },
      {
        title: 'Web Application Pentesting',
        description:
          "Manual testing of your application's logic, authentication, sessions, and data handling against the OWASP Top 10 and beyond.",
        href: '#services',
        iconName: 'globe',
        badge: 'Popular',
      },
      {
        title: 'API Security Testing',
        description:
          'REST, GraphQL, and gRPC endpoints tested for broken authorization, excessive data exposure, mass assignment, and abuse of business logic.',
        href: '#services',
        iconName: 'code',
      },
      {
        title: 'Cloud & Infrastructure Review',
        description:
          'Configuration and identity review of your AWS, GCP, or Azure environment, including IAM privilege paths, storage exposure, and container security.',
        href: '#services',
        iconName: 'cloud',
      },
      {
        title: 'Network Penetration Testing',
        description:
          'External and internal testing to show how an attacker could move from one foothold to your critical systems.',
        href: '#services',
        iconName: 'server',
      },
      {
        title: 'Continuous Vulnerability Assessment',
        description:
          'Ongoing discovery and monitoring of your public attack surface, with every alert reviewed by a human before it reaches you.',
        href: '#services',
        iconName: 'target',
      },
      {
        title: 'Red Teaming & Adversary Simulation',
        description:
          'Goal-driven exercises that test how well your people, processes, and detection hold up against a realistic attacker.',
        href: '#services',
        iconName: 'terminal',
      },
    ],
    featured: {
      title: 'Automated Discovery, Manual Validation',
      description:
        'See how Kasaat combines automated surface mapping with hands-on manual testing so every finding in your report is real and reproducible.',
      linkText: 'See our 8-phase methodology',
      href: '#methodology',
    },
  },
  solutions: {
    title: 'Solutions',
    items: [
      {
        title: 'Startups & Fast-Moving Teams',
        description:
          'Structured domain-based pentests with transparent pricing for product launches and customer security reviews.',
        href: '#pricing',
        iconName: 'zap',
      },
      {
        title: 'SMEs & High-Growth Scaleups',
        description:
          'Ongoing retainers covering frequent product releases, cloud changes, and vendor security assessments.',
        href: '#pricing',
        iconName: 'layers',
      },
      {
        title: 'Enterprises & FinTech',
        description:
          'Custom-scoped security testing across complex applications, cloud estates, internal networks, and adversary simulations.',
        href: '#pricing',
        iconName: 'shield',
      },
      {
        title: 'Audit & Compliance Evidence',
        description:
          'Reports structured with scope, methodology, findings, and retest results to support your ISO 27001, SOC 2, and PCI DSS evidence needs.',
        href: '#compliance',
        iconName: 'file-text',
      },
    ],
  },
  resources: {
    title: 'Resources',
    items: [
      {
        title: 'Complete Vulnerability Analysis',
        description:
          'Step-by-step walkthrough of our eight phases from scoping and discovery to retest and closure.',
        href: '#methodology',
        iconName: 'terminal',
      },
      {
        title: 'Domain Pricing & Subdomain Guide',
        description:
          'See how ₹40,000 base domain + ₹10,000 per additional subdomain pricing works and what counts as a subdomain.',
        href: '#pricing',
        iconName: 'layers',
      },
      {
        title: 'Vulnerability Severity Matrix',
        description:
          'How we score risk using CVSS v3.1 adjusted for exploitability, data exposure, and real-world business impact.',
        href: '#faq',
        iconName: 'activity',
      },
      {
        title: 'Request a Scoping Call',
        description:
          'Share your base domain and in-scope subdomains to confirm scope, timeline, and pricing before testing begins.',
        href: '#contact',
        iconName: 'file-text',
      },
    ],
  },
  company: {
    title: 'Company',
    items: [
      {
        title: 'About Kasaat',
        description:
          'Our Bengaluru origins, offensive security philosophy, and engineering-first reporting standards.',
        href: '#about',
        iconName: 'users',
      },
      {
        title: 'Our Security Team',
        description:
          'Meet the offensive security practitioners and researchers leading every engagement.',
        href: '#about',
        iconName: 'shield',
      },
      {
        title: 'Data Protection & Safe Testing',
        description:
          'Mutual NDAs, isolated per-client workspaces, least-privilege access, and post-engagement data deletion.',
        href: '#data-privacy',
        iconName: 'lock',
      },
      {
        title: 'Contact Security Team',
        description:
          'Direct communication channels for scoping inquiries, larger scopes, and custom assessments.',
        href: '#contact',
        iconName: 'map-pin',
      },
    ],
  },
};

export const METHODOLOGY_PHASES = [
  {
    number: '01',
    title: 'Scoping & authorization',
    summary:
      'We confirm your base domain and which subdomains are in scope. Everything not listed is out of bounds.',
    description:
      'We confirm your base domain and which subdomains are in scope. Everything not listed is out of bounds. We agree on testing windows, systems to avoid, and who to call if something breaks. Testing begins only after we have signed a mutual NDA and a written authorization.',
  },
  {
    number: '02',
    title: 'Discovery & mapping',
    summary:
      'We build an inventory of everything in scope the way an outsider would see it.',
    description:
      'We build a picture of your attack surface the way an outsider would see it: subdomains and DNS records, open ports and services, technologies and versions, login pages and hidden paths, API endpoints, and third-party components. The result is an inventory of everything in scope, including assets your team may have forgotten.',
  },
  {
    number: '03',
    title: 'Automated agent interventions',
    summary:
      'Autonomous security agents probe mapped surfaces and triage leads before human testing.',
    description:
      'We deploy automated security agents across the mapped attack surface to probe endpoints, inspect headers and TLS posture, and surface exposed assets or misconfigurations at speed. Agent interventions produce high-signal leads rather than raw alert dumps—and every lead still requires human reproduction before entering your report.',
  },
  {
    number: '04',
    title: 'Manual testing & validation',
    summary:
      'A human tester works through each lead and tests logic, access control, and edge cases.',
    description:
      'This is where most of the value is. A human tester works through each lead and then goes beyond the scanner: testing authentication and session handling, access control between roles and between customers, input handling (injection and cross-site scripting), file uploads, business logic such as pricing or workflow abuse, and API behaviour. Each issue is confirmed with a safe proof-of-concept. If we cannot reproduce it, it does not go in the report.',
  },
  {
    number: '05',
    title: 'Exploitation & impact analysis',
    summary:
      'We demonstrate real-world impact safely and check how low-severity issues chain together.',
    description:
      'For confirmed issues we show what an attacker could actually achieve: read another customer\'s data, take over an account, escalate privileges, or reach internal systems. We also check whether low-severity issues can be chained into something serious. We do this carefully and within the agreed rules, and we do not damage data or disrupt service.',
  },
  {
    number: '06',
    title: 'Risk rating & prioritisation',
    summary:
      'Findings are scored with CVSS v3.1 and adjusted for your environment and business context.',
    description:
      'Each finding is scored with CVSS v3.1, then adjusted for your context: how easy it is to exploit, what data is exposed, and whether the asset is public. You get a clear order of work: fix these first, then these, then these.',
  },
  {
    number: '07',
    title: 'Reporting & remediation guidance',
    summary:
      'Executive summary, reproducible technical detail, concrete fixes, and an engineering walkthrough call.',
    description:
      'You receive an executive summary for leadership and auditors, and a technical section with, for every finding, the affected URL or component, step-by-step reproduction, evidence, business impact, and a specific fix (with code or configuration examples where possible). We then walk your engineers through the report on a call.',
  },
  {
    number: '08',
    title: 'Retest & closure',
    summary:
      'After fixes are applied, we re-test every finding and issue an updated closure report.',
    description:
      'After you apply fixes, we re-test every finding and mark each as fixed, partially fixed, or still open, and issue an updated report. This is how you prove to customers and auditors that the issues were resolved.',
  },
];

export const WHAT_YOU_RECEIVE = [
  'Executive summary (plain language)',
  'Technical findings with reproduction steps and evidence',
  'Severity-ranked remediation plan',
  'Scope and coverage statement (what was tested, what was not)',
  'Walkthrough call with your engineers',
  'Retest and updated report',
];

export const WHAT_WE_DONT_DO = [
  'We do not test anything outside the written scope.',
  'We do not run denial-of-service attacks unless explicitly agreed.',
  'We do not keep or share your data after the engagement ends beyond what is agreed in the NDA.',
  'We do not pad reports with unverified scanner output.',
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'complete-vulnerability-analysis',
    title: 'Complete Vulnerability Analysis',
    category: 'Full Assessment',
    iconName: 'shield',
    deliveryTime: 'Typical: 1 - 2 Weeks',
    bestFor: 'Best for: startups, SaaS teams, and businesses preparing for a launch or security review',
    targetAudience:
      'Startups, SaaS companies, and growing businesses preparing for an audit, a launch, or a customer security review.',
    shortDescription:
      'A structured, end-to-end assessment of your domain and its in-scope subdomains. We find what is exposed, test how it can be abused, prove which issues are real, and tell you exactly how to fix them.',
    fullDescription:
      'A structured, end-to-end assessment of your domain and its in-scope subdomains. We find what is exposed, test how it can be abused, prove which issues are real, and tell you exactly how to fix them.',
    howWeTest:
      'Every domain goes through our full eight-phase vulnerability analysis: scoping and authorization, attack surface discovery and mapping, automated agent interventions to surface leads, deep manual testing and validation, safe exploitation and impact analysis, CVSS v3.1 risk rating, reporting with a walkthrough call, and a free retest after fixes.',
    pricingNote:
      'Priced per domain: ₹40,000 for the base domain, ₹10,000 per additional subdomain. More than 5 additional subdomains, contact us.',
    methodology: METHODOLOGY_PHASES.map((p) => `Phase ${p.number} — ${p.title}: ${p.summary}`),
    deliverables: [
      'Executive summary (plain language)',
      'Technical findings with reproduction steps and evidence',
      'Severity-ranked remediation plan',
      'Scope & coverage statement (what was tested, what was not)',
      'Free retest and updated report',
    ],
    scopeChecklist: [
      'Base domain (e.g. yourcompany.com)',
      'List of additional subdomains in scope (₹10,000 per additional subdomain)',
      'Test accounts for each user role',
      'Testing windows and off-limits systems',
    ],
    sampleFindings: [
      {
        severity: 'Critical',
        title: 'Broken Object Level Authorization (BOLA) Across Tenant Workspaces',
        description:
          'Authenticated requests to an export endpoint accepted arbitrary tenant identifiers without verifying workspace membership, exposing another customer account’s records.',
      },
      {
        severity: 'High',
        title: 'Workflow Approval Bypass in Multi-Step Billing Flow',
        description:
          'Skipping an intermediate confirmation step allowed a standard user session to trigger privileged billing state changes directly via the backend endpoint.',
      },
    ],
  },
  {
    id: 'web-app-pentest',
    title: 'Web Application Pentesting',
    category: 'Applications',
    iconName: 'globe',
    deliveryTime: 'Typical: 5 - 10 Business Days',
    bestFor: 'Best for: SaaS products, customer portals, e-commerce',
    targetAudience:
      'SaaS platforms, customer portals, single-page applications, and e-commerce architectures.',
    shortDescription:
      "Manual testing of your application's logic, authentication, sessions, and data handling against the OWASP Top 10 and beyond.",
    fullDescription:
      'Our Web Application Penetration Testing service combines automated surface discovery with hands-on manual exploit testing. We simulate real attackers attempting to compromise tenant data, manipulate pricing or workflow logic, and bypass authentication controls. Every finding in the report is verified manually with reproduction steps.',
    howWeTest:
      "We use your application the way a customer would, then the way an attacker would. We log in as each role (admin, user, auditor) and check whether one can read or change another's data, bypass approval steps, or hijack a session. Automated scanners are used for coverage, but every issue in the report was confirmed by a person.",
    pricingNote:
      'Per domain: ₹40,000 base, ₹10,000 per additional subdomain. More than 5, contact us.',
    methodology: [
      'OWASP Web Security Testing Guide (WSTG v4.2) methodology',
      'Session management and JWT vulnerability inspection',
      'Role-based access control and multi-tenant isolation tests',
      'Server-Side Request Forgery (SSRF) and Deserialization attacks',
      'Client-side injection: DOM XSS, prototype pollution, CORS bypass',
    ],
    deliverables: [
      'Executive Summary for leadership and auditors',
      'Technical Vulnerability Dossier with step-by-step reproduction',
      'Developer remediation instructions with safe code examples',
      'Free retest and updated closure report',
    ],
    scopeChecklist: [
      'Target web domains & subdomains',
      'Authenticated user roles (Admin, User, Auditor)',
      'API endpoints utilized by front-end clients',
      'Single sign-on (SSO) and OAuth integration flows',
    ],
    sampleFindings: [
      {
        severity: 'Critical',
        title: 'Broken Object Level Authorization (BOLA) in User Profile Export',
        description:
          'Tenant identifiers in the /api/v1/export route allowed arbitrary export of other companies sensitive PII data without token validation.',
      },
      {
        severity: 'High',
        title: 'Stored Cross-Site Scripting (XSS) via SVG Avatar Upload',
        description:
          'Lack of XML sanitization during avatar upload allowed execution of malicious script in administrative session contexts.',
      },
      {
        severity: 'Medium',
        title: 'Weak Cryptographic Key Derivation in Session Cookie',
        description:
          'Session cookie generation utilized a static salt allowing offline HMAC cracking within 48 hours.',
      },
    ],
  },
  {
    id: 'api-security',
    title: 'API Security Testing',
    category: 'Endpoints & Microservices',
    iconName: 'code',
    deliveryTime: 'Typical: 3 - 7 Business Days',
    bestFor: 'Best for: mobile backends, partner integrations, microservices',
    targetAudience:
      'FinTech APIs, mobile application backends, GraphQL endpoints, and external developer platforms.',
    shortDescription:
      'REST, GraphQL, and gRPC endpoints tested for broken authorization, excessive data exposure, mass assignment, and abuse of business logic.',
    fullDescription:
      'Modern APIs power crucial mobile apps and integrations, yet frequently leak excessive data or fail to validate object ownership. We inspect your schema, test undocumented parameters, check authorization between roles and objects, and verify rate-limiting thresholds to protect your core data pipelines.',
    howWeTest:
      'We start from your API specification (or build one by observing traffic) and test every endpoint for authentication gaps, broken object-level authorization, excessive data in responses, mass assignment, and missing rate limits. For GraphQL, we also test query depth, batching, and introspection exposure.',
    pricingNote:
      'APIs hosted on your domain or its subdomains are priced per the domain model. Large or multi-service APIs: contact us.',
    methodology: [
      'OWASP API Security Top 10 comprehensive coverage',
      'Mass assignment and parameter pollution testing',
      'Token tampering, expiration, and replay attack verification',
      'GraphQL introspection abuse, batch query attacks, and circular references',
      'Automated schema fuzzing backed by manual parameter manipulation',
    ],
    deliverables: [
      'API Security Posture Report with endpoints mapped to CVSS scores',
      'Postman / cURL exploit reproduction kits for engineering teams',
      'Rate-limiting and WAF configuration recommendations',
      'Retest confirmation report after fixes',
    ],
    scopeChecklist: [
      'OpenAPI (Swagger) specification or Postman collections',
      'Staging / sandbox environment base URLs',
      'Test credentials for distinct permission tiers',
      'Third-party webhook endpoints in scope',
    ],
    sampleFindings: [
      {
        severity: 'Critical',
        title: 'Mass Assignment Leading to Privilege Escalation',
        description:
          'Submitting {"role": "superadmin"} inside PUT /api/v2/users allowed standard users to grant themselves full system tenancy.',
      },
      {
        severity: 'High',
        title: 'GraphQL Nested Query Denial of Service',
        description:
          'Lack of query depth limiting permitted recursively circular queries that consumed 100% database CPU pool.',
      },
    ],
  },
  {
    id: 'cloud-infrastructure',
    title: 'Cloud & Infrastructure Review',
    category: 'Cloud Security',
    iconName: 'cloud',
    deliveryTime: 'Typical: 5 - 12 Business Days',
    bestFor: 'Best for: teams that have recently migrated or scaled on AWS/GCP/Azure',
    targetAudience:
      'AWS, GCP, and Azure cloud estates, Kubernetes clusters, and containerized architectures.',
    shortDescription:
      'Configuration and identity review of your AWS, GCP, or Azure environment, including IAM privilege paths, storage exposure, and container security.',
    fullDescription:
      'Cloud security is primarily an identity and misconfiguration problem. We analyze your control plane, evaluate IAM policies for privilege escalation paths, check storage buckets for unintended public access, and review container orchestrators for breakout risks.',
    howWeTest:
      'With read-only access, we review identity and access policies, storage permissions, network rules, secrets handling, and container configuration, then map how a stolen credential could be chained into broader access.',
    pricingNote: 'Contact us. Cloud scope depends on the size of the environment.',
    methodology: [
      'CIS Benchmarks for AWS, GCP, and Microsoft Azure',
      'Identity & Access Management (IAM) privilege escalation graphing',
      'Kubernetes cluster security: kubelet, RBAC, pod security admission',
      'Cloud metadata service (IMDSv2) SSRF vector exploitation',
      'Secrets sprawl analysis across environment configs and CI/CD pipelines',
    ],
    deliverables: [
      'Cloud Architecture Risk Matrix categorized by cloud provider',
      'Terraform / CloudFormation remediation templates',
      'Least-privilege IAM policy recommendation rulesets',
      'Scope & coverage summary for audit evidence',
    ],
    scopeChecklist: [
      'Read-only Cloud Audit IAM credentials / Cross-account roles',
      'Active VPCs, subnets, and Kubernetes cluster endpoints',
      'Serverless functions (Lambda / Cloud Functions)',
      'Object storage repositories (S3, GCS, Blob)',
    ],
    sampleFindings: [
      {
        severity: 'Critical',
        title: 'Privilege Escalation via iam:PassRole to EC2 Instance',
        description:
          'A developer IAM role had permission to attach a high-privilege Administrator role to newly provisioned EC2 instances.',
      },
      {
        severity: 'High',
        title: 'Publicly Readable S3 Bucket with Customer Invoices',
        description:
          'Misconfigured bucket ACL allowed unauthenticated GET requests to /invoices/* containing customer banking records.',
      },
    ],
  },
  {
    id: 'network-pentest',
    title: 'Network Penetration Testing',
    category: 'Networks',
    iconName: 'server',
    deliveryTime: 'Typical: 5 - 10 Business Days',
    bestFor: 'Best for: companies with offices, VPNs, or on-premise servers',
    targetAudience:
      'Corporate networks, data centers, branch offices, and hybrid cloud-on-prem architectures.',
    shortDescription:
      'External and internal testing to show how an attacker could move from one foothold to your critical systems.',
    fullDescription:
      'We assess external perimeters for exposed remote access gateways, unpatched network appliances, and weak SSL/TLS services. Internally, we evaluate Active Directory configurations, Kerberos attack paths, lateral movement opportunities, and network segmentation controls.',
    howWeTest:
      'From the outside we identify exposed services and test them for weak configuration and known flaws. For internal testing, we start from the position of a compromised workstation or visitor and see how far an attacker can get.',
    pricingNote: 'Contact us.',
    methodology: [
      'NIST SP 800-115 Technical Guide to Information Security Testing',
      'Active Directory reconnaissance (BloodHound, Kerberoasting, AS-REP roasting)',
      'Subnet scanning and unauthenticated service identification',
      'VPN, SSH, and RDP brute-force resilience analysis',
      'VLAN and network segmentation validation tests',
    ],
    deliverables: [
      'Network Perimeter Attack Surface Analysis',
      'Internal Active Directory Vulnerability Graph',
      'Firewall rule and segmentation hardening guidance',
      'Executive Summary with prioritized remediations',
    ],
    scopeChecklist: [
      'CIDR IP ranges for external perimeter',
      'Internal IP subnets or jump-box appliance access',
      'Exempt critical IP addresses (scanners, PBX, medical systems)',
      'Authorized testing windows (off-peak hours if required)',
    ],
    sampleFindings: [
      {
        severity: 'High',
        title: 'Active Directory Kerberoasting via Service Principal Name',
        description:
          'A service account with SPN set was cracked offline due to a weak 8-character password, granting Domain Admin credentials.',
      },
      {
        severity: 'Medium',
        title: 'Exposed Management Interface (iLO / IPMI) on External IP',
        description:
          'A baseboard management controller was accessible publicly with default manufacturer credentials.',
      },
    ],
  },
  {
    id: 'vulnerability-assessment',
    title: 'Continuous Vulnerability Assessment',
    category: 'Continuous Assurance',
    iconName: 'target',
    deliveryTime: 'Typical: Monthly / Quarterly Cadence',
    bestFor: 'Best for: fast-shipping teams whose attack surface changes every sprint',
    targetAudience:
      'Engineering teams with continuous deployments, agile sprints, and fast-changing infrastructure.',
    shortDescription:
      'Ongoing discovery and monitoring of your public attack surface, with every alert reviewed by a human before it reaches you.',
    fullDescription:
      'Static annual pentests leave gaps when your code deploys multiple times a week. Our continuous vulnerability assessment couples attack surface monitoring with human security analyst validation. We discover new subdomains, track newly disclosed CVEs, and alert your team only after verifying what is real.',
    howWeTest:
      'We monitor your public domains, subdomains, and exposed services over time, flag new or changed assets, and have an analyst review every alert before it reaches you.',
    pricingNote: 'Contact us.',
    methodology: [
      'Continuous subdomain enumeration and DNS monitoring',
      'CVE signature tracking against your published technology stack',
      'Human analyst triage before every notification',
      'Differential delta reporting between releases',
    ],
    deliverables: [
      'Verified vulnerability notifications via Slack / Jira',
      'Monthly threat trend and remediation summary',
      'Ongoing scope and coverage logs for audit evidence',
    ],
    scopeChecklist: [
      'Corporate apex domains',
      'Public IP allocations and ASN numbers',
      'Public repositories or organizations for secret exposure checks',
    ],
    sampleFindings: [
      {
        severity: 'High',
        title: 'Staging Server Left Exposed Post-Sprint Release',
        description:
          'A staging environment containing database backups was discovered after deployment without basic authentication.',
      },
    ],
  },
  {
    id: 'red-team',
    title: 'Red Team & Adversary Simulation',
    category: 'Threat Simulation',
    iconName: 'terminal',
    deliveryTime: 'Typical: 3 - 6 Weeks',
    bestFor: 'Best for: mature teams that want to test detection and response',
    targetAudience:
      'Enterprises, banks, and mature security teams looking to benchmark detection and response times.',
    shortDescription:
      'Goal-driven exercises that test how well your people, processes, and detection hold up against a realistic attacker.',
    fullDescription:
      'A red team engagement tests your defensive team in realistic scenarios. We agree on target objectives (such as reaching a specific system or dataset), test social engineering and technical controls, and measure how effectively your team detects and responds.',
    howWeTest:
      'We agree on a target (for example, access to a specific system or dataset) and attempt to reach it by any approved means, including phishing and lateral movement, while your defenders respond as normal. The goal is to measure detection and response, not just find bugs.',
    pricingNote: 'Contact us.',
    methodology: [
      'MITRE ATT&CK framework mapping for all adversary actions',
      'Approved Command & Control (C2) simulation',
      'Phishing and credential resilience exercises',
      'Detection and response (EDR / SIEM) evaluation',
      'Lateral movement and privilege escalation simulation',
    ],
    deliverables: [
      'Adversary Attack Narrative detailing step-by-step actions',
      'Detection & response review mapped to MITRE ATT&CK',
      'Debrief workshop with engineering and security leaders',
    ],
    scopeChecklist: [
      'Designated target objectives',
      'White-card contact list for emergency verification',
      'Out-of-bounds infrastructure (production payment gateways, life-safety)',
    ],
    sampleFindings: [
      {
        severity: 'Critical',
        title: 'Unmonitored Lateral Movement from Compromised Endpoint',
        description:
          'Simulated operator activity progressed from a workstation to internal services without triggering defensive alerts.',
      },
    ],
  },
];

export const STATS_DATA = [
  {
    value: '100%',
    label: 'Findings manually verified',
    helper: 'No scanner output goes into a report unchecked',
  },
  {
    value: '6',
    label: 'Testing disciplines',
    helper: 'Web, API, cloud, network, continuous, red team',
  },
  {
    value: 'Free',
    label: 'Retest after fixes',
    helper: 'Confirm your fixes at no extra cost',
  },
  {
    value: '1-on-1',
    label: 'Engineer walkthroughs',
    helper: 'Direct access to testers with stack-specific fixes',
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    id: 'step-scope',
    number: '01',
    title: 'Scoping & Rules of Engagement',
    duration: 'Typical: Day 1 - 2',
    summary:
      'We confirm your base domain, in-scope subdomains, testing windows, and written authorization.',
    details:
      'We align with your engineering team on exact targets, off-limits systems, testing windows, and escalation contacts before a single test packet is sent.',
    actionItems: [
      'We confirm your base domain and the subdomains in scope.',
      'We agree on testing windows, off-limits systems, and an emergency contact.',
      'We sign a mutual NDA and a written authorization to test.',
      'You provide test accounts for each user role.',
      'We open a shared channel (Slack or Teams) for questions and urgent findings.',
    ],
    deliverableBadge: 'Signed Scope & Rules of Engagement',
  },
  {
    id: 'step-recon',
    number: '02',
    title: 'Discovery, Analysis & Manual Testing',
    duration: 'Typical: Day 3 - 7',
    summary:
      'Automated surface mapping and agent interventions, followed by human validation and business-logic testing.',
    details:
      'We map your public attack surface, run automated agent interventions for high-signal leads, and then spend the bulk of our time on hands-on manual testing of authentication, access controls, and business workflows.',
    actionItems: [
      'We map what is actually exposed: pages, endpoints, parameters, technologies, and third-party services.',
      'Automated security agents probe for known weaknesses, exposed paths, and misconfigurations.',
      'A human tester validates each result, discards false alarms, and attempts safe proof-of-exploitation.',
      'We test the logic scanners cannot: access control, multi-tenant separation, business-flow abuse.',
      'Critical issues are reported to you immediately, not saved for the final report.',
    ],
    deliverableBadge: 'Live findings channel',
  },
  {
    id: 'step-report',
    number: '03',
    title: 'Reporting',
    duration: 'Typical: Day 8 - 9',
    summary:
      'Executive summary, reproducible technical detail, prioritised fixes, and a walkthrough call.',
    details:
      'Every confirmed issue is documented with exact reproduction steps, evidence, business impact, and concrete remediation guidance tailored to your stack.',
    actionItems: [
      'Executive summary for leadership and auditors.',
      'Technical detail for every finding: where it is, how to reproduce it, why it matters.',
      'Prioritised remediation guidance with code-level examples where possible.',
      'A walkthrough call with your engineers.',
    ],
    deliverableBadge: 'Full report (PDF)',
  },
  {
    id: 'step-retest',
    number: '04',
    title: 'Retest & Closure',
    duration: 'Within the retest window',
    summary:
      'You apply fixes; we re-test every finding and issue an updated report reflecting current status.',
    details:
      'Once your team patches the reported issues, our testers verify each fix directly and provide an updated report showing resolved findings for your records and auditors.',
    actionItems: [
      'You fix; we re-test each finding.',
      'Every finding is marked fixed, partially fixed, or still open.',
      'You receive an updated report reflecting the current state.',
    ],
    deliverableBadge: 'Updated report & closure letter',
  },
];

export const STANDARDS_ITEMS = [
  {
    name: 'OWASP ASVS / Top 10',
    tag: 'Web & API standard',
    desc: 'Application and API testing aligned with the OWASP Top 10, API Top 10, and Application Security Verification Standard.',
  },
  {
    name: 'NIST SP 800-115',
    tag: 'Technical testing guide',
    desc: 'Structured planning, discovery, vulnerability validation, and reporting following NIST SP 800-115.',
  },
  {
    name: 'MITRE ATT&CK',
    tag: 'Adversary behaviour framework',
    desc: 'Threat modeling and adversary simulation techniques mapped to real-world attacker tactics and procedures.',
  },
  {
    name: 'CIS Benchmarks',
    tag: 'Cloud and system hardening',
    desc: 'Configuration and identity posture reviews benchmarked against CIS hardening standards for AWS, GCP, and Azure.',
  },
  {
    name: 'CVSS v3.1',
    tag: 'Severity scoring',
    desc: 'Consistent severity scoring adjusted for real-world exploitability, data exposure, and business context.',
  },
];

export const EXPECTATIONS_DATA = [
  {
    id: 'clear-reports',
    tag: 'Reporting',
    title: 'Clear reports',
    summary: 'Every finding includes steps to reproduce it',
    description:
      'No unverified scanner dumps. Each confirmed issue includes the affected URL or component, step-by-step reproduction, evidence, business impact, and a severity rating.',
  },
  {
    id: 'direct-access',
    tag: 'Communication',
    title: 'Direct access',
    summary: 'You talk to the tester who found the issue',
    description:
      'We open a direct Slack or Teams channel during testing and walk your engineers through the final report on a call so nothing gets lost in translation.',
  },
  {
    id: 'fixes-not-just-findings',
    tag: 'Remediation',
    title: 'Fixes, not just findings',
    summary: 'Remediation guidance for your stack',
    description:
      'Every finding comes with prioritised, practical fix guidance — including code or configuration examples where possible — followed by a free retest once patched.',
  },
];

export const FAQ_DATA: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How do you determine the scope and pricing for a pentest?',
    answer:
      'Pricing is based on domains. The base domain is ₹40,000 and each additional subdomain is ₹10,000. For more than 5 additional subdomains, or for cloud, network, and red team work, we scope and quote individually after a short call.',
    category: 'Scoping & Pricing',
  },
  {
    id: 'faq-2',
    question: 'What is your typical turnaround?',
    answer:
      'Most single-domain engagements take about one to two weeks from kickoff to report, depending on size and how quickly we receive access. We confirm a timeline when we agree scope.',
    category: 'Turnaround',
  },
  {
    id: 'faq-3',
    question: 'What is included in the final report?',
    answer:
      'An executive summary, technical findings with reproduction steps and evidence, risk ratings, and a prioritised remediation plan with specific fixes. We also run a walkthrough call with your engineers.',
    category: 'Deliverables',
  },
  {
    id: 'faq-4',
    question: 'Do you charge extra for retesting?',
    answer:
      'No. A retest after you apply fixes is included. We re-test each finding and issue an updated report.',
    category: 'Retesting',
  },
  {
    id: 'faq-5',
    question: 'How do you protect our confidential data?',
    answer:
      'We sign an NDA before testing, restrict access to the testers on your engagement, keep each client’s data in a separate workspace, encrypt data in transit and at rest, and delete or return it at the end of the engagement as agreed.',
    category: 'Security & Privacy',
  },
  {
    id: 'faq-6',
    question: 'Will auditors accept your reports?',
    answer:
      'Our reports document scope, method, findings, and retest results, which is the evidence auditors typically ask for. Acceptance is always the auditor’s decision, so if you have a specific auditor, share their requirements with us at scoping.',
    category: 'Compliance',
  },
  {
    id: 'faq-7',
    question: 'What is included in a complete vulnerability analysis?',
    answer:
      'Eight phases: scoping, discovery, automated agent interventions, manual testing, exploitation and impact analysis, risk rating, reporting, and retest. See our methodology page for details.',
    category: 'Methodology',
  },
  {
    id: 'faq-8',
    question: 'What counts as a subdomain?',
    answer:
      'Any separate hostname under your base domain, for example app., api., or admin.. Different pages or paths on one hostname are not separate subdomains.',
    category: 'Scoping & Pricing',
  },
  {
    id: 'faq-9',
    question: 'What if I have more than 5 subdomains?',
    answer:
      'Contact us. Larger scopes are quoted individually so we can plan the work properly.',
    category: 'Scoping & Pricing',
  },
  {
    id: 'faq-10',
    question: 'Is the price per domain or per application?',
    answer:
      'Per domain, with an additional charge for each extra subdomain in scope.',
    category: 'Scoping & Pricing',
  },
  {
    id: 'faq-11',
    question: 'How is a vulnerability analysis different from a vulnerability scan?',
    answer:
      'A scan is automated and reports what a tool detected, including false alarms. An analysis adds manual testing, proof that each issue is real, impact assessment, prioritisation, and fix guidance.',
    category: 'Methodology',
  },
  {
    id: 'faq-12',
    question: 'Will testing disrupt my live site?',
    answer:
      'We agree testing windows and off-limits systems up front, avoid destructive tests, and keep a direct channel open so we can pause immediately if something looks wrong. For sensitive production systems, we can test a staging copy.',
    category: 'Operations',
  },
  {
    id: 'faq-13',
    question: 'What do you need from us to start?',
    answer:
      'Your base domain, the list of subdomains in scope, test accounts for each user role, and a named contact for the engagement.',
    category: 'Operations',
  },
  {
    id: 'faq-14',
    question: 'Can you test cloud, network, or run a red team exercise?',
    answer:
      'Yes. These are scoped and priced individually. Contact us.',
    category: 'Services',
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'per-domain',
    name: 'Per-Domain Pentest',
    badge: 'Transparent Pricing',
    tagline:
      'Ideal for single-domain audits, product launches, and customer security reviews with clear upfront scope.',
    pricingLabel: 'From ₹40,000',
    pricingSubtext: '₹10,000 per additional subdomain (more than 5: contact us)',
    idealFor:
      'Startups and product teams needing a complete vulnerability analysis of their domain and subdomains.',
    popular: true,
    features: [
      { name: 'Complete Vulnerability Analysis', included: 'All 8 phases included' },
      { name: 'Testing Approach', included: 'Manual exploitation and validation' },
      { name: 'Reports', included: 'Executive + technical report (PDF)' },
      { name: 'Engineering Walkthrough', included: 'Walkthrough call with your engineers' },
      { name: 'Remediation Retest', included: 'Free retest after fixes' },
      { name: 'Critical Findings', included: 'Same-day notification of critical findings' },
      { name: 'Communication', included: 'Dedicated channel (Slack / Teams)' },
    ],
    ctaText: 'Book a Pentest',
  },
  {
    id: 'retainer',
    name: 'Security Retainer',
    tagline:
      'For teams that ship often. Regular testing through the year, so new features are checked before attackers find the gaps.',
    pricingLabel: 'Custom',
    pricingSubtext: 'Tailored cadence based on release velocity and scope',
    idealFor:
      'Growing scaleups and SMEs shipping frequent updates and requiring ongoing assurance.',
    popular: false,
    features: [
      { name: 'Scope Coverage', included: 'Multiple scopes through the year' },
      { name: 'Testing Approach', included: 'Manual testing + continuous surface review' },
      { name: 'Critical Findings', included: 'Immediate escalation on Slack / Teams' },
      { name: 'Remediation Retest', included: 'Included across retainer engagements' },
      { name: 'Reports', included: 'Executive + technical reports per cycle' },
      { name: 'Dedicated Channel', included: true },
      { name: 'Continuous Attack Surface Monitoring', included: true },
    ],
    ctaText: 'Talk to us about a retainer',
  },
  {
    id: 'enterprise',
    name: 'Enterprise Custom',
    tagline:
      'For larger or more complex environments: many applications, cloud and network scope, red team exercises, and bespoke reporting.',
    pricingLabel: 'Custom',
    pricingSubtext: 'Scoped individually after technical discovery',
    idealFor:
      'Larger organizations with multi-app, cloud, internal network, or red team requirements.',
    popular: false,
    features: [
      { name: 'Scope Coverage', included: 'Many applications, cloud, network & >5 subdomains' },
      { name: 'Testing Approach', included: 'Full Red Team, Adversary Simulation & Infra' },
      { name: 'Reports', included: 'Bespoke executive & technical reporting' },
      { name: 'Engineering Debrief', included: 'Walkthrough & purple-team sessions' },
      { name: 'Remediation Retest', included: 'Included per agreed scope' },
      { name: 'Dedicated Channel', included: true },
      { name: 'Custom Rules of Engagement', included: true },
    ],
    ctaText: 'Contact Enterprise Sales',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Application Security',
    role: 'Web & API Penetration Testing',
    bio: 'Leads hands-on manual testing of web applications, REST/GraphQL APIs, authentication, and multi-tenant authorization logic.',
    specialization: 'OWASP ASVS, Business Logic Abuse, BOLA / IDOR, Session Security',
    credential: 'Bengaluru Practice',
  },
  {
    name: 'Cloud & Infrastructure Security',
    role: 'Cloud & Kubernetes Reviews',
    bio: 'Assesses AWS, GCP, and Azure environments for IAM privilege escalation paths, storage exposure, and container misconfigurations.',
    specialization: 'IAM Attack Paths, Kubernetes Hardening, CIS Benchmarks, IaC',
    credential: 'Bengaluru Practice',
  },
  {
    name: 'Network & Red Team Operations',
    role: 'Internal Networks & Adversary Simulation',
    bio: 'Simulates realistic attacker movement across external perimeters, Active Directory, and internal networks to test detection and response.',
    specialization: 'MITRE ATT&CK, Active Directory, Lateral Movement, Segmentation',
    credential: 'Bengaluru Practice',
  },
  {
    name: 'Attack Surface & Triage',
    role: 'Discovery & Vulnerability Verification',
    bio: 'Runs continuous surface discovery and manually validates automated leads so engineering teams never waste time on false alarms.',
    specialization: 'Surface Mapping, Human Triage, Reproduction PoCs, CVSS v3.1',
    credential: 'Bengaluru Practice',
  },
];
