import React from 'react';
import { Button } from '../ui/Button';

export interface HeroProps {
  onBookPentest: () => void;
  onSeeHowWeWork: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBookPentest, onSeeHowWeWork }) => {
  return (
    <section className="relative bg-[#F8FAFC]">
      <div className="grid lg:grid-cols-2">
        {/* ---------- LEFT: illustration panel ---------- */}
        <div className="relative h-[420px] overflow-hidden bg-[#0B1220] sm:h-[520px] lg:h-[760px]">
          <img
            src="/astronaut.png"
            alt="Astronaut holding a glowing wireframe globe on a string, with bugs orbiting it"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          {/* readability scrim */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(11,18,32,0.5) 0%, rgba(11,18,32,0) 24%, rgba(11,18,32,0) 46%, rgba(11,18,32,0.72) 70%, rgba(11,18,32,0.97) 100%)',
            }}
          />

          {/* floating scope words */}
          <span className="absolute left-11 top-9 z-10 hidden items-center gap-2.5 font-mono text-[11px] tracking-[0.24em] text-[#E6F4EC] sm:flex">
            <i className="h-[7px] w-[7px] rotate-45 border-[1.5px] border-emerald-400" aria-hidden="true" />
            WEB APPS
          </span>
          <span className="absolute right-11 top-[108px] z-10 hidden items-center gap-2.5 font-mono text-[11px] tracking-[0.24em] text-[#E6F4EC] sm:flex">
            APIS
            <i className="h-[7px] w-[7px] rotate-45 border-[1.5px] border-emerald-400" aria-hidden="true" />
          </span>
          <span className="absolute left-10 top-[47%] z-10 hidden items-center gap-2.5 font-mono text-[11px] tracking-[0.24em] text-[#E6F4EC] sm:flex">
            <i className="h-[7px] w-[7px] rotate-45 border-[1.5px] border-emerald-400" aria-hidden="true" />
            CLOUD
          </span>
          <span className="absolute right-10 top-[35%] z-10 hidden items-center gap-2.5 font-mono text-[11px] tracking-[0.24em] text-[#E6F4EC] sm:flex">
            NETWORKS
            <i className="h-[7px] w-[7px] rotate-45 border-[1.5px] border-emerald-400" aria-hidden="true" />
          </span>

          {/* tagline */}
          <div
            className="absolute inset-x-8 bottom-8 z-10 font-display text-3xl font-bold leading-[1.14] tracking-tight text-white sm:inset-x-11 sm:bottom-10 sm:text-4xl"
            style={{ textShadow: '0 2px 26px rgba(11,18,32,0.85)' }}
          >
            When nothing goes right...<br />
            <span className="text-emerald-400">GO TEST.</span>
          </div>
        </div>

        {/* ---------- RIGHT: content panel ---------- */}
        <div className="relative flex flex-col justify-center px-6 py-16 sm:px-12 lg:min-h-[760px] lg:px-24">
          {/* rotating badge (decorative) */}
          <div className="absolute right-6 top-6 hidden h-32 w-32 md:block lg:right-10 lg:top-8" aria-hidden="true">
            <div className="absolute inset-2 rounded-full border border-dashed border-[#C6D2E2]" />
            <svg viewBox="0 0 128 128" className="h-full w-full animate-spin-slow">
              <defs>
                <path id="kasaat-badge-circle" d="M64,64 m-50,0 a50,50 0 1,1 100,0 a50,50 0 1,1 -100,0" />
              </defs>
              <text fontSize="10.5" letterSpacing="3" fill="#0B1220" className="font-mono">
                <textPath href="#kasaat-badge-circle">OFFENSIVE SECURITY • BENGALURU •</textPath>
              </text>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center font-mono text-xl font-bold text-[#0B1220]">
              $_
            </div>
          </div>

          <p className="font-mono text-[11.5px] tracking-[0.18em] text-emerald-700">
            THE ATTACKERS ARE ALREADY LOOKING. WE ARE TOO.
          </p>

          <h1 className="mt-6 font-display text-6xl font-bold leading-none tracking-[-0.035em] text-[#0B1220] sm:text-7xl lg:text-[112px]">
            <span className="sr-only">Kasaat — manual penetration testing for web applications, APIs and cloud</span>
            KASAAT<span className="text-emerald-600">.</span>
          </h1>

          <p className="mt-6 max-w-[460px] text-base leading-[1.75] text-slate-600 sm:text-[16.5px]">
            We break into your web applications, APIs and cloud — with written authorization,
            in isolated environments, and only verified findings in your report.
            Based in Bengaluru, testing for teams anywhere.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <Button variant="primary" size="lg" iconRight onClick={onBookPentest} className="group">
              Book a pentest
            </Button>
            <Button variant="secondary" size="lg" onClick={onSeeHowWeWork}>
              See how we work
            </Button>
          </div>

          <div className="mt-8 rounded-md border border-dashed border-[#A9BACF] px-4 py-3 font-mono text-[11.5px] tracking-wide text-[#33415C]">
            FROM ₹40,000 / DOMAIN · +₹10,000 PER SUBDOMAIN
          </div>
          <p className="mt-3.5 font-mono text-[10.5px] tracking-[0.16em] text-slate-500">
            MORE THAN 5 SUBDOMAINS → CONTACT US · FREE RETEST INCLUDED
          </p>

          {/* vertical sticker (decorative) */}
          <div
            className="absolute right-0 top-1/2 hidden -translate-y-1/2 rounded-l-lg bg-[#0B1220] pl-3 pr-4 py-5 lg:flex lg:items-center lg:justify-center"
            aria-hidden="true"
          >
            <span
              className="block font-mono text-[10.5px] leading-none tracking-[0.26em] text-white"
              style={{ writingMode: 'vertical-rl' }}
            >
              EVERY FINDING <b className="text-emerald-400">PROVEN</b>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
