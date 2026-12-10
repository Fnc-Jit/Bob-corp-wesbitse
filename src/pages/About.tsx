import React from 'react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { MapPinIcon, CheckIcon, TerminalIcon } from '../components/ui/Icons';
import { TEAM_MEMBERS } from '../data/mockData';

export interface AboutProps {
  onBookPentest: () => void;
  onContactSales: () => void;
}

export const About: React.FC<AboutProps> = ({ onBookPentest, onContactSales }) => {
  const values = [
    {
      title: 'Technical rigor over scanner output',
      desc: 'Tools find leads. People find vulnerabilities.',
    },
    {
      title: 'Zero noise',
      desc: 'If we cannot reproduce it, we do not report it.',
    },
    {
      title: 'Engineering empathy',
      desc: 'Every finding comes with a fix your developers can actually apply.',
    },
    {
      title: 'Responsible, safe testing',
      desc: 'We test only inside written scope and never put your service at risk.',
    },
  ];

  return (
    <div className="w-full bg-[#F8FAFC] min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* About Hero Header */}
        <div className="max-w-3xl mb-16">
          <Badge variant="info" size="md" className="mb-3">
            About Kasaat
          </Badge>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#0B1220]">
            Security testing that engineers respect
          </h1>
          <p className="mt-4 text-lg text-[#475569] leading-relaxed">
            Kasaat was founded in Bengaluru by a team of security practitioners and engineers who were tired of reports full of scanner noise. We built the firm around three ideas: test like an attacker, report like an engineer, and price in the open.
          </p>
          <div className="mt-4 flex items-center gap-2 text-sm text-[#047857] font-medium">
            <MapPinIcon size={18} />
            <span>Based in Bengaluru, Karnataka, India</span>
          </div>
        </div>

        {/* Origin & Philosophy Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20 items-center">
          <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-2xl border border-[#E2E8F0] shadow-xs space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1220]">
              Why we built Kasaat
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Too many security engagements hand engineering teams hundreds of pages of unverified automated scanner output. Developers waste days triaging false positives while real business-logic flaws go unnoticed.
            </p>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              At Kasaat, automated discovery is only the starting point. We verify every finding manually with a safe proof-of-concept, write actionable fixes tailored to your stack, and re-test after you patch.
            </p>
            <div className="pt-2 grid grid-cols-2 gap-4 border-t border-[#F1F5F9]">
              <div>
                <div className="text-2xl font-bold text-[#047857]">100%</div>
                <div className="text-xs text-[#64748B]">Every finding verified by a person</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-[#047857]">1 Day</div>
                <div className="text-xs text-[#64748B]">Scoping response within 1 business day</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#0B1220] text-white p-8 rounded-2xl border border-[#1F2B45] shadow-xl space-y-6">
            <div className="flex items-center gap-2 text-xs font-mono text-[#6EE7B7]">
              <TerminalIcon size={16} />
              <span>BENGALURU SECURITY PRACTICE</span>
            </div>
            <h3 className="text-xl font-bold text-white">
              How we work with your team
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Operating from Bengaluru allows us to work closely with high-growth engineering teams in India and across global timezones, communicating directly in Slack or Teams during active testing.
            </p>
            <div className="space-y-2 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <CheckIcon size={14} className="text-emerald-400" />
                <span>Direct access to the tester who found the issue</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckIcon size={14} className="text-emerald-400" />
                <span>Transparent domain-based pricing up front</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckIcon size={14} className="text-emerald-400" />
                <span>Mutual NDA and written scope before testing begins</span>
              </div>
            </div>
          </div>
        </div>

        {/* Core Values Section */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Badge variant="neutral" size="sm" className="mb-2">
              Our Principles
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight text-[#0B1220]">
              The standard we hold ourselves to
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((v, idx) => (
              <Card key={idx} variant="default" className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-md bg-[#ECFDF5] text-[#047857] flex items-center justify-center font-bold text-sm">
                    0{idx + 1}
                  </div>
                  <h3 className="text-lg font-bold text-[#0B1220]">
                    {v.title}
                  </h3>
                </div>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {v.desc}
                </p>
              </Card>
            ))}
          </div>
        </div>

        {/* Our Team Section (Role-Based Practice Areas) */}
        <div className="mb-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <Badge variant="info" size="sm" className="mb-2">
                Our Team
              </Badge>
              <h2 className="text-3xl font-bold tracking-tight text-[#0B1220]">
                Specialised security practices
              </h2>
              <p className="mt-2 text-sm text-[#475569]">
                Dedicated practitioners across application, cloud, network, and threat research disciplines.
              </p>
            </div>
            <div className="text-xs font-mono text-[#64748B]">
              4 Core Practice Areas
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TEAM_MEMBERS.map((member, idx) => (
              <Card key={idx} variant="default" className="p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-full bg-[#ECFDF5] text-[#047857] font-bold text-base flex items-center justify-center">
                      0{idx + 1}
                    </div>
                    <Badge variant="neutral" size="sm" className="font-mono text-[10px]">
                      {member.credential}
                    </Badge>
                  </div>

                  <h3 className="text-lg font-bold text-[#0B1220]">
                    {member.name}
                  </h3>
                  <div className="text-xs font-semibold text-[#047857] mb-3">
                    {member.role}
                  </div>

                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mb-4">
                    {member.bio}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#F1F5F9]">
                  <div className="text-[10px] uppercase font-semibold text-[#64748B]">
                    Focus
                  </div>
                  <div className="text-xs font-medium text-[#0B1220]">
                    {member.specialization}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Bottom CTA Card */}
        <div className="rounded-2xl bg-white border border-[#E2E8F0] p-8 sm:p-12 text-center max-w-3xl mx-auto shadow-sm">
          <h3 className="text-2xl font-bold text-[#0B1220] mb-2">
            Work directly with Kasaat&apos;s security practitioners
          </h3>
          <p className="text-sm text-[#475569] mb-6 max-w-xl mx-auto">
            Schedule a confidential scoping call to review your base domain, subdomains, and testing timeline.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="primary" size="lg" onClick={onBookPentest}>
              Book a pentest
            </Button>
            <Button variant="secondary" size="lg" onClick={onContactSales}>
              Contact Kasaat
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
