import React, { useState } from 'react';
import { ArrowRightIcon, XIcon, ZapIcon } from '../ui/Icons';

export interface BannerProps {
  onLearnMore?: () => void;
}

export const Banner: React.FC<BannerProps> = ({ onLearnMore }) => {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <aside aria-label="Announcement" className="bg-[#0B1220] text-white border-b border-[#1F2B45] text-xs sm:text-sm py-2.5 px-4 relative z-40">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex-1 flex items-center justify-center gap-2 text-center flex-wrap">
          <span className="inline-flex items-center gap-1 bg-[#047857] text-white px-2 py-0.5 rounded text-[11px] font-semibold uppercase tracking-wider">
            <ZapIcon size={12} />
            New
          </span>
          <span className="text-slate-200">
            Transparent pricing: ₹40,000 for your base domain, ₹10,000 per additional subdomain.
          </span>
          <button
            onClick={onLearnMore}
            className="inline-flex items-center gap-1 text-[#6EE7B7] hover:text-white font-medium underline-offset-4 hover:underline ml-1"
          >
            <span>See pricing</span>
            <ArrowRightIcon size={14} />
          </button>
        </div>

        <button
          onClick={() => setDismissed(true)}
          className="text-slate-400 hover:text-white p-1 rounded transition-colors focus:outline-none focus:ring-1 focus:ring-white"
          aria-label="Dismiss announcement"
        >
          <XIcon size={16} />
        </button>
      </div>
    </aside>
  );
};
