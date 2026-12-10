import React from 'react';
import { Badge } from '../ui/Badge';
import { STANDARDS_ITEMS } from '../../data/mockData';

export const ComplianceBand: React.FC = () => {
  return (
    <section id="compliance" className="py-16 bg-[#F8FAFC] border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <Badge variant="neutral" size="sm" className="mb-2">
            Methodology &amp; Frameworks
          </Badge>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1220]">
            Standards we test against
          </h2>
          <p className="mt-2 text-sm text-[#475569]">
            Our testing process draws on recognised security frameworks and scoring standards so your engineering team and assessors get clear, structured evidence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {STANDARDS_ITEMS.map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-white border border-[#E2E8F0] hover:border-[#047857]/40 transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.02)] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="info" size="sm">
                    Framework
                  </Badge>
                  <span className="text-[10px] font-mono text-[#64748B]">
                    {item.tag}
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#0B1220] mb-1.5">
                  {item.name}
                </h3>
                <p className="text-xs text-[#475569] leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="pt-3 mt-3 border-t border-[#F1F5F9] text-[10px] text-[#047857] font-medium">
                Mapped in Findings Report
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-6 text-xs text-[#64748B] max-w-2xl mx-auto">
          Our reports are structured to support your ISO 27001, SOC 2, and PCI DSS evidence needs. Kasaat itself does not hold these certifications.
        </div>
      </div>
    </section>
  );
};
