import React from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { STATS_DATA } from '../../data/mockData';

export const StatsRow: React.FC = () => {
  return (
    <section className="py-16 bg-white border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <Badge variant="neutral" size="sm" className="mb-3">
            Impact & Benchmarks
          </Badge>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827]">
            Proven vulnerability discovery with zero noise
          </h2>
          <p className="mt-2 text-sm text-[#4B5563]">
            Every vulnerability delivered to your developers is backed by a working proof-of-concept and verified by a human penetration tester.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS_DATA.map((stat, idx) => (
            <Card key={idx} variant="default" className="text-left relative overflow-hidden group hover:border-[#0051C3]/30 transition-all">
              <div className="text-3xl sm:text-4xl font-extrabold text-[#0051C3] tracking-tight mb-2">
                {stat.value}
              </div>
              <div className="text-base font-semibold text-[#111827] mb-1">
                {stat.label}
              </div>
              <p className="text-xs text-[#6B7280] leading-relaxed">
                {stat.helper}
              </p>
              <div className="mt-4 pt-3 border-t border-[#F3F4F6] flex items-center justify-between">
                <span className="text-[10px] font-mono text-[#9CA3AF] uppercase">
                  Audited Metric
                </span>
                <span className="text-[10px] bg-[#E6F0FF] text-[#0051C3] font-semibold px-2 py-0.5 rounded-full">
                  Verified
                </span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
