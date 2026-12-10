import React, { useState } from 'react';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Select } from '../components/ui/Select';
import { CheckIcon, XIcon } from '../components/ui/Icons';
import { PRICING_PLANS } from '../data/mockData';
import { SUBDOMAIN_COUNT_OPTIONS, calculateDomainEstimate } from '../utils/pricing';

export interface PricingProps {
  onBookPentest: (planName?: string) => void;
  onContactSales: () => void;
  onNavigateMethodology?: () => void;
}

export const Pricing: React.FC<PricingProps> = ({
  onBookPentest,
  onContactSales,
  onNavigateMethodology,
}) => {
  const [calcSubdomains, setCalcSubdomains] = useState('0');
  const calcEstimate = calculateDomainEstimate(calcSubdomains);

  const scopeExamples = [
    { scope: 'Base domain only', price: '₹40,000' },
    { scope: 'Base + 1 subdomain', price: '₹50,000' },
    { scope: 'Base + 2 subdomains', price: '₹60,000' },
    { scope: 'Base + 3 subdomains', price: '₹70,000' },
    { scope: 'Base + 4 subdomains', price: '₹80,000' },
    { scope: 'Base + 5 subdomains', price: '₹90,000' },
    { scope: 'Base + more than 5 subdomains', price: 'Contact us' },
  ];

  const includedEveryEngagement = [
    'The full eight-phase vulnerability analysis',
    'Executive and technical report',
    'Walkthrough call with your engineers',
    'Free retest after fixes',
  ];

  const comparisonMatrix = [
    {
      category: 'Pricing & Scope',
      rows: [
        { feature: 'Pricing basis', perDomain: 'Per domain', retainer: 'Custom', enterprise: 'Custom' },
        { feature: 'Scope', perDomain: 'Base domain + up to 5 additional subdomains', retainer: 'Multiple scopes through the year', enterprise: 'Unlimited scope, tailored' },
      ],
    },
    {
      category: 'Core Testing Methodology',
      rows: [
        { feature: 'Manual Exploit Testing & Logic Review', perDomain: 'Included', retainer: 'Included', enterprise: 'Included' },
        { feature: 'Automated Discovery & Surface Mapping', perDomain: 'Included', retainer: 'Continuous', enterprise: 'Full Custom' },
        { feature: 'OWASP Top 10 & ASVS Coverage', perDomain: true, retainer: true, enterprise: true },
        { feature: 'Multi-Tenant Authorization & BOLA Checks', perDomain: true, retainer: true, enterprise: true },
        { feature: 'Active Directory / Internal Network Testing', perDomain: 'Custom scope', retainer: 'Included', enterprise: 'Included' },
        { feature: 'Adversary Simulation / Red Teaming', perDomain: false, retainer: 'Custom scope', enterprise: 'Full MITRE ATT&CK' },
      ],
    },
    {
      category: 'Turnaround & Verification',
      rows: [
        { feature: 'Typical Delivery Time', perDomain: '1 - 2 Weeks', retainer: 'Priority scheduling', enterprise: 'Agreed SLA' },
        { feature: 'Critical Vulnerability Same-Day Alert', perDomain: true, retainer: true, enterprise: true },
        { feature: 'Free Retest After Fixes', perDomain: 'Included', retainer: 'Included', enterprise: 'Included' },
        { feature: 'Manual Finding Verification', perDomain: true, retainer: true, enterprise: true },
      ],
    },
    {
      category: 'Deliverables & Collaboration',
      rows: [
        { feature: 'Executive Summary for Leadership & Auditors', perDomain: true, retainer: true, enterprise: true },
        { feature: 'Technical Reproduction Steps & Fix Guidance', perDomain: true, retainer: true, enterprise: true },
        { feature: 'Scope & Coverage Statement', perDomain: true, retainer: true, enterprise: true },
        { feature: '1-on-1 Engineering Walkthrough Call', perDomain: true, retainer: true, enterprise: true },
        { feature: 'Dedicated Shared Slack / Teams Channel', perDomain: true, retainer: true, enterprise: true },
        { feature: 'Continuous Threat Surface Monitoring', perDomain: false, retainer: true, enterprise: true },
      ],
    },
  ];

  const renderMatrixCell = (val: boolean | string, isHighlighted = false) => {
    if (typeof val === 'boolean') {
      return val ? (
        <CheckIcon size={16} className="text-[#047857] mx-auto" />
      ) : (
        <span className="text-[#94A3B8]">—</span>
      );
    }
    return (
      <span className={isHighlighted ? 'font-semibold text-[#047857]' : 'font-medium text-[#0B1220]'}>
        {val}
      </span>
    );
  };

  return (
    <div className="w-full bg-[#F8FAFC] min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <Badge variant="info" size="md" className="mb-3">
            Predictable Engagement Models
          </Badge>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#0B1220]">
            Simple, transparent pricing
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#475569] leading-relaxed">
            Price depends on what is in scope. Start with your base domain, add the subdomains you want tested, and see your price up front.
          </p>
        </div>

        {/* 6.1 Domain-Based Pricing Breakdown & Interactive Calculator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          <div className="lg:col-span-7 space-y-6">
            {/* Base + Additional Subdomain Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Card variant="default" className="p-5">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-1">
                  Base domain
                </div>
                <div className="text-2xl font-extrabold text-[#0B1220]">₹40,000</div>
                <div className="text-xs text-[#475569] mt-1">Primary domain in scope</div>
              </Card>
              <Card variant="default" className="p-5">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-1">
                  Each additional subdomain
                </div>
                <div className="text-2xl font-extrabold text-[#047857]">+ ₹10,000</div>
                <div className="text-xs text-[#475569] mt-1">Up to 5 additional subdomains</div>
              </Card>
              <Card variant="default" className="p-5">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-1">
                  More than 5
                </div>
                <div className="text-2xl font-extrabold text-[#0B1220]">Contact us</div>
                <div className="text-xs text-[#475569] mt-1">Scoped individually</div>
              </Card>
            </div>

            {/* Scope Examples Table */}
            <Card variant="default" className="overflow-hidden p-0">
              <div className="px-6 py-4 border-b border-[#E2E8F0] bg-[#F8FAFC]">
                <h2 className="text-base font-bold text-[#0B1220]">
                  Domain Pricing Examples
                </h2>
              </div>
              <div className="divide-y divide-[#F1F5F9]">
                {scopeExamples.map((row, idx) => (
                  <div key={idx} className="px-6 py-3 flex items-center justify-between text-sm">
                    <span className="text-[#334155] font-medium">{row.scope}</span>
                    <span className="font-bold text-[#0B1220]">{row.price}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* What counts as a subdomain */}
            <Card variant="subtle" className="p-6 space-y-2 border-[#E2E8F0]">
              <h3 className="text-sm font-bold text-[#0B1220]">
                What counts as a subdomain?
              </h3>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                A subdomain is any separate hostname under your domain, such as <code className="bg-white px-1.5 py-0.5 rounded border border-[#E2E8F0]">app.yourcompany.com</code>, <code className="bg-white px-1.5 py-0.5 rounded border border-[#E2E8F0]">api.yourcompany.com</code>, or <code className="bg-white px-1.5 py-0.5 rounded border border-[#E2E8F0]">admin.yourcompany.com</code>. Your base domain (<code className="bg-white px-1.5 py-0.5 rounded border border-[#E2E8F0]">yourcompany.com</code>) is the first item. Different paths on the same hostname (for example <code className="bg-white px-1.5 py-0.5 rounded border border-[#E2E8F0]">/login</code> and <code className="bg-white px-1.5 py-0.5 rounded border border-[#E2E8F0]">/dashboard</code>) do not count as separate subdomains.
              </p>
            </Card>
          </div>

          {/* Interactive Price Calculator & Included Checklist */}
          <div className="lg:col-span-5 space-y-6">
            <Card variant="default" className="p-6 sm:p-8 border-[#047857]/40 shadow-sm space-y-5">
              <div>
                <Badge variant="info" size="sm" className="mb-2">
                  Price Calculator
                </Badge>
                <h2 className="text-xl font-bold text-[#0B1220]">
                  Estimate your domain pentest
                </h2>
              </div>

              <Select
                label="Number of additional subdomains"
                options={SUBDOMAIN_COUNT_OPTIONS}
                value={calcSubdomains}
                onChange={(e) => setCalcSubdomains(e.target.value)}
              />

              <div className="rounded-xl bg-[#ECFDF5]/70 border border-[#A7F3D0] p-4">
                <div className="text-xs uppercase font-semibold tracking-wider text-[#047857]">
                  Scope Estimate
                </div>
                <div className="text-2xl font-extrabold text-[#0B1220] mt-1">
                  {calcEstimate.isCustomQuote
                    ? 'Contact us'
                    : `₹${calcEstimate.totalPriceInr?.toLocaleString('en-IN')}`}
                </div>
                <p className="text-xs text-[#475569] mt-1">
                  {calcEstimate.isCustomQuote
                    ? 'Custom quote. Our team will contact you.'
                    : 'Final scope is confirmed after your scoping call.'}
                </p>
              </div>

              <Button
                variant="primary"
                size="lg"
                className="w-full"
                onClick={() =>
                  calcEstimate.isCustomQuote
                    ? onContactSales()
                    : onBookPentest('Per-Domain Pentest')
                }
              >
                {calcEstimate.isCustomQuote ? 'Contact us for custom scope →' : 'Book a Pentest →'}
              </Button>
            </Card>

            <Card variant="default" className="p-6 space-y-4">
              <h3 className="text-base font-bold text-[#0B1220]">
                What is included in every engagement
              </h3>
              <ul className="space-y-2.5">
                {includedEveryEngagement.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-[#334155]">
                    <CheckIcon size={16} className="text-[#047857] shrink-0 mt-0.5" />
                    <span>
                      {item}
                      {idx === 0 && onNavigateMethodology && (
                        <>
                          {' '}
                          <button
                            onClick={onNavigateMethodology}
                            className="text-xs font-semibold text-[#047857] underline underline-offset-2"
                          >
                            (See methodology)
                          </button>
                        </>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>

        {/* 3 Tier Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20 items-stretch">
          {PRICING_PLANS.map((plan) => {
            const isPopular = plan.popular;

            return (
              <div
                key={plan.id}
                className={`rounded-2xl p-8 flex flex-col justify-between transition-all relative ${
                  isPopular
                    ? 'bg-white border-2 border-[#047857] shadow-xl ring-1 ring-[#047857]'
                    : 'bg-white border border-[#E2E8F0] shadow-xs hover:border-[#CBD5E1]'
                }`}
              >
                {isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="bg-[#047857] text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm whitespace-nowrap">
                      Transparent Domain Pricing
                    </span>
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-2xl font-bold text-[#0B1220]">
                      {plan.name}
                    </h3>
                  </div>

                  <p className="text-xs text-[#475569] min-h-[36px] mb-6">
                    {plan.tagline}
                  </p>

                  <div className="py-4 border-y border-[#F1F5F9] mb-6">
                    <div className="text-3xl font-extrabold text-[#0B1220]">
                      {plan.pricingLabel}
                    </div>
                    <div className="text-xs text-[#64748B] mt-1">
                      {plan.pricingSubtext}
                    </div>
                  </div>

                  <div className="space-y-3 mb-8">
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#0B1220]">
                      What is included:
                    </div>
                    {plan.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-[#334155]">
                        {typeof feat.included === 'boolean' ? (
                          feat.included ? (
                            <CheckIcon size={14} className="text-[#047857] shrink-0 mt-0.5" />
                          ) : (
                            <XIcon size={14} className="text-[#94A3B8] shrink-0 mt-0.5" />
                          )
                        ) : (
                          <CheckIcon size={14} className="text-[#047857] shrink-0 mt-0.5" />
                        )}
                        <span className="leading-snug">
                          <strong>{feat.name}:</strong>{' '}
                          {typeof feat.included === 'string' ? feat.included : feat.included ? 'Included' : 'Not included'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#F1F5F9]">
                  <Button
                    variant={isPopular ? 'primary' : 'secondary'}
                    size="lg"
                    className="w-full"
                    onClick={() => {
                      if (plan.id === 'enterprise' || plan.id === 'retainer') onContactSales();
                      else onBookPentest(plan.name);
                    }}
                  >
                    {plan.ctaText}
                  </Button>
                  <p className="text-[11px] text-center text-[#64748B] mt-2">
                    {plan.idealFor}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Detailed Engagement Capability Matrix */}
        <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-xs overflow-hidden mb-16">
          <div className="p-6 sm:p-8 border-b border-[#E2E8F0] bg-[#F8FAFC]">
            <h2 className="text-2xl font-bold text-[#0B1220]">
              Detailed Engagement Capability Matrix
            </h2>
            <p className="text-sm text-[#475569] mt-1">
              Compare scope, deliverables, and testing depth across all three Kasaat engagement models.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E2E8F0] bg-white">
                  <th className="py-4 px-6 text-sm font-bold text-[#0B1220] w-2/5">
                    Features &amp; Deliverables
                  </th>
                  <th className="py-4 px-6 text-sm font-bold text-[#047857] w-1/5 text-center bg-[#ECFDF5]/30">
                    Per-Domain Pentest
                  </th>
                  <th className="py-4 px-6 text-sm font-bold text-[#0B1220] w-1/5 text-center">
                    Security Retainer
                  </th>
                  <th className="py-4 px-6 text-sm font-bold text-[#0B1220] w-1/5 text-center">
                    Enterprise Custom
                  </th>
                </tr>
              </thead>

              <tbody>
                {comparisonMatrix.map((section, sIdx) => (
                  <React.Fragment key={sIdx}>
                    <tr className="bg-[#F1F5F9]/70 border-y border-[#E2E8F0]">
                      <td colSpan={4} className="py-2.5 px-6 text-xs font-bold uppercase tracking-wider text-[#334155]">
                        {section.category}
                      </td>
                    </tr>
                    {section.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="border-b border-[#F1F5F9] hover:bg-[#F8FAFC]/50 transition-colors">
                        <td className="py-3.5 px-6 text-xs sm:text-sm font-medium text-[#0B1220]">
                          {row.feature}
                        </td>
                        <td className="py-3.5 px-6 text-xs sm:text-sm text-center text-[#047857] bg-[#ECFDF5]/20 font-medium">
                          {renderMatrixCell(row.perDomain, true)}
                        </td>
                        <td className="py-3.5 px-6 text-xs sm:text-sm text-center text-[#475569]">
                          {renderMatrixCell(row.retainer)}
                        </td>
                        <td className="py-3.5 px-6 text-xs sm:text-sm text-center text-[#475569]">
                          {renderMatrixCell(row.enterprise)}
                        </td>
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bottom "More than 5?" Banner */}
        <div className="rounded-2xl bg-[#0B1220] text-white border border-[#1F2B45] p-8 sm:p-10 text-center max-w-3xl mx-auto shadow-sm">
          <h3 className="text-2xl font-bold text-white mb-2">
            Testing more than 5 additional subdomains?
          </h3>
          <p className="text-sm text-slate-300 mb-6 max-w-xl mx-auto leading-relaxed">
            Larger scopes are quoted individually so we can plan the work properly. Tell us what you have and we will respond with a tailored scope.
          </p>
          <Button variant="primary" size="lg" onClick={onContactSales}>
            Contact us →
          </Button>
        </div>
      </div>
    </div>
  );
};
