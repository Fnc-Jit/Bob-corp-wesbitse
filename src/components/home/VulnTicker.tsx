import React from 'react';

const VULNERABILITIES = [
  'SQLI',
  'XSS',
  'IDOR',
  'SSRF',
  'RCE',
  'AUTH BYPASS',
  'MISCONFIG',
  'INFO DISCLOSURE',
];

export const VulnTicker: React.FC = () => {
  const row = [...VULNERABILITIES, ...VULNERABILITIES];
  return (
    <div aria-hidden="true" className="overflow-hidden border-t border-[#1F2B45] bg-[#0B1220]">
      <div className="animate-marquee flex w-max items-center whitespace-nowrap py-4 font-mono text-xs tracking-[0.16em]">
        {row.map((v, i) => (
          <span key={i} className="flex items-center">
            <span className="px-1.5 text-[#9FB3C8]">{v}</span>
            <span className="px-3 text-emerald-400">×</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default VulnTicker;
