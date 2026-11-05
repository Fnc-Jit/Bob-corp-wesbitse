import {
  ServiceItem,
  WorkflowStep,
  TestimonialItem,
  FaqItem,
  PricingPlan,
  TeamMember,
  NavSection
} from '../types';

export const NAVIGATION_DATA: Record<string, NavSection> = {
  services: {
    title: 'Services',
    items: [
      {
        title: 'Web Application Pentesting',
        description: 'Comprehensive black/grey box audits targeting OWASP Top 10, IDOR, and logic flaws.',
        href: '#services',
        iconName: 'globe',
        badge: 'Popular',
      },
      {
        title: 'API Security Testing',
        description: 'Rigorous inspection of REST, GraphQL, and gRPC endpoints for broken authorization and data leaks.',
        href: '#services',
        iconName: 'code',
      },
      {
        title: 'Cloud & Infrastructure Review',
        description: 'Configuration audits, IAM privilege escalations, and container escape assessments across AWS/GCP.',
        href: '#services',
        iconName: 'cloud',
      },
      {
        title: 'Network Penetration Testing',
        description: 'Perimeter and internal Active Directory attack simulations to identify lateral movement pathways.',
        href: '#services',
        iconName: 'server',
      },
      {
        title: 'Continuous Vulnerability Assessment',
        description: 'AI-assisted threat surface discovery combined with human-verified risk scoring.',
        href: '#services',
        iconName: 'target',
        badge: 'New',
      },
      {
        title: 'Red Teaming & Adversary Simulation',
        description: 'Goal-driven red team exercises testing SOC detection, employee phishing resistance, and response.',
        href: '#services',
        iconName: 'terminal',
      },
    ],
    featured: {
      title: 'Automated Recon, Human Triage',
      description: 'See how Bob Corp combines AI scanning speeds with OSCP-certified manual validation to eliminate false positives.',
      linkText: 'Explore our testing methodology',
      href: '#workflow',
    },
  },
  solutions: {
    title: 'Solutions',
    items: [
      {
        title: 'Startups & Fast-Moving Teams',
        description: 'Rapid turnaround pentests packaged for seed and Series A compliance deadlines.',
        href: '#pricing',
        iconName: 'zap',
      },
      {
        title: 'SMEs & High-Growth Scaleups',
        description: 'Quarterly retainers covering cloud migrations, product releases, and partner vendor reviews.',
        href: '#pricing',
        iconName: 'layers',
      },
      {
        title: 'Enterprises & FinTech',
        description: 'Rigorous security reviews engineered to meet stringent RBI, SEBI, and SOC 2 requirements.',
        href: '#pricing',
        iconName: 'shield',
      },
      {
        title: 'Compliance & Audit Readiness',
        description: 'Certified pentest reports designed specifically for ISO 27001, SOC 2, and PCI-DSS 4.0 audits.',
        href: '#compliance',
        iconName: 'file-text',
      },
    ],
  },
  resources: {
    title: 'Resources',
    items: [
      {
        title: 'Sample Pentest Report',
        description: 'Download an anonymized executive and technical findings report with remediation guides.',
        href: '#contact',
        iconName: 'file-text',
      },
      {
        title: 'Vulnerability Severity Matrix',
        description: 'How we calculate risk utilizing CVSS v3.1 adjusted for real-world exploitability.',
        href: '#faq',
        iconName: 'activity',
      },
      {
        title: 'API Pentesting Checklist',
        description: 'The top 25 checks our security researchers run on production microservices.',
        href: '#services',
        iconName: 'code',
      },
      {
        title: 'Security Advisory Blog',
        description: 'Deep dives from our Bengaluru red team into zero-days and emerging breach vectors.',
        href: '#about',
        iconName: 'terminal',
      },
    ],
  },
  company: {
    title: 'Company',
    items: [
      {
        title: 'About Bob Corp',
        description: 'Our Bengaluru origins, offensive security philosophy, and ethical testing standards.',
        href: '#about',
        iconName: 'users',
      },
      {
        title: 'Security Researchers & Team',
        description: 'Meet our CREST, OSCP, and CISSP-accredited penetration testers.',
        href: '#about',
        iconName: 'shield',
      },
      {
        title: 'Responsible Disclosure Policy',
        description: 'Our ethical commitments, safe harbor guidelines, and confidentiality pledge.',
        href: '#data-privacy',
        iconName: 'lock',
      },
      {
        title: 'Contact Security Team',
        description: 'Direct communication channels for scoping calls and emergency security reviews.',
        href: '#contact',
        iconName: 'map-pin',
      },
    ],
  },
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'web-app-pentest',
    title: 'Web Application Pentesting',
    category: 'Applications',
    iconName: 'globe',
    deliveryTime: '5 - 10 Business Days',
    targetAudience: 'SaaS platforms, customer portals, single-page applications, and e-commerce architectures.',
    shortDescription: 'Deep manual exploitation of web applications beyond automated scans. We locate authentication flaws, complex IDORs, and business logic bugs.',
    fullDescription: 'Our Web Application Penetration Testing service combines AI-assisted surface discovery with rigorous manual exploit chaining. We simulate real-world attackers attempting to compromise tenant data, manipulate pricing or financial logic, and bypass Multi-Factor Authentication. Every finding is triaged manually to deliver zero false positives.',
    methodology: [
      'OWASP Web Security Testing Guide (WSTG v4.2) methodology',
      'Session management and JWT vulnerability inspection',
      'Role-based access control and multi-tenant isolation tests',
      'Server-Side Request Forgery (SSRF) and Deserialization attacks',
      'Client-side injection: DOM XSS, prototype pollution, CORS bypass'
    ],
    deliverables: [
      'Executive Summary for board members, auditors, and customers',
      'Technical Vulnerability Dossier with step-by-step reproduction scripts',
      'Developer remediation instructions with safe code examples',
      'Free 30-day verification retest and signed Certificate of Testing'
    ],
    scopeChecklist: [
      'Target web domains & subdomains',
      'Authenticated user roles (Admin, User, Auditor)',
      'API endpoints utilized by front-end clients',
      'Single sign-on (SSO) and OAuth integration flows'
    ],
    sampleFindings: [
      {
        severity: 'Critical',
        title: 'Broken Object Level Authorization (BOLA) in User Profile Export',
        description: 'Tenant identifiers in the /api/v1/export route allowed arbitrary export of other companies sensitive PII data without token validation.'
      },
      {
        severity: 'High',
        title: 'Stored Cross-Site Scripting (XSS) via SVG Avatar Upload',
        description: 'Lack of XML sanitization during avatar upload allowed execution of malicious script in administrative session contexts.'
      },
      {
        severity: 'Medium',
        title: 'Weak Cryptographic Key Derivation in Session Cookie',
        description: 'Session cookie generation utilized a static salt allowing offline HMAC cracking within 48 hours.'
      }
    ]
  },
  {
    id: 'api-security',
    title: 'API Security Testing',
    category: 'Endpoints & Microservices',
    iconName: 'code',
    deliveryTime: '3 - 7 Business Days',
    targetAudience: 'FinTech APIs, mobile application backends, GraphQL endpoints, and external developer platforms.',
    shortDescription: 'Systematic testing of REST, GraphQL, and gRPC endpoints against the OWASP API Top 10, data scraping vectors, and authorization exploits.',
    fullDescription: 'Modern APIs power crucial mobile apps and integrations, yet frequently leak excessive data or fail to validate object ownership. We reverse-engineer your schema, execute fuzzing on undocumented parameters, and test rate-limiting thresholds to protect your core data pipelines.',
    methodology: [
      'OWASP API Security Top 10 comprehensive coverage',
      'Mass assignment and parameter pollution testing',
      'Token tampering, expiration, and replay attack verification',
      'GraphQL introspection abuse, batch query attacks, and circular references',
      'Automated schema fuzzing backed by manual parameter manipulation'
    ],
    deliverables: [
      'API Security Posture Report with endpoints mapped to CVSS scores',
      'Postman / cURL exploit reproduction kits for engineering teams',
      'Rate-limiting and WAF configuration recommendations',
      'Retest confirmation report for API compliance verification'
    ],
    scopeChecklist: [
      'OpenAPI (Swagger) specification or Postman collections',
      'Staging / sandbox environment base URLs',
      'Test credentials for distinct permission tiers',
      'Third-party webhook endpoints in scope'
    ],
    sampleFindings: [
      {
        severity: 'Critical',
        title: 'Mass Assignment Leading to Privilege Escalation',
        description: 'Submitting {"role": "superadmin"} inside PUT /api/v2/users allowed standard users to grant themselves full system tenancy.'
      },
      {
        severity: 'High',
        title: 'GraphQL Nested Query Denial of Service',
        description: 'Lack of query depth limiting permitted recursively circular queries that consumed 100% database CPU pool.'
      }
    ]
  },
  {
    id: 'cloud-infrastructure',
    title: 'Cloud & Infrastructure Review',
    category: 'Cloud Security',
    iconName: 'cloud',
    deliveryTime: '5 - 12 Business Days',
    targetAudience: 'AWS, GCP, and Azure cloud estates, Kubernetes clusters, and containerized architectures.',
    shortDescription: 'In-depth posture assessment of cloud architecture, IAM roles, Kubernetes RBAC, and storage configurations to prevent data exposure.',
    fullDescription: 'Cloud security is primarily an identity and misconfiguration problem. We analyze your control plane, evaluate IAM policies for toxic combinations that allow privilege escalation, check storage buckets for unintended public access, and review container orchestrators for breakout vulnerabilities.',
    methodology: [
      'CIS Benchmarks for AWS, GCP, and Microsoft Azure',
      'Identity & Access Management (IAM) privilege escalation graphing',
      'Kubernetes cluster security: kubelet, RBAC, pod security admission',
      'Cloud metadata service (IMDSv2) SSRF vector exploitation',
      'Secrets sprawl analysis across environment configs and CI/CD pipelines'
    ],
    deliverables: [
      'Cloud Architecture Risk Matrix categorized by cloud provider',
      'Terraform / CloudFormation remediation templates',
      'Least-privilege IAM policy recommendation rulesets',
      'Attestation letter for cloud audit compliance'
    ],
    scopeChecklist: [
      'Read-only Cloud Audit IAM credentials / Cross-account roles',
      'Active VPCs, subnets, and Kubernetes cluster endpoints',
      'Serverless functions (Lambda / Cloud Functions)',
      'Object storage repositories (S3, GCS, Blob)'
    ],
    sampleFindings: [
      {
        severity: 'Critical',
        title: 'Privilege Escalation via iam:PassRole to EC2 Instance',
        description: 'A developer IAM role had permission to attach a high-privilege Administrator role to newly provisioned EC2 instances.'
      },
      {
        severity: 'High',
        title: 'Publicly Readable S3 Bucket with Customer Invoices',
        description: 'Misconfigured bucket ACL allowed unauthenticated GET requests to /invoices/* containing customer banking records.'
      }
    ]
  },
  {
    id: 'network-pentest',
    title: 'Network Penetration Testing',
    category: 'Networks',
    iconName: 'server',
    deliveryTime: '5 - 10 Business Days',
    targetAudience: 'Corporate networks, data centers, branch offices, and hybrid cloud-on-prem architectures.',
    shortDescription: 'Perimeter exposure testing and internal network attacks simulating a rogue insider or compromised workstation to map lateral movement.',
    fullDescription: 'We assess external perimeters for exposed remote access gateways, unpatched network appliances, and weak SSL/TLS services. Internally, we evaluate Active Directory configurations, Kerberos attack paths, pass-the-hash opportunities, and network segmentation controls.',
    methodology: [
      'NIST SP 800-115 Technical Guide to Information Security Testing',
      'Active Directory reconnaissance (BloodHound, Kerberoasting, AS-REP roasting)',
      'Subnet scanning and unauthenticated service identification',
      'VPN, SSH, and RDP brute-force resilience analysis',
      'VLAN and network segmentation validation tests'
    ],
    deliverables: [
      'Network Perimeter Attack Surface Analysis',
      'Internal Active Directory Vulnerability Graph',
      'Firewall rule and segmentation hardening guidance',
      'Executive Summary with prioritized remediations'
    ],
    scopeChecklist: [
      'CIDR IP ranges for external perimeter',
      'Internal IP subnets or jump-box appliance access',
      'Exempt critical IP addresses (scanners, PBX, medical systems)',
      'Authorized testing windows (off-peak hours if required)'
    ],
    sampleFindings: [
      {
        severity: 'High',
        title: 'Active Directory Kerberoasting via Service Principal Name',
        description: 'A service account with SPN set was cracked offline due to a weak 8-character password, granting Domain Admin credentials.'
      },
      {
        severity: 'Medium',
        title: 'Exposed Management Interface (iLO / IPMI) on External IP',
        description: 'A baseboard management controller was accessible publicly with default manufacturer credentials.'
      }
    ]
  },
  {
    id: 'vulnerability-assessment',
    title: 'Continuous Vulnerability Assessment',
    category: 'Continuous Assurance',
    iconName: 'target',
    deliveryTime: 'Monthly / Quarterly Cadence',
    targetAudience: 'Engineering teams with continuous deployments, agile sprints, and fast-changing infrastructure.',
    shortDescription: 'Continuous attack surface scanning augmented by human triage to eliminate false positives and catch regressions early.',
    fullDescription: 'Static annual pentests leave gaps when your code deploys multiple times a week. Our continuous vulnerability assessment couples intelligent attack surface scanning with human security analyst validation. We discover new subdomains, detect newly disclosed CVEs within 24 hours, and alert your team with verified tickets.',
    methodology: [
      'Automated continuous subdomain enumeration and DNS monitoring',
      'Zero-day signature tracking against your published technology stack',
      'Human analyst triage before every single notification',
      'Differential delta reporting between code deployments'
    ],
    deliverables: [
      'Live vulnerability dashboard and Jira / Slack instant alerts',
      'Monthly threat trend and remediation velocity report',
      'Continuous compliance audit logs for auditor evidence requests'
    ],
    scopeChecklist: [
      'Corporate apex domains',
      'Public IP allocations and ASN numbers',
      'GitHub / GitLab organizations for secret leakage tracking'
    ],
    sampleFindings: [
      {
        severity: 'High',
        title: 'Staging Server Left Exposed Post-Sprint Release',
        description: 'A staging environment containing database backups was mapped 4 hours after deployment without basic HTTP authentication.'
      }
    ]
  },
  {
    id: 'red-team',
    title: 'Red Team & Adversary Simulation',
    category: 'Threat Simulation',
    iconName: 'terminal',
    deliveryTime: '3 - 6 Weeks',
    targetAudience: 'Enterprises, banks, and mature security teams looking to benchmark SOC detection and response times.',
    shortDescription: 'Realistic multi-stage attack simulations challenging your people, processes, and technology against targeted intrusion techniques.',
    fullDescription: 'A comprehensive red team engagement tests your defensive team (Blue Team) in real-world scenarios. We build custom payloads, bypass EDR solutions, test spear-phishing resilience, and attempt to access pre-agreed "crown jewels" (e.g., customer databases, source code, production keys).',
    methodology: [
      'MITRE ATT&CK framework mapping for all adversary actions',
      'Custom C2 (Command & Control) infrastructure deployment',
      'Phishing and credential harvesting campaigns',
      'Endpoint Detection and Response (EDR) evasion testing',
      'Lateral movement, privilege escalation, and exfiltration simulation'
    ],
    deliverables: [
      'Adversary Attack Narrative detailing minute-by-minute actions',
      'Blue Team detection scoreboard with MITRE ATT&CK matrix overlay',
      'Purple Team debrief workshop with engineering and SOC leaders'
    ],
    scopeChecklist: [
      'Designated Crown Jewel target flags',
      'White-card contact list for emergency verification',
      'Out-of-bounds infrastructure (production payment gateways, life-safety)'
    ],
    sampleFindings: [
      {
        severity: 'Critical',
        title: 'EDR Bypass via Custom In-Memory Reflective DLL Injection',
        description: 'Our operator executed untrusted code on a corporate laptop undetected by enterprise EDR, leading to lateral move to Domain Controller.'
      }
    ]
  }
];

export const STATS_DATA = [
  {
    value: '14,800+',
    label: 'Vulnerabilities Identified',
    helper: 'Placeholder metric: 0 false positives delivered to engineering teams',
  },
  {
    value: '450+',
    label: 'Cloud & Web Assets Audited',
    helper: 'Placeholder metric: Across AWS, GCP, Azure, and on-premises datacenters',
  },
  {
    value: '< 72 hrs',
    label: 'Median Delivery to Report',
    helper: 'Placeholder metric: Rapid turnaround for urgent compliance & release windows',
  },
  {
    value: '99.8%',
    label: 'Client Retest Pass Rate',
    helper: 'Placeholder metric: Supported with actionable code-level fixes and retesting',
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    id: 'step-scope',
    number: '01',
    title: 'Scoping & Rules of Engagement',
    duration: 'Day 1 - 2',
    summary: 'Clear boundaries, authorized IP ranges, non-disclosure terms, and explicit testing agreements.',
    details: 'We meet with your engineering leaders to pinpoint core risk surfaces, schedule testing hours to avoid production downtime, whitelist our Bengaluru testing IPs, and formalize custom Rules of Engagement (RoE).',
    actionItems: [
      'Define in-scope domains, APIs, and critical business logic flows',
      'Sign mutual NDA and safe-harbor authorized testing agreement',
      'Provision test credentials across tiered privilege roles',
      'Establish real-time Slack / Teams incident escalation channel'
    ],
    deliverableBadge: 'Signed Scope & RoE Document'
  },
  {
    id: 'step-recon',
    number: '02',
    title: 'AI Recon & Deep Manual Testing',
    duration: 'Day 3 - 7',
    summary: 'Automated surface discovery combined with OSCP-certified manual exploit chaining.',
    details: 'Our automated recon engine maps endpoints, technology stacks, and exposed parameters in minutes. Then, our senior security researchers execute deep manual testing to discover intricate business logic vulnerabilities, race conditions, and privilege escalation paths.',
    actionItems: [
      'Intelligent parameter fuzzing and hidden endpoint identification',
      'Authentication and session token structure analysis',
      'Multi-tenant cross-account isolation testing (IDOR / BOLA)',
      'Immediate critical alert if high-risk vulnerabilities are found mid-test'
    ],
    deliverableBadge: 'Real-time Triage Feed'
  },
  {
    id: 'step-report',
    number: '03',
    title: 'Zero False-Positive Report',
    duration: 'Day 8 - 9',
    summary: 'Actionable executive summaries and developer-first remediation steps with exact PoCs.',
    details: 'We write clear, evidence-backed reports. Every vulnerability includes CVSS 3.1 scoring, business impact analysis, curl/Python reproduction scripts, and specific code recommendations for your tech stack (Node, Go, Python, Java).',
    actionItems: [
      'Executive summary for non-technical leadership and auditors',
      'Technical vulnerability breakdown with step-by-step reproduction',
      'Remediation advisory with direct code patch examples',
      '1-on-1 walkthrough video call with your engineering leads'
    ],
    deliverableBadge: 'Full Comprehensive Report PDF'
  },
  {
    id: 'step-retest',
    number: '04',
    title: 'Retest & Certification',
    duration: 'Within 30 Days',
    summary: 'Complimentary verification of all resolved issues and an official Letter of Attestation.',
    details: 'Once your development team applies the suggested fixes, our researchers re-execute exploit payloads to guarantee patches are effective. We then issue an updated report and an official Attestation of Penetration Testing suitable for enterprise clients and SOC 2 / ISO auditors.',
    actionItems: [
      'Review engineering patch commits and staging fixes',
      'Re-execute targeted exploit payloads to confirm closure',
      'Issue Updated Clean Pentest Report',
      'Provide verifiable Certificate of Security Attestation'
    ],
    deliverableBadge: 'Signed Attestation Certificate'
  }
];

export const COMPLIANCE_ITEMS = [
  {
    name: 'OWASP ASVS 4.0',
    tag: 'Web & API Standard',
    desc: 'Testing fully aligned with OWASP Top 10 and Application Security Verification Standard v4.0.',
  },
  {
    name: 'ISO/IEC 27001',
    tag: 'Security Management',
    desc: 'Provides mandatory technical audit evidence for Annex A.12.6 technical vulnerability management.',
  },
  {
    name: 'SOC 2 Type II',
    tag: 'Trust Services Criteria',
    desc: 'Satisfies auditor requirements for annual external penetration testing under CC7.1 security controls.',
  },
  {
    name: 'PCI DSS 4.0',
    tag: 'Payment Security',
    desc: 'Aligned with Requirement 11.3 external and internal penetration testing standards.',
  },
  {
    name: 'CERT-In Aligned',
    tag: 'National Cyber Security',
    desc: 'Strictly complies with the Indian Computer Emergency Response Team security testing guidelines.',
  },
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: '1',
    quote: 'Bob Corp uncovered a critical multi-tenant isolation flaw in our GraphQL API that automated scanners completely missed. Their PoC made fixing it straightforward within hours.',
    author: 'Vikram Mehta',
    title: 'VP of Engineering',
    company: 'FinTrack Technologies',
    industry: 'FinTech · Bengaluru',
    statHighlight: 'Audit cleared in 4 days',
  },
  {
    id: '2',
    quote: 'When preparing for our SOC 2 Type II audit, we needed a rigorous, no-fluff pentest report. Bob Corp’s engineers delivered an airtight report and verified our fixes in less than 48 hours.',
    author: 'Ananya Sharma',
    title: 'Head of Information Security',
    company: 'CloudPulse Logistics',
    industry: 'B2B Enterprise SaaS',
    statHighlight: '100% remediation pass rate',
  },
  {
    id: '3',
    quote: 'The difference with Bob Corp is human-led expertise. They did not just dump 500 scanner warnings on us; they filtered out all noise and handed our developers exact reproduction scripts.',
    author: 'Rahul Sen',
    title: 'Chief Technology Officer',
    company: 'Apex Health Systems',
    industry: 'Digital Health & Telemed',
    statHighlight: 'Zero false positives',
  },
];

export const FAQ_DATA: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How do you determine the scope and pricing for a pentest?',
    answer: 'Our pricing is transparent and tied directly to scope complexity: the number of web domains, distinct user privilege roles (e.g., admin vs. standard tenant), API endpoints, and cloud infrastructure size. We provide fixed-price quotes within 24 hours of an initial scoping discussion.',
    category: 'Scoping & Pricing'
  },
  {
    id: 'faq-2',
    question: 'What is your typical turnaround time from scoping to final report?',
    answer: 'Standard web application or API pentests are typically completed in 5 to 10 business days. Urgent compliance turnaround engagements can be expedited upon request. If a critical or high-risk vulnerability is discovered mid-test, we notify your team immediately via emergency alert without waiting for report finalization.',
    category: 'Turnaround'
  },
  {
    id: 'faq-3',
    question: 'What is included in the final pentest report?',
    answer: 'You receive two comprehensive sections: an Executive Summary with visual risk metrics and compliance readiness status for board members and auditors, followed by a Technical Findings dossier for developers with CVSS v3.1 scoring, step-by-step reproduction steps (cURL scripts/screenshots), and remediation source code snippets.',
    category: 'Deliverables'
  },
  {
    id: 'faq-4',
    question: 'Do you charge extra for retesting resolved vulnerabilities?',
    answer: 'No. Every standard engagement includes one complimentary retest within 30 days of the initial report delivery. Once your engineers deploy fixes to staging, our researchers verify that the vulnerabilities are properly closed and issue a revised report along with an official Attestation Certificate.',
    category: 'Retesting'
  },
  {
    id: 'faq-5',
    question: 'How do you protect our confidential source code and client data?',
    answer: 'We treat customer data with zero-compromise security: all test artifacts, logs, and reports are encrypted in transit (TLS 1.3) and at rest (AES-256) inside air-gapped per-client workspaces. Our security engineers sign strict mutual NDAs and adhere to the principle of least privilege. Any AI-assisted recon tools operate on abstracted telemetry without ingesting customer PII.',
    category: 'Security & Privacy'
  },
  {
    id: 'faq-6',
    question: 'Are Bob Corp pentest reports accepted by external auditors (SOC 2, ISO 27001)?',
    answer: 'Yes. Our reports are authored in full compliance with the AICPA SOC 2 guidelines, ISO 27001 Annex A requirements, and PCI DSS 4.0 Section 11.3. We also provide signed Letters of Attestation and auditor-ready summary decks that have been accepted by leading Big Four and global compliance assessors.',
    category: 'Compliance'
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'fixed-scope',
    name: 'Fixed-Scope Pentest',
    tagline: 'Ideal for annual compliance audits, launch readiness, and third-party vendor reviews.',
    pricingLabel: 'Custom Scope',
    pricingSubtext: 'Fixed one-time project fee based on application complexity',
    idealFor: 'Early-stage startups and product teams needing SOC 2, ISO 27001, or client procurement clearance.',
    popular: false,
    features: [
      { name: 'Target Coverage', included: '1 Web App or API (up to 30 endpoints)' },
      { name: 'Testing Methodology', included: 'Black/Grey box manual exploit chaining' },
      { name: 'Turnaround Time', included: '5 to 7 business days' },
      { name: 'Emergency Alerts', included: 'Same-day critical notification' },
      { name: 'Remediation Retest', included: 'Included free (within 30 days)' },
      { name: 'Signed Certificate of Attestation', included: true },
      { name: 'Executive + Technical Report PDF', included: true },
      { name: 'Dedicated Slack Scoping Channel', included: false },
      { name: 'Continuous Attack Surface Monitoring', included: false },
    ],
    ctaText: 'Book a Pentest',
  },
  {
    id: 'retainer',
    name: 'Security Retainer',
    badge: 'Most Popular',
    tagline: 'Continuous offensive security and quarterly pentests for fast-moving engineering teams.',
    pricingLabel: 'Quarterly Retainer',
    pricingSubtext: 'Billed annually or quarterly with flexible scope allocation',
    idealFor: 'Growing scaleups and SMEs shipping frequent updates and requiring ongoing assurance.',
    popular: true,
    features: [
      { name: 'Target Coverage', included: 'Up to 4 Pentests per year + Cloud Review' },
      { name: 'Testing Methodology', included: 'Deep manual pentesting + continuous recon' },
      { name: 'Turnaround Time', included: 'Priority 3 to 5 business days' },
      { name: 'Emergency Alerts', included: 'Real-time phone + Slack escalation' },
      { name: 'Remediation Retest', included: 'Unlimited retests during retainer year' },
      { name: 'Signed Certificate of Attestation', included: true },
      { name: 'Executive + Technical Report PDF', included: true },
      { name: 'Dedicated Slack Scoping Channel', included: true },
      { name: 'Continuous Attack Surface Monitoring', included: true },
    ],
    ctaText: 'Start Security Retainer',
  },
  {
    id: 'enterprise',
    name: 'Enterprise Custom',
    tagline: 'Full-spectrum adversary simulation, red teaming, and custom compliance frameworks.',
    pricingLabel: 'Tailored Solution',
    pricingSubtext: 'Custom contracted scope with SLA guarantees',
    idealFor: 'FinTech, Healthcare, and enterprise organizations with complex regulatory oversight.',
    popular: false,
    features: [
      { name: 'Target Coverage', included: 'Unlimited apps, APIs, cloud estates & networks' },
      { name: 'Testing Methodology', included: 'Full Red Team, Adversary Simulation & WAF bypass' },
      { name: 'Turnaround Time', included: 'Custom rapid-response SLA (24/7 coverage)' },
      { name: 'Emergency Alerts', included: '24/7 dedicated incident coordinator' },
      { name: 'Remediation Retest', included: 'Unlimited on-demand re-verifications' },
      { name: 'Signed Certificate of Attestation', included: true },
      { name: 'Executive + Technical Report PDF', included: true },
      { name: 'Dedicated Slack Scoping Channel', included: true },
      { name: 'Continuous Attack Surface Monitoring', included: true },
    ],
    ctaText: 'Contact Enterprise Sales',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Karan Rathore',
    role: 'Founder & Principal Security Researcher',
    bio: 'Over 12 years of offensive security experience. Former red team lead at global tech firms. Disclosed over 150 critical vulnerabilities in enterprise software.',
    specialization: 'Adversary Simulation, EDR Evasion, Kernel Exploitation',
    credential: 'OSCE, OSCP, CISSP',
  },
  {
    name: 'Pooja Venkatesh',
    role: 'Head of Application Security',
    bio: 'Leads our web and API pentesting operations in Bengaluru. Specializes in complex multi-tenant BOLA vulnerabilities and authorization logic flaws in FinTech.',
    specialization: 'Cloud Microservices, GraphQL Security, OWASP ASVS',
    credential: 'OSWE, GWAPT, AWS Security Specialist',
  },
  {
    name: 'Arjun Nambiar',
    role: 'Lead Cloud Infrastructure Auditor',
    bio: 'Deep background in distributed systems and cloud control plane security. Helps engineering teams harden AWS, GCP, and Kubernetes deployments.',
    specialization: 'Kubernetes Hardening, IAM Attack Paths, Infrastructure-as-Code',
    credential: 'CKA, CKS, Google Cloud Professional Security Engineer',
  },
  {
    name: 'Sneha Deshmukh',
    role: 'Director of Threat Research',
    bio: 'Directs our automated recon algorithms and zero-day threat monitoring pipeline. Author of popular open-source offensive security tooling.',
    specialization: 'Attack Surface Management, Binary Analysis, Threat Modeling',
    credential: 'OSCE, CRTP, CREST CRT',
  },
  {
    name: 'Farhan Siddiqui',
    role: 'Senior Network & Active Directory Auditor',
    bio: 'Expert in internal perimeter penetration testing, hybrid identity infrastructure, and Kerberos privilege escalation pathways.',
    specialization: 'Active Directory Attacks, Lateral Movement, Zero Trust Audits',
    credential: 'CRTO, OSCP, eCPPTv2',
  },
];
