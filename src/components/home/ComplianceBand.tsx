import React from 'react';
import { Badge } from '../ui/Badge';
import { COMPLIANCE_ITEMS } from '../../data/mockData';

export const ComplianceBand: React.FC = () => {
  return (
    <section id="compliance" className="py-16 bg-[#F9FAFB] border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <Badge variant="neutral" size="sm" className="mb-2">
            Regulatory & Framework Alignment
          </Badge>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827]">
            Built to clear demanding security and compliance audits
          </h2>
          <p className="mt-2 text-sm text-[#4B5563]">
            Our methodology directly maps to international benchmarks and national cyber security directives. Reports are structured so compliance assessors and audit partners find every piece of evidence they require without back-and-forth delays.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {COMPLIANCE_ITEMS.map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-white border border-[#E5E7EB] hover:border-[#0051C3]/40 transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.02)] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="info" size="sm">
                    Aligned
                  </Badge>
                  <span className="text-[10px] font-mono text-[#6B7280]">
                    {item.tag}
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#111827] mb-1.5">
                  {item.name}
                </h3>
                <p className="text-xs text-[#4B5563] leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="pt-3 mt-3 border-t border-[#F3F4F6] text-[10px] text-[#0051C3] font-medium">
                Auditor Evidence Ready
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-6 text-xs text-[#6B7280]">
          * Bob Corp conducts technical security testing aligned with the above frameworks; we do not issue third-party statutory certifications directly.
        </div>
      </div>
    </section>
  );
};
