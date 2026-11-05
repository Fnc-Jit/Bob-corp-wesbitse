import React from 'react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { CheckIcon, XIcon, ShieldIcon, HelpCircleIcon } from '../components/ui/Icons';
import { PRICING_PLANS } from '../data/mockData';

export interface PricingProps {
  onBookPentest: (planName?: string) => void;
  onContactSales: () => void;
}

export const Pricing: React.FC<PricingProps> = ({ onBookPentest, onContactSales }) => {
  const comparisonMatrix = [
    {
      category: 'Core Testing Methodology',
      rows: [
        { feature: 'Manual Exploit Chaining & Logic Testing', fixed: 'Included', retainer: 'Included', enterprise: 'Included' },
        { feature: 'AI-Assisted Attack Surface Mapping', fixed: 'Standard', retainer: 'Continuous', enterprise: 'Full Custom' },
        { feature: 'OWASP Top 10 & ASVS 4.0 Coverage', fixed: true, retainer: true, enterprise: true },
        { feature: 'Multi-Tenant Authorization & BOLA Checks', fixed: true, retainer: true, enterprise: true },
        { feature: 'Active Directory / Internal Perimeter Testing', fixed: 'Add-on', retainer: 'Included', enterprise: 'Included' },
        { feature: 'Adversary Simulation / Red Teaming', fixed: false, retainer: 'Quarterly', enterprise: 'Full MITRE ATT&CK' },
      ],
    },
    {
      category: 'Turnaround & Assurance',
      rows: [
        { feature: 'Standard Delivery Time', fixed: '5 - 7 Days', retainer: '3 - 5 Days', enterprise: 'Custom SLA (24/7)' },
        { feature: 'Critical Vulnerability Same-Day Alert', fixed: true, retainer: true, enterprise: true },
        { feature: 'Complimentary Remediation Retest', fixed: '30 Days', retainer: 'Unlimited (Annual)', enterprise: 'Unlimited On-Demand' },
        { feature: 'Zero False Positives Guarantee', fixed: true, retainer: true, enterprise: true },
      ],
    },
    {
      category: 'Deliverables & Compliance',
      rows: [
        { feature: 'Executive Summary for Board & Auditors', fixed: true, retainer: true, enterprise: true },
        { feature: 'Developer PoC Scripts & Video Reproductions', fixed: true, retainer: true, enterprise: true },
        { feature: 'Signed Official Certificate of Attestation', fixed: true, retainer: true, enterprise: true },
        { feature: 'SOC 2 Type II / ISO 27001 Auditor Deck', fixed: true, retainer: true, enterprise: true },
      ],
    },
    {
      category: 'Collaboration & Support',
      rows: [
        { feature: '1-on-1 Engineering Debrief Call', fixed: true, retainer: true, enterprise: true },
        { feature: 'Dedicated Shared Slack / Teams Channel', fixed: false, retainer: true, enterprise: true },
        { feature: 'Continuous Threat Surface Monitoring', fixed: false, retainer: true, enterprise: true },
        { feature: 'Dedicated Bengaluru Principal Lead', fixed: false, retainer: true, enterprise: true },
      ],
    },
  ];

  return (
    <div className="w-full bg-[#F9FAFB] min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="info" size="md" className="mb-3">
            Predictable Engagement Models
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#111827]">
            Offensive security built for your stage
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#4B5563] leading-relaxed">
            From single-target fixed-scope audits for imminent SOC 2 deadlines, to ongoing retainers for high-velocity engineering teams. Transparent scoping with zero hidden retest charges.
          </p>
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
                    ? 'bg-white border-2 border-[#0051C3] shadow-xl ring-1 ring-[#0051C3]'
                    : 'bg-white border border-[#E5E7EB] shadow-xs hover:border-[#D1D5DB]'
                }`}
              >
                {isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="bg-[#0051C3] text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
                      Most Popular for Growth Scaleups
                    </span>
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-2xl font-bold text-[#111827]">
                      {plan.name}
                    </h3>
                  </div>

                  <p className="text-xs text-[#4B5563] min-h-[36px] mb-6">
                    {plan.tagline}
                  </p>

                  <div className="py-4 border-y border-[#F3F4F6] mb-6">
                    <div className="text-3xl font-extrabold text-[#111827]">
                      {plan.pricingLabel}
                    </div>
                    <div className="text-xs text-[#6B7280] mt-1">
                      {plan.pricingSubtext}
                    </div>
                  </div>

                  <div className="space-y-3 mb-8">
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#111827]">
                      What is included:
                    </div>
                    {plan.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-[#374151]">
                        {typeof feat.included === 'boolean' ? (
                          feat.included ? (
                            <CheckIcon size={14} className="text-[#0051C3] shrink-0 mt-0.5" />
                          ) : (
                            <XIcon size={14} className="text-[#9CA3AF] shrink-0 mt-0.5" />
                          )
                        ) : (
                          <CheckIcon size={14} className="text-[#0051C3] shrink-0 mt-0.5" />
                        )}
                        <span className="leading-snug">
                          <strong>{feat.name}:</strong>{' '}
                          {typeof feat.included === 'string' ? feat.included : feat.included ? 'Included' : 'Not included'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#F3F4F6]">
                  <Button
                    variant={isPopular ? 'primary' : 'secondary'}
                    size="lg"
                    className="w-full"
                    onClick={() => {
                      if (plan.id === 'enterprise') onContactSales();
                      else onBookPentest(plan.name);
                    }}
                  >
                    {plan.ctaText}
                  </Button>
                  <p className="text-[11px] text-center text-[#6B7280] mt-2">
                    {plan.idealFor}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Cloudflare-Style Detailed Plan Comparison Matrix */}
        <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-xs overflow-hidden mb-16">
          <div className="p-6 sm:p-8 border-b border-[#E5E7EB] bg-[#F9FAFB]">
            <h2 className="text-2xl font-bold text-[#111827]">
              Detailed Engagement Capability Matrix
            </h2>
            <p className="text-sm text-[#4B5563] mt-1">
              Compare features, response times, and testing depth across all three Bob Corp engagement models.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E5E7EB] bg-white">
                  <th className="py-4 px-6 text-sm font-bold text-[#111827] w-2/5">
                    Features & Deliverables
                  </th>
                  <th className="py-4 px-6 text-sm font-bold text-[#111827] w-1/5 text-center">
                    Fixed-Scope
                  </th>
                  <th className="py-4 px-6 text-sm font-bold text-[#0051C3] w-1/5 text-center bg-[#E6F0FF]/30">
                    Security Retainer
                  </th>
                  <th className="py-4 px-6 text-sm font-bold text-[#111827] w-1/5 text-center">
                    Enterprise
                  </th>
                </tr>
              </thead>

              <tbody>
                {comparisonMatrix.map((section, sIdx) => (
                  <React.Fragment key={sIdx}>
                    <tr className="bg-[#F3F4F6]/70 border-y border-[#E5E7EB]">
                      <td colSpan={4} className="py-2.5 px-6 text-xs font-bold uppercase tracking-wider text-[#374151]">
                        {section.category}
                      </td>
                    </tr>
                    {section.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="border-b border-[#F3F4F6] hover:bg-[#F9FAFB]/50 transition-colors">
                        <td className="py-3.5 px-6 text-xs sm:text-sm font-medium text-[#111827]">
                          {row.feature}
                        </td>

                        {/* Fixed */}
                        <td className="py-3.5 px-6 text-xs sm:text-sm text-center text-[#4B5563]">
                          {typeof row.fixed === 'boolean' ? (
                            row.fixed ? (
                              <CheckIcon size={16} className="text-[#0051C3] mx-auto" />
                            ) : (
                              <span className="text-[#9CA3AF]">—</span>
                            )
                          ) : (
                            <span className="font-medium text-[#111827]">{row.fixed}</span>
                          )}
                        </td>

                        {/* Retainer */}
                        <td className="py-3.5 px-6 text-xs sm:text-sm text-center text-[#0051C3] bg-[#E6F0FF]/20 font-medium">
                          {typeof row.retainer === 'boolean' ? (
                            row.retainer ? (
                              <CheckIcon size={16} className="text-[#0051C3] mx-auto" />
                            ) : (
                              <span className="text-[#9CA3AF]">—</span>
                            )
                          ) : (
                            <span className="font-semibold text-[#0051C3]">{row.retainer}</span>
                          )}
                        </td>

                        {/* Enterprise */}
                        <td className="py-3.5 px-6 text-xs sm:text-sm text-center text-[#4B5563]">
                          {typeof row.enterprise === 'boolean' ? (
                            row.enterprise ? (
                              <CheckIcon size={16} className="text-[#0051C3] mx-auto" />
                            ) : (
                              <span className="text-[#9CA3AF]">—</span>
                            )
                          ) : (
                            <span className="font-medium text-[#111827]">{row.enterprise}</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="rounded-2xl bg-white border border-[#E5E7EB] p-8 text-center max-w-2xl mx-auto shadow-xs">
          <h3 className="text-xl font-bold text-[#111827] mb-2">
            Need custom scoping for multiple cloud accounts or legacy apps?
          </h3>
          <p className="text-sm text-[#4B5563] mb-6">
            We review your architecture specifications, estimate exact researcher days, and provide a binding fixed-scope proposal in less than 24 hours.
          </p>
          <Button variant="primary" size="md" onClick={() => onBookPentest('Custom Engagement')}>
            Request custom scoping call →
          </Button>
        </div>
      </div>
    </div>
  );
};
