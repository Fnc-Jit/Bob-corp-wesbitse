import React from 'react';
import { Hero } from '../components/home/Hero';
import { VulnTicker } from '../components/home/VulnTicker';
import { TrustStrip } from '../components/home/TrustStrip';
import { StatsRow } from '../components/home/StatsRow';
import { ServicesGrid } from '../components/home/ServicesGrid';
import { WorkflowTimeline } from '../components/home/WorkflowTimeline';
import { SecuritySplit } from '../components/home/SecuritySplit';
import { ComplianceBand } from '../components/home/ComplianceBand';
import { Testimonials } from '../components/home/Testimonials';
import { FaqAccordion } from '../components/home/FaqAccordion';
import { FinalCta } from '../components/home/FinalCta';
import { ServiceItem } from '../types';

export interface HomeProps {
  onSelectService: (service: ServiceItem) => void;
  onBookPentest: () => void;
  onNavigateContact: () => void;
  onNavigateServices: () => void;
  onNavigateMethodology: () => void;
}

export const Home: React.FC<HomeProps> = ({
  onSelectService,
  onBookPentest,
  onNavigateContact,
  onNavigateMethodology,
}) => {
  return (
    <div className="w-full">
      <Hero
        onBookPentest={onBookPentest}
        onSeeHowWeWork={onNavigateMethodology}
      />
      <VulnTicker />
      <TrustStrip />
      <StatsRow />
      <ServicesGrid onSelectService={onSelectService} />
      <WorkflowTimeline />
      <SecuritySplit />
      <ComplianceBand />
      <Testimonials />
      <FaqAccordion />
      <FinalCta
        onBookPentest={onBookPentest}
        onContactSales={onNavigateContact}
      />
    </div>
  );
};
