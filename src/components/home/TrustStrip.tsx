import React from 'react';

export const TrustStrip: React.FC = () => {
  const standards = [
    { name: 'OWASP', tag: 'WEB & API' },
    { name: 'NIST', tag: 'SP 800-115' },
    { name: 'MITRE ATT&CK', tag: 'ADVERSARY MODEL' },
    { name: 'CIS BENCHMARKS', tag: 'CLOUD HARDENING' },
    { name: 'CVSS v3.1', tag: 'RISK SCORING' },
  ];

  return (
    <section className="py-12 bg-[#F8FAFC] border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-8">
          Standards and methodologies we test against
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 items-center">
          {standards.map((std, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center justify-center p-4 rounded-lg bg-white border border-[#E2E8F0] hover:border-[#CBD5E1] transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.02)] group"
            >
              <div className="flex items-center gap-1.5 font-bold text-sm tracking-widest text-[#475569] group-hover:text-[#0B1220] transition-colors text-center">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#94A3B8] group-hover:bg-[#047857] transition-colors shrink-0" />
                <span>{std.name}</span>
              </div>
              <span className="text-[9px] font-mono tracking-widest text-[#94A3B8] mt-1">
                {std.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
