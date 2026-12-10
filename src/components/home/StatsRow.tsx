import React from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { STATS_DATA } from '../../data/mockData';

export const StatsRow: React.FC = () => {
  return (
    <section className="py-16 bg-white border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <Badge variant="neutral" size="sm" className="mb-3">
            How We Work
          </Badge>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1220]">
            Manual-led testing with transparent pricing
          </h2>
          <p className="mt-2 text-sm text-[#475569]">
            Every finding delivered to your engineering team is manually reproduced and verified before it enters your report.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS_DATA.map((stat, idx) => (
            <Card key={idx} variant="default" className="text-left relative overflow-hidden group hover:border-[#047857]/30 transition-all">
              <div className="text-3xl sm:text-4xl font-extrabold text-[#047857] tracking-tight mb-2">
                {stat.value}
              </div>
              <div className="text-base font-semibold text-[#0B1220] mb-1">
                {stat.label}
              </div>
              <p className="text-xs text-[#64748B] leading-relaxed">
                {stat.helper}
              </p>
              <div className="mt-4 pt-3 border-t border-[#F1F5F9] flex items-center justify-between">
                <span className="text-[10px] font-mono text-[#94A3B8] uppercase">
                  Kasaat Standard
                </span>
                <span className="text-[10px] bg-[#ECFDF5] text-[#047857] font-semibold px-2 py-0.5 rounded-full">
                  Included
                </span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
