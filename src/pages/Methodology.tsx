import React from 'react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { CheckIcon, XIcon, ShieldIcon } from '../components/ui/Icons';
import { METHODOLOGY_PHASES, WHAT_YOU_RECEIVE, WHAT_WE_DONT_DO } from '../data/mockData';

export interface MethodologyProps {
  onBookPentest: () => void;
  onNavigatePricing: () => void;
}

export const Methodology: React.FC<MethodologyProps> = ({
  onBookPentest,
  onNavigatePricing,
}) => {
  return (
    <div className="w-full bg-[#F8FAFC] min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Hero */}
        <div className="max-w-3xl mb-14">
          <Badge variant="info" size="md" className="mb-3">
            Complete Vulnerability Analysis
          </Badge>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#0B1220]">
            How we perform a complete vulnerability analysis
          </h1>
          <p className="mt-4 text-lg text-[#475569] leading-relaxed">
            A vulnerability scan tells you what a tool noticed. A vulnerability analysis tells you what is actually exploitable, how bad it is for your business, and what to fix first. Here is how every Kasaat engagement works, from the first call to the final retest.
          </p>
        </div>

        {/* 8-Phase Timeline */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-6 flex-wrap gap-2">
            <h2 className="text-2xl font-bold text-[#0B1220]">
              The eight phases
            </h2>
            <span className="text-xs font-mono text-[#64748B]">
              Phase 01 → Phase 08
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {METHODOLOGY_PHASES.map((phase) => (
              <Card key={phase.number} variant="default" className="p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-[#ECFDF5] text-[#047857]">
                      PHASE {phase.number}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-[#0B1220] mb-2">
                    {phase.title}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {phase.description}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* What You Receive & What We Don't Do */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <Card variant="default" className="p-8 space-y-5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-[#ECFDF5] text-[#047857] flex items-center justify-center">
                <CheckIcon size={18} />
              </div>
              <h2 className="text-2xl font-bold text-[#0B1220]">
                What you receive
              </h2>
            </div>
            <ul className="space-y-3">
              {WHAT_YOU_RECEIVE.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-[#334155]">
                  <div className="p-1 rounded bg-[#ECFDF5] text-[#047857] shrink-0 mt-0.5">
                    <CheckIcon size={14} />
                  </div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card variant="default" className="p-8 space-y-5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-[#F1F5F9] text-[#334155] flex items-center justify-center">
                <ShieldIcon size={18} />
              </div>
              <h2 className="text-2xl font-bold text-[#0B1220]">
                What we don&apos;t do
              </h2>
            </div>
            <ul className="space-y-3">
              {WHAT_WE_DONT_DO.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-[#334155]">
                  <div className="p-1 rounded bg-[#FEF2F2] text-[#DC2626] shrink-0 mt-0.5">
                    <XIcon size={14} />
                  </div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        {/* How Pricing Maps to This Process */}
        <div className="rounded-2xl bg-[#0B1220] text-white p-8 sm:p-12 border border-[#1F2B45] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <Badge variant="info" size="sm">
              Transparent Domain Pricing
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              How pricing maps to this process
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Each domain gets the full eight-phase analysis. The base domain is ₹40,000. Each additional subdomain you add to scope is ₹10,000, and receives the same phases. Need more than 5 additional subdomains? Contact us and we will scope it together.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full lg:w-auto">
            <Button variant="primary" size="lg" onClick={onBookPentest}>
              Book a pentest
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={onNavigatePricing}
              className="text-white border-slate-400 hover:bg-white/10 hover:text-white"
            >
              See domain pricing
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
