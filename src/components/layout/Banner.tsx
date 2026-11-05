import React, { useState } from 'react';
import { ArrowRightIcon, XIcon, ZapIcon } from '../ui/Icons';

export interface BannerProps {
  onLearnMore?: () => void;
}

export const Banner: React.FC<BannerProps> = ({ onLearnMore }) => {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <aside aria-label="Announcement" className="bg-[#0B132B] text-white border-b border-[#1F2D52] text-xs sm:text-sm py-2.5 px-4 relative z-40">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex-1 flex items-center justify-center gap-2 text-center flex-wrap">
          <span className="inline-flex items-center gap-1 bg-[#0051C3] text-white px-2 py-0.5 rounded text-[11px] font-semibold uppercase tracking-wider">
            <ZapIcon size={12} />
            New
          </span>
          <span className="text-gray-200">
            AI-assisted attack surface scanning with human-verified triage is now live.
          </span>
          <button
            onClick={onLearnMore}
            className="inline-flex items-center gap-1 text-[#93C5FD] hover:text-white font-medium underline-offset-4 hover:underline ml-1"
          >
            <span>Learn more</span>
            <ArrowRightIcon size={14} />
          </button>
        </div>

        <button
          onClick={() => setDismissed(true)}
          className="text-gray-400 hover:text-white p-1 rounded transition-colors focus:outline-none focus:ring-1 focus:ring-white"
          aria-label="Dismiss announcement"
        >
          <XIcon size={16} />
        </button>
      </div>
    </aside>
  );
};
