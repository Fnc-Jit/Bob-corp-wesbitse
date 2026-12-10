export type PageRoute = 'home' | 'services' | 'service-detail' | 'methodology' | 'about' | 'contact' | 'pricing';

export interface MegaMenuItem {
  title: string;
  description: string;
  href: string;
  iconName: string;
  badge?: string;
}

export interface NavSection {
  title: string;
  items: MegaMenuItem[];
  featured?: {
    title: string;
    description: string;
    linkText: string;
    href: string;
  };
}

export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  howWeTest?: string;
  pricingNote?: string;
  bestFor?: string;
  iconName: string;
  deliveryTime: string;
  targetAudience: string;
  methodology: string[];
  deliverables: string[];
  scopeChecklist: string[];
  sampleFindings: {
    severity: 'Critical' | 'High' | 'Medium' | 'Low';
    title: string;
    description: string;
  }[];
}

export interface WorkflowStep {
  id: string;
  number: string;
  title: string;
  duration: string;
  summary: string;
  details: string;
  actionItems: string[];
  deliverableBadge: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  title: string;
  company: string;
  industry: string;
  statHighlight: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  badge?: string;
  tagline: string;
  pricingLabel: string;
  pricingSubtext: string;
  popular?: boolean;
  idealFor: string;
  features: {
    name: string;
    included: boolean | string;
    tooltip?: string;
  }[];
  ctaText: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  specialization: string;
  credential: string;
}

export interface ContactFormData {
  fullName: string;
  workEmail: string;
  companyName: string;
  baseDomain: string;
  additionalSubdomains: string;
  serviceInterest: string;
  timeline: string;
  message: string;
  ndaRequired: boolean;
}
