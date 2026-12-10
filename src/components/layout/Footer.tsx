import React from 'react';
import { MapPinIcon } from '../ui/Icons';
import { PageRoute } from '../../types';

export interface FooterProps {
  onNavigate: (page: PageRoute, targetId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#0B1220] text-white border-t border-[#1F2B45] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Columns */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-12 pb-12 border-b border-[#1F2B45]">
          {/* Brand & Blurb Column */}
          <div className="col-span-2 space-y-4">
            <div className="flex items-center">
              <img
                src="/logo.png"
                alt="Kasaat"
                className="h-9 w-auto object-contain"
              />
            </div>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Manual-led penetration testing and complete vulnerability analysis for web applications, APIs, cloud, and networks. Transparent domain-based pricing from Bengaluru.
            </p>

            <div className="pt-2 flex items-center gap-2 text-xs text-slate-400">
              <MapPinIcon size={16} className="text-[#34D399] shrink-0" />
              <span>Bengaluru, Karnataka, India</span>
            </div>
          </div>

          {/* Column 1: Services */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-4">
              Services
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-white transition-colors text-left">
                  Complete Vulnerability Analysis
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-white transition-colors text-left">
                  Web App Pentesting
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-white transition-colors text-left">
                  API Security Testing
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-white transition-colors text-left">
                  Cloud Infrastructure Review
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-white transition-colors text-left">
                  Network Pentesting
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-white transition-colors text-left">
                  Continuous Assessment & Red Team
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: Company */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-white transition-colors text-left">
                  About Kasaat
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('methodology')} className="hover:text-white transition-colors text-left">
                  Methodology
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-white transition-colors text-left">
                  Our Security Team
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('pricing')} className="hover:text-white transition-colors text-left">
                  Engagement Models
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors text-left">
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Resources & Legal */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-4">
              Resources & Legal
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <button onClick={() => onNavigate('pricing')} className="hover:text-white transition-colors text-left">
                  Pricing
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('home', 'compliance')} className="hover:text-white transition-colors text-left">
                  Standards We Test Against
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('home', 'workflow')} className="hover:text-white transition-colors text-left">
                  Engagement Lifecycle
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('home', 'faq')} className="hover:text-white transition-colors text-left">
                  Engagement FAQ
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('home', 'data-privacy')} className="hover:text-white transition-colors text-left">
                  Data Protection & NDA Policy
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors text-left">
                  Request Scoping Call
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright and Standards */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} Kasaat. All rights reserved.
          </div>
          <div className="flex items-center flex-wrap justify-center gap-4 sm:gap-6">
            <span>Bengaluru · Karnataka · India</span>
            <span>•</span>
            <span className="text-slate-400">Penetration Testing & Vulnerability Analysis</span>
            <span>•</span>
            <button
              onClick={() => onNavigate('home', 'data-privacy')}
              className="text-slate-400 hover:text-white transition-colors"
            >
              Data Handling
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
