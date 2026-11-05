import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Tabs } from '../ui/Tabs';
import { CheckIcon, ArrowRightIcon } from '../ui/Icons';
import { WORKFLOW_STEPS } from '../../data/mockData';

export const WorkflowTimeline: React.FC = () => {
  const [activeStep, setActiveStep] = useState(WORKFLOW_STEPS[0].id);

  return (
    <section id="workflow" className="py-20 bg-white border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <Badge variant="info" size="sm" className="mb-2">
            Standard Engagement Lifecycle
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#111827]">
            How an engagement works
          </h2>
          <p className="mt-2 text-base text-[#4B5563]">
            From initial scope alignment to final attestation, our structured process gives your engineering team full transparency with zero unexpected downtime.
          </p>
        </div>

        {/* Horizontal 4-Step Interactive Navigation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {WORKFLOW_STEPS.map((step) => {
            const isSelected = activeStep === step.id;
            return (
              <button
                key={step.id}
                onClick={() => setActiveStep(step.id)}
                className={`text-left p-4 rounded-xl border transition-all duration-200 relative ${
                  isSelected
                    ? 'bg-[#E6F0FF]/40 border-[#0051C3] shadow-md ring-1 ring-[#0051C3]'
                    : 'bg-white border-[#E5E7EB] hover:border-[#D1D5DB] hover:bg-[#F9FAFB]'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${
                      isSelected
                        ? 'bg-[#0051C3] text-white'
                        : 'bg-[#F3F4F6] text-[#4B5563]'
                    }`}
                  >
                    STEP {step.number}
                  </span>
                  <span className="text-xs font-medium text-[#6B7280]">
                    {step.duration}
                  </span>
                </div>
                <h4 className="text-sm sm:text-base font-bold text-[#111827] mb-1">
                  {step.title}
                </h4>
                <p className="text-xs text-[#6B7280] line-clamp-2 leading-relaxed">
                  {step.summary}
                </p>
              </button>
            );
          })}
        </div>

        {/* Detailed Tabs Panel for Selected Step */}
        <Tabs defaultValue={WORKFLOW_STEPS[0].id} value={activeStep} onValueChange={setActiveStep}>
          <div className="sr-only">
            <Tabs.List>
              {WORKFLOW_STEPS.map((s) => (
                <Tabs.Trigger key={s.id} value={s.id}>{s.title}</Tabs.Trigger>
              ))}
            </Tabs.List>
          </div>

          {WORKFLOW_STEPS.map((step) => (
            <Tabs.Content key={step.id} value={step.id}>
              <Card variant="subtle" className="p-6 sm:p-8 rounded-xl border-[#E5E7EB]">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-[#0051C3] uppercase tracking-wider">
                        Phase {step.number} Execution Deep Dive
                      </span>
                      <span className="text-gray-300">•</span>
                      <span className="text-xs text-[#4B5563] font-medium">{step.duration}</span>
                    </div>

                    <h3 className="text-2xl font-bold text-[#111827]">
                      {step.title}
                    </h3>

                    <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
                      {step.details}
                    </p>

                    <div className="pt-2">
                      <h5 className="text-xs font-semibold text-[#111827] uppercase tracking-wider mb-3">
                        Key Milestones & Verification Steps:
                      </h5>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {step.actionItems.map((item, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xs text-[#374151]">
                            <div className="p-0.5 rounded-full bg-[#E6F0FF] text-[#0051C3] shrink-0 mt-0.5">
                              <CheckIcon size={12} />
                            </div>
                            <span className="leading-snug">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5 bg-white p-6 rounded-lg border border-[#E5E7EB] shadow-sm space-y-4">
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                      Phase Deliverable Output
                    </div>
                    <div className="p-4 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB]">
                      <div className="text-xs text-[#6B7280] mb-1">Primary Artifact</div>
                      <div className="text-base font-bold text-[#0051C3]">
                        {step.deliverableBadge}
                      </div>
                      <div className="mt-2 text-xs text-[#4B5563]">
                        Signed and encrypted under client-isolated cryptographic keys.
                      </div>
                    </div>

                    <div className="pt-2 flex items-center justify-between text-xs text-[#6B7280]">
                      <span>Communication Channel</span>
                      <span className="font-semibold text-[#111827]">Dedicated Slack / Teams</span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-[#6B7280]">
                      <span>Auditor Acceptance</span>
                      <span className="font-semibold text-emerald-600">100% Guaranteed</span>
                    </div>
                  </div>
                </div>
              </Card>
            </Tabs.Content>
          ))}
        </Tabs>
      </div>
    </section>
  );
};
