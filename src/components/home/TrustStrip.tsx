import React from 'react';

export const TrustStrip: React.FC = () => {
  const partners = [
    { name: 'NEXUS PAY', tag: 'FINTECH' },
    { name: 'CLOUDPULSE', tag: 'LOGISTICS' },
    { name: 'HYPERSTACK', tag: 'INFRA' },
    { name: 'ORBIT HEALTH', tag: 'MEDTECH' },
    { name: 'FINVECTORS', tag: 'BANKING' },
    { name: 'AETHER PLATFORM', tag: 'DEVTOOLS' },
  ];

  return (
    <section className="py-12 bg-[#F9FAFB] border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-wider text-[#6B7280] mb-8">
          Trusted for rigorous security testing and SOC 2 / ISO compliance by teams at
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 items-center">
          {partners.map((partner, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center justify-center p-4 rounded-lg bg-white border border-[#E5E7EB] hover:border-[#D1D5DB] transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.02)] group"
            >
              <div className="flex items-center gap-1.5 font-bold text-sm tracking-widest text-[#4B5563] group-hover:text-[#111827] transition-colors">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#9CA3AF] group-hover:bg-[#0051C3] transition-colors" />
                <span>{partner.name}</span>
              </div>
              <span className="text-[9px] font-mono tracking-widest text-[#9CA3AF] mt-1">
                {partner.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
