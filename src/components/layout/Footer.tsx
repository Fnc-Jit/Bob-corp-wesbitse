import React from 'react';
import { ShieldIcon, MapPinIcon } from '../ui/Icons';
import { PageRoute } from '../../types';

export interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#0B132B] text-white border-t border-[#1F2D52] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Columns */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-12 pb-12 border-b border-[#1F2D52]">
          {/* Brand & Blurb Column */}
          <div className="col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#0051C3] flex items-center justify-center text-white">
                <ShieldIcon size={20} />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                Bob<span className="text-[#3B82F6]">Corp</span>
              </span>
            </div>
            <p className="text-sm text-gray-400 max-w-sm leading-relaxed">
              Offensive security engineered for speed and precision. Delivering rigorous manual pentesting, cloud reviews, and AI-assisted recon with human validation from Bengaluru to global enterprises.
            </p>

            <div className="pt-2 flex items-center gap-2 text-xs text-gray-400">
              <MapPinIcon size={16} className="text-[#3B82F6] shrink-0" />
              <span>Indiranagar, Bengaluru, Karnataka 560038, India</span>
            </div>

            {/* Cloudflare-style Operational Status Indicator */}
            <div className="pt-3">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#111B38] border border-[#1F2D52] text-xs text-gray-300">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="font-medium text-emerald-400">Security Operations Active</span>
                <span className="text-gray-500">•</span>
                <span className="text-gray-400">All systems operational</span>
              </div>
            </div>
          </div>

          {/* Column 1: Services */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-300 mb-4">
              Services
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-white transition-colors">
                  Web App Pentesting
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-white transition-colors">
                  API Security Testing
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-white transition-colors">
                  Cloud Infrastructure Review
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-white transition-colors">
                  Network Pentesting
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-white transition-colors">
                  Continuous Recon (ASM)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-white transition-colors">
                  Red Team Exercises
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: Company */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-300 mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-white transition-colors">
                  About Bob Corp
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-white transition-colors">
                  Bengaluru Security Lab
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-white transition-colors">
                  Leadership & Researchers
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('pricing')} className="hover:text-white transition-colors">
                  Engagement Models
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors">
                  Careers & Fellowships
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors">
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Resources & Compliance */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-300 mb-4">
              Resources & Legal
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li>
                <a href="#compliance" className="hover:text-white transition-colors">
                  SOC 2 & ISO 27001 Alignment
                </a>
              </li>
              <li>
                <a href="#workflow" className="hover:text-white transition-colors">
                  Testing Methodology
                </a>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors">
                  Sample Pentest Report
                </button>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  Engagement FAQ
                </a>
              </li>
              <li>
                <a href="#data-privacy" className="hover:text-white transition-colors">
                  Data Isolation & NDA Policy
                </a>
              </li>
              <li>
                <a href="#data-privacy" className="hover:text-white transition-colors">
                  Responsible Disclosure
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright and Standards */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <div>
            © {new Date().getFullYear()} Bob Corp Technologies Pvt. Ltd. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <span>Bengaluru · Karnataka · India</span>
            <span>•</span>
            <span className="text-gray-400">Offensive Security, Built for Speed</span>
            <span>•</span>
            <a href="#data-privacy" className="text-gray-400 hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#data-privacy" className="text-gray-400 hover:text-white transition-colors">
              Terms of Engagement
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
