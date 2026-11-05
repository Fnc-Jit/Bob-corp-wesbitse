import React from 'react';
import { Badge } from '../ui/Badge';
import { LockIcon, ShieldIcon, CheckIcon, CpuIcon, LayersIcon } from '../ui/Icons';

export const SecuritySplit: React.FC = () => {
  const securityPillars = [
    {
      title: 'End-to-End Encryption',
      desc: 'All findings, logs, and reproduction scripts are encrypted in transit via TLS 1.3 and at rest with customer-specific AES-256 keys.',
      icon: 'lock',
    },
    {
      title: 'Strict Least-Privilege Access',
      desc: 'Testers operate solely with non-destructive, scoped credentials under documented Rules of Engagement. Zero credential persistence.',
      icon: 'shield',
    },
    {
      title: 'Per-Client Air-Gapped Workspaces',
      desc: 'Each engagement runs in ephemeral, isolated network sandboxes destroyed immediately following retest certification.',
      icon: 'layers',
    },
    {
      title: 'Abstracted AI Recon (Zero PII Ingestion)',
      desc: 'When AI-assisted surface mapping runs, all customer payload and customer PII data is stripped. Only structural syntax is processed.',
      icon: 'cpu',
    },
  ];

  return (
    <section id="data-privacy" className="py-20 bg-white border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Visual Architecture Diagram (SVG/CSS only) */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-6 sm:p-8 shadow-sm relative overflow-hidden">
              <div className="flex items-center justify-between pb-6 border-b border-[#E5E7EB]">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded bg-[#0051C3] text-white flex items-center justify-center">
                    <LockIcon size={14} />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#111827]">Per-Client Isolation Architecture</div>
                    <div className="text-[10px] text-[#6B7280]">Ephemeral Testing Sandbox</div>
                  </div>
                </div>
                <Badge variant="success" size="sm">
                  Air-Gapped
                </Badge>
              </div>

              {/* Visual Topology Diagram */}
              <div className="py-6 space-y-4">
                <div className="p-3.5 bg-white rounded-lg border border-[#E5E7EB] shadow-xs flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    <div>
                      <div className="text-xs font-semibold text-[#111827]">Client Infrastructure & API Targets</div>
                      <div className="text-[11px] text-[#6B7280]">Production / Staging Endpoints</div>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono text-[#0051C3] bg-[#E6F0FF] px-2 py-0.5 rounded">
                    Whitelisted BLR IP
                  </span>
                </div>

                <div className="flex justify-center">
                  <div className="flex flex-col items-center">
                    <div className="w-0.5 h-6 bg-[#0051C3]/40 dashed" />
                    <span className="text-[10px] font-mono text-[#6B7280] bg-white px-2 py-0.5 rounded border border-[#E5E7EB]">
                      TLS 1.3 Mutual Auth Channel
                    </span>
                    <div className="w-0.5 h-6 bg-[#0051C3]/40" />
                  </div>
                </div>

                <div className="p-4 bg-[#0B132B] text-white rounded-lg border border-[#1F2D52] shadow-md space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <ShieldIcon size={16} className="text-[#3B82F6]" />
                      <span className="text-xs font-bold font-mono">BOB-CORP ISOLATED RUNNER</span>
                    </div>
                    <span className="text-[10px] text-emerald-400 font-mono">AES-256-GCM</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[10px] font-mono text-gray-300">
                    <div className="bg-[#111B38] p-2 rounded border border-[#1F2D52]">
                      <div className="text-gray-500">Workspace ID</div>
                      <div className="text-[#93C5FD]">ws-bcorp-9481a</div>
                    </div>
                    <div className="bg-[#111B38] p-2 rounded border border-[#1F2D52]">
                      <div className="text-gray-500">Memory Scrubbing</div>
                      <div className="text-emerald-400">Post-Test Zeroed</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E5E7EB] flex items-center justify-between text-xs text-[#6B7280]">
                <span>Retention: Zero artifacts held post-attestation</span>
                <span className="font-semibold text-[#111827]">Mutual NDA Enforced</span>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative & Technical Security Guarantees */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <Badge variant="info" size="sm" className="mb-2">
                Confidentiality & Data Protection
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#111827]">
                Your data stays yours. Period.
              </h2>
              <p className="mt-3 text-base text-[#4B5563] leading-relaxed">
                We believe offensive security testing must never compromise defensive integrity. Our entire Bengaluru testing lab is built with cryptographic isolation, strict data segregation, and absolute respect for proprietary code.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              {securityPillars.map((pillar, idx) => (
                <div key={idx} className="flex items-start gap-3.5">
                  <div className="p-1.5 rounded-md bg-[#E6F0FF] text-[#0051C3] shrink-0 mt-1">
                    <CheckIcon size={14} />
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-[#111827]">
                      {pillar.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed mt-0.5">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#6B7280] bg-[#F3F4F6] px-3 py-1.5 rounded-md">
                <span>Safe Harbor Clause Included in every standard Master Services Agreement (MSA)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
