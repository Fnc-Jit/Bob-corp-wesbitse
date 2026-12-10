import React from 'react';
import { Badge } from '../ui/Badge';
import { LockIcon, ShieldIcon, CheckIcon } from '../ui/Icons';

export const SecuritySplit: React.FC = () => {
  const securityPillars = [
    {
      title: 'End-to-End Encryption',
      desc: 'Data is encrypted in transit and at rest.',
      icon: 'lock',
    },
    {
      title: 'Strict Least-Privilege Access',
      desc: 'Only the testers assigned to your engagement can see your data.',
      icon: 'shield',
    },
    {
      title: 'Per-Client Isolated Workspaces',
      desc: 'Each client gets a separate workspace and folder. Nothing is shared between clients.',
      icon: 'layers',
    },
    {
      title: 'Abstracted AI Recon',
      desc: 'Where we use AI assistance, we feed it abstracted, de-identified data, never your raw client or personal data.',
      icon: 'cpu',
    },
  ];

  return (
    <section id="data-privacy" className="py-20 bg-white border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Visual Isolation Diagram */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-8 shadow-sm relative overflow-hidden">
              <div className="flex items-center justify-between pb-6 border-b border-[#E2E8F0]">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded bg-[#047857] text-white flex items-center justify-center">
                    <LockIcon size={14} />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#0B1220]">Per-Client Isolation Architecture</div>
                    <div className="text-[10px] text-[#64748B]">Separate Engagement Workspace</div>
                  </div>
                </div>
                <Badge variant="success" size="sm">
                  Isolated
                </Badge>
              </div>

              {/* Visual Topology Diagram */}
              <div className="py-6 space-y-4">
                <div className="p-3.5 bg-white rounded-lg border border-[#E2E8F0] shadow-xs flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    <div>
                      <div className="text-xs font-semibold text-[#0B1220]">Client Infrastructure &amp; API Targets</div>
                      <div className="text-[11px] text-[#64748B]">Production / Staging Endpoints</div>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono text-[#047857] bg-[#ECFDF5] px-2 py-0.5 rounded">
                    Written Scope Only
                  </span>
                </div>

                <div className="flex justify-center">
                  <div className="flex flex-col items-center">
                    <div className="w-0.5 h-6 bg-[#047857]/40" />
                    <span className="text-[10px] font-mono text-[#64748B] bg-white px-2 py-0.5 rounded border border-[#E2E8F0]">
                      Encrypted Transfer &amp; Storage
                    </span>
                    <div className="w-0.5 h-6 bg-[#047857]/40" />
                  </div>
                </div>

                <div className="p-4 bg-[#0B1220] text-white rounded-lg border border-[#1F2B45] shadow-md space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <ShieldIcon size={16} className="text-[#34D399]" />
                      <span className="text-xs font-bold font-mono">KASAAT ISOLATED RUNNER</span>
                    </div>
                    <span className="text-[10px] text-emerald-400 font-mono">DEDICATED WORKSPACE</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[10px] font-mono text-slate-300">
                    <div className="bg-[#111A2E] p-2 rounded border border-[#1F2B45]">
                      <div className="text-slate-500">Workspace ID</div>
                      <div className="text-[#6EE7B7]">ws-kasaat-xxxxx</div>
                    </div>
                    <div className="bg-[#111A2E] p-2 rounded border border-[#1F2B45]">
                      <div className="text-slate-500">Access Control</div>
                      <div className="text-emerald-400">Assigned Testers Only</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E2E8F0] flex items-center justify-between text-xs text-[#64748B] flex-wrap gap-2">
                <span>Retention: Deleted when engagement ends</span>
                <span className="font-semibold text-[#0B1220]">Mutual NDA Enforced</span>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative & Technical Security Guarantees */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <Badge variant="info" size="sm" className="mb-2">
                Confidentiality &amp; Data Protection
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1220]">
                Your data stays yours. Period.
              </h2>
              <p className="mt-3 text-base text-[#475569] leading-relaxed">
                You are trusting us with access to your systems. We treat your data as if it were ours to lose: encrypted, access-limited, and deleted when the engagement ends.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              {securityPillars.map((pillar, idx) => (
                <div key={idx} className="flex items-start gap-3.5">
                  <div className="p-1.5 rounded-md bg-[#ECFDF5] text-[#047857] shrink-0 mt-1">
                    <CheckIcon size={14} />
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-[#0B1220]">
                      {pillar.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mt-0.5">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#64748B] bg-[#F1F5F9] px-3 py-1.5 rounded-md">
                <span>Mutual NDA and written scope authorization signed before testing starts</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
