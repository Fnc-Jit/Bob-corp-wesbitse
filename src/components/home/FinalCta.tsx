import React from 'react';
import { Button } from '../ui/Button';

export interface FinalCtaProps {
  onBookPentest: () => void;
  onContactSales: () => void;
}

export const FinalCta: React.FC<FinalCtaProps> = ({ onBookPentest, onContactSales }) => {
  return (
    <section className="bg-[#0B1220] text-white py-20 relative overflow-hidden">
      {/* Decorative background grid subtle overlay */}
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#34D399 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-mono uppercase tracking-wider text-slate-300">
              Now booking engagements
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Find the gaps before attackers do.
          </h2>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Get a clear vulnerability analysis report with verified reproduction steps and practical fixes. Free retest included after you patch.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              variant="primary"
              size="lg"
              iconRight
              onClick={onBookPentest}
              className="w-full sm:w-auto"
            >
              Book a pentest
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={onContactSales}
              className="w-full sm:w-auto text-white border-slate-400 hover:bg-white/10 hover:text-white"
            >
              Talk to our team
            </Button>
          </div>

          <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
            <span>✓ Transparent pricing from ₹40,000</span>
            <span>✓ Free retest after fixes</span>
            <span>✓ Based in Bengaluru</span>
          </div>
        </div>
      </div>
    </section>
  );
};
