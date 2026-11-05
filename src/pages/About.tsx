import React from 'react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { ShieldIcon, MapPinIcon, CheckIcon, UsersIcon, TerminalIcon } from '../components/ui/Icons';
import { TEAM_MEMBERS } from '../data/mockData';

export interface AboutProps {
  onBookPentest: () => void;
  onContactSales: () => void;
}

export const About: React.FC<AboutProps> = ({ onBookPentest, onContactSales }) => {
  const values = [
    {
      title: 'Technical Rigor Over Scanner Output',
      desc: 'Anyone can run an automated scanner. We build our reputation on deep manual exploit chaining, discovering nuanced authorization bugs and race conditions machines miss.',
    },
    {
      title: 'Zero Noise, Zero False Positives',
      desc: 'Engineering time is precious. If an issue is reported by Bob Corp, it has been manually verified with a working reproduction script. No guesswork for your developers.',
    },
    {
      title: 'Engineering Empathy',
      desc: 'Security should accelerate engineering velocity, not paralyze it. We write realistic remediation recommendations with code-level patches tailored to modern stacks.',
    },
    {
      title: 'Responsible & Safe Harbor Testing',
      desc: 'We operate strictly under mutual non-disclosure, isolated sandboxes, and safe harbor terms. We protect your customers and confidential infrastructure as if it were our own.',
    },
  ];

  return (
    <div className="w-full bg-[#F9FAFB] min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* About Hero Header */}
        <div className="max-w-3xl mb-16">
          <Badge variant="info" size="md" className="mb-3">
            About Bob Corp
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#111827]">
            Offensive security, engineered from Bengaluru for global impact.
          </h1>
          <p className="mt-4 text-lg text-[#4B5563] leading-relaxed">
            Founded by veteran security researchers and red team operators, Bob Corp was created with a clear mission: eliminate the noise in traditional security consulting and deliver high-velocity, evidence-backed penetration testing that protects real businesses.
          </p>
          <div className="mt-4 flex items-center gap-2 text-sm text-[#0051C3] font-medium">
            <MapPinIcon size={18} />
            <span>HQ & Advanced Security Research Lab · Indiranagar, Bengaluru, India</span>
          </div>
        </div>

        {/* Origin & Philosophy Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20 items-center">
          <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-2xl border border-[#E5E7EB] shadow-xs space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#111827]">
              The Bob Corp Story
            </h2>
            <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
              For years, enterprises and fast-growing tech companies have received 300-page automated PDF reports filled with false positives, generic CVSS ratings, and unhelpful advice. When auditors demanded a clean attestation letter, engineering teams scrambled.
            </p>
            <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
              We started Bob Corp in Bengaluru to change that paradigm. We built an AI-assisted reconnaissance pipeline to map the attack surface in minutes, while reserving 100% of human researcher time for offensive exploit chaining, business logic testing, and developer-level remediation support.
            </p>
            <div className="pt-2 grid grid-cols-2 gap-4 border-t border-[#F3F4F6]">
              <div>
                <div className="text-2xl font-bold text-[#0051C3]">100%</div>
                <div className="text-xs text-[#6B7280]">Manual exploit verification</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-[#0051C3]">24 hrs</div>
                <div className="text-xs text-[#6B7280]">Median scoping turnaround</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#0B132B] text-white p-8 rounded-2xl border border-[#1F2D52] shadow-xl space-y-6">
            <div className="flex items-center gap-2 text-xs font-mono text-[#93C5FD]">
              <TerminalIcon size={16} />
              <span>BENGALURU RESEARCH LAB PROTOCOL</span>
            </div>
            <h3 className="text-xl font-bold text-white">
              Why Bengaluru?
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              Bengaluru is the software and engineering capital of South Asia. Operating at the heart of Indiranagar allows our lab to collaborate directly with high-growth scaleups, unicorn engineering teams, and global enterprises building mission-critical tech.
            </p>
            <div className="space-y-2 text-xs text-gray-400">
              <div className="flex items-center gap-2">
                <CheckIcon size={14} className="text-emerald-400" />
                <span>On-site or remote red team simulations</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckIcon size={14} className="text-emerald-400" />
                <span>Immediate timezone alignment for APAC, EMEA & US</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckIcon size={14} className="text-emerald-400" />
                <span>CERT-In guidelines compliance alignment</span>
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
            <h2 className="text-3xl font-bold tracking-tight text-[#111827]">
              The standard we hold ourselves to
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((v, idx) => (
              <Card key={idx} variant="default" className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-md bg-[#E6F0FF] text-[#0051C3] flex items-center justify-center font-bold text-sm">
                    0{idx + 1}
                  </div>
                  <h3 className="text-lg font-bold text-[#111827]">
                    {v.title}
                  </h3>
                </div>
                <p className="text-sm text-[#4B5563] leading-relaxed">
                  {v.desc}
                </p>
              </Card>
            ))}
          </div>
        </div>

        {/* 5-Member Team Grid */}
        <div className="mb-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <Badge variant="info" size="sm" className="mb-2">
                Security Leadership & Researchers
              </Badge>
              <h2 className="text-3xl font-bold tracking-tight text-[#111827]">
                Meet the offensive engineers
              </h2>
              <p className="mt-2 text-sm text-[#4B5563]">
                OSCP, OSCE, OSWE, and CISSP-certified practitioners leading every test.
              </p>
            </div>
            <div className="text-xs font-mono text-[#6B7280]">
              5 Security Leaders
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TEAM_MEMBERS.map((member, idx) => (
              <Card key={idx} variant="default" className="p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-full bg-[#E6F0FF] text-[#0051C3] font-bold text-base flex items-center justify-center">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <Badge variant="neutral" size="sm" className="font-mono text-[10px]">
                      {member.credential}
                    </Badge>
                  </div>

                  <h3 className="text-lg font-bold text-[#111827]">
                    {member.name}
                  </h3>
                  <div className="text-xs font-semibold text-[#0051C3] mb-3">
                    {member.role}
                  </div>

                  <p className="text-xs text-[#4B5563] leading-relaxed mb-4">
                    {member.bio}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#F3F4F6]">
                  <div className="text-[10px] uppercase font-semibold text-[#6B7280]">
                    Specialization
                  </div>
                  <div className="text-xs font-medium text-[#111827]">
                    {member.specialization}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Bottom CTA Card */}
        <div className="rounded-2xl bg-white border border-[#E5E7EB] p-8 sm:p-12 text-center max-w-3xl mx-auto shadow-sm">
          <h3 className="text-2xl font-bold text-[#111827] mb-2">
            Work with India’s premier offensive security researchers
          </h3>
          <p className="text-sm text-[#4B5563] mb-6 max-w-xl mx-auto">
            Schedule a confidential scoping consultation with our technical leads to assess your application perimeter.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="primary" size="lg" onClick={onBookPentest}>
              Book a pentest
            </Button>
            <Button variant="secondary" size="lg" onClick={onContactSales}>
              Contact Bengaluru Lab
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
