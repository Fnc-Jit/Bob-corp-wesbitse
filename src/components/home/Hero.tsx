import React, { useState, useEffect } from 'react';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { ShieldIcon, ArrowRightIcon, TerminalIcon, CheckIcon, ActivityIcon, ZapIcon } from '../ui/Icons';

export interface HeroProps {
  onBookPentest: () => void;
  onExploreServices: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBookPentest, onExploreServices }) => {
  const [activeScanIndex, setActiveScanIndex] = useState(0);

  const scanLogs = [
    { target: 'api.enterprise-mesh.internal', port: '443/TCP', status: 'BOLA detected in /v2/org/{id}/export', sev: 'Critical' },
    { target: 'auth.cloud-k8s.infra', port: '6443/TCP', status: 'IMDSv2 hop bypass candidate verified', sev: 'High' },
    { target: 'sso.identity-gateway.net', port: '8443/TCP', status: 'OAuth state parameter CSRF confirmed', sev: 'High' },
    { target: 'billing-db-replica.vpc', port: '5432/TCP', status: 'Database port exposed to perimeter CIDR', sev: 'Medium' },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveScanIndex((prev) => (prev + 1) % scanLogs.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [scanLogs.length]);

  return (
    <section className="relative overflow-hidden bg-white pt-12 pb-20 lg:pt-20 lg:pb-28 border-b border-[#E5E7EB]">
      {/* Subtle background grid pattern reminiscent of Cloudflare's network backdrop */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#0051C3 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headlines & Action CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2">
              <Badge variant="info" size="md">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0051C3]" />
                Offensive Security · Bengaluru Lab
              </Badge>
              <span className="text-xs text-[#6B7280]">SOC 2 & ISO 27001 Aligned</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#111827] leading-[1.08]">
              Offensive security,{' '}
              <span className="text-[#0051C3] underline decoration-[#0051C3]/30 decoration-wavy">
                built for speed.
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-[#4B5563] font-normal leading-relaxed max-w-2xl">
              Penetration testing and continuous security validation for modern businesses. Combining AI-assisted attack surface recon with senior, human-led manual exploit validation. No false positives. No noise.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <Button
                variant="primary"
                size="lg"
                iconRight
                onClick={onBookPentest}
                className="group"
              >
                Book a pentest
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={onExploreServices}
              >
                Explore services
              </Button>
            </div>

            {/* Micro Trust Bullets */}
            <div className="pt-4 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-[#4B5563]">
              <div className="flex items-center gap-1.5">
                <CheckIcon size={16} className="text-[#0051C3]" />
                <span>Zero false positives guaranteed</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckIcon size={16} className="text-[#0051C3]" />
                <span>Free 30-day remediation retest</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckIcon size={16} className="text-[#0051C3]" />
                <span>Mutual NDA & signed safe harbor</span>
              </div>
            </div>
          </div>

          {/* Right Column: Abstract Security Terminal & Scan Visual (SVG/CSS only) */}
          <div className="lg:col-span-5">
            <div className="relative rounded-xl border border-[#1F2D52] bg-[#0B132B] text-white shadow-2xl overflow-hidden">
              {/* Terminal Window Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-[#111B38] border-b border-[#1F2D52]">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#EF4444]/80" />
                  <div className="w-3 h-3 rounded-full bg-[#F59E0B]/80" />
                  <div className="w-3 h-3 rounded-full bg-[#10B981]/80" />
                  <span className="text-xs font-mono text-gray-400 ml-2">
                    bobcorp-recon-engine v2.6.4
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-[11px] font-mono text-emerald-400">ACTIVE ENGINE</span>
                </div>
              </div>

              {/* Terminal Body */}
              <div className="p-5 font-mono text-xs space-y-4">
                <div className="text-gray-400">
                  <span className="text-[#60A5FA]">root@blr-lab:~#</span> bobcorp scan --target staging-cluster.env --depth full --human-triage
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px] bg-[#070D1F] p-2.5 rounded border border-[#1F2D52]/60">
                  <div>
                    <span className="text-gray-500">Methodology:</span>{' '}
                    <span className="text-gray-200">OWASP ASVS 4.0</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Operator:</span>{' '}
                    <span className="text-[#93C5FD]">OSCP #84912</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Telemetry:</span>{' '}
                    <span className="text-emerald-400">Isolated Sandbox</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Scope Status:</span>{' '}
                    <span className="text-emerald-400">100% Authorized</span>
                  </div>
                </div>

                {/* Live Scan Findings Ticker */}
                <div className="space-y-2 pt-1">
                  <div className="text-[11px] uppercase tracking-wider text-gray-500 font-semibold flex items-center justify-between">
                    <span>Active Exploit Chaining</span>
                    <span>Verified PoCs</span>
                  </div>

                  {scanLogs.map((log, index) => {
                    const isCurrent = activeScanIndex === index;
                    return (
                      <div
                        key={index}
                        className={`p-2.5 rounded transition-all duration-300 border ${
                          isCurrent
                            ? 'bg-[#132247] border-[#3B82F6] text-white shadow-md'
                            : 'bg-[#0B132B] border-[#1F2D52]/50 text-gray-400 opacity-60'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-semibold text-gray-200 truncate max-w-[190px]">
                            {log.target}
                          </span>
                          <span
                            className={`text-[10px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wider ${
                              log.sev === 'Critical'
                                ? 'bg-red-950/80 text-red-300 border border-red-700/60'
                                : log.sev === 'High'
                                ? 'bg-amber-950/80 text-amber-300 border border-amber-700/60'
                                : 'bg-blue-950/80 text-blue-300 border border-blue-700/60'
                            }`}
                          >
                            {log.sev}
                          </span>
                        </div>
                        <div className="text-[11px] text-gray-300 truncate">
                          {log.status}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Terminal Footer Status Bar */}
                <div className="pt-2 border-t border-[#1F2D52] flex items-center justify-between text-[11px] text-gray-400">
                  <div className="flex items-center gap-1.5">
                    <ZapIcon size={12} className="text-[#60A5FA]" />
                    <span>AI surface discovery</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-400">
                    <CheckIcon size={12} />
                    <span>Manual verification locked</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
