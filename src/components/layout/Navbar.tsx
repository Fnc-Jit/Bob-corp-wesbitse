import React, { useState, useEffect, useRef } from 'react';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import {
  ShieldIcon,
  ChevronDownIcon,
  MenuIcon,
  XIcon,
  ArrowRightIcon,
  IconResolver
} from '../ui/Icons';
import { NAVIGATION_DATA } from '../../data/mockData';
import { PageRoute } from '../../types';

export interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, targetId?: string) => void;
  onOpenBookPentest: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  onOpenBookPentest,
}) => {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpandedSection, setMobileExpandedSection] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  // Close menus on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Track scroll state for subtle border elevation
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setActiveMenu(null);
    setMobileMenuOpen(false);

    if (href.startsWith('#')) {
      const target = href.replace('#', '');
      if (target === 'services') onNavigate('services');
      else if (target === 'pricing') onNavigate('pricing');
      else if (target === 'about') onNavigate('about');
      else if (target === 'contact') onNavigate('contact');
      else onNavigate('home', target);
    }
  };

  const navKeys = ['services', 'solutions', 'resources', 'company'];

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-40 w-full bg-white transition-all duration-200 ${
        isScrolled ? 'border-b border-[#E5E7EB] shadow-[0_1px_4px_rgba(0,0,0,0.05)]' : 'border-b border-[#E5E7EB]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Brand Logo */}
          <button
            onClick={() => {
              onNavigate('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0051C3] rounded-md px-1 py-0.5 group"
          >
            <div className="w-8 h-8 rounded-lg bg-[#0051C3] flex items-center justify-center text-white shadow-sm transition-transform group-hover:scale-105">
              <ShieldIcon size={20} />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold tracking-tight text-[#111827] leading-none">
                Bob<span className="text-[#0051C3]">Corp</span>
              </span>
              <span className="text-[10px] font-mono tracking-wider text-[#6B7280] uppercase mt-0.5">
                Bengaluru Security
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links with Mega Menu */}
          <nav className="hidden lg:flex items-center gap-1">
            {navKeys.map((key) => {
              const section = NAVIGATION_DATA[key];
              const isOpen = activeMenu === key;

              return (
                <div
                  key={key}
                  className="relative"
                  onMouseEnter={() => setActiveMenu(key)}
                  onMouseLeave={() => setActiveMenu(null)}
                >
                  <button
                    onClick={() => setActiveMenu(isOpen ? null : key)}
                    aria-expanded={isOpen}
                    className={`flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-md transition-colors ${
                      isOpen
                        ? 'text-[#0051C3] bg-[#E6F0FF]/50'
                        : 'text-[#374151] hover:text-[#111827] hover:bg-[#F9FAFB]'
                    }`}
                  >
                    <span>{section.title}</span>
                    <ChevronDownIcon
                      size={14}
                      className={`transition-transform duration-200 text-[#6B7280] ${
                        isOpen ? 'rotate-180 text-[#0051C3]' : ''
                      }`}
                    />
                  </button>

                  {/* Mega Menu Dropdown */}
                  {isOpen && (
                    <div
                      className="absolute top-full left-0 pt-2 w-[680px] -translate-x-12 animate-fade-up z-50"
                      role="menu"
                    >
                      <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-2xl p-6 grid grid-cols-12 gap-6 overflow-hidden">
                        {/* Links Column */}
                        <div className={section.featured ? 'col-span-8' : 'col-span-12'}>
                          <div className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider mb-3">
                            {section.title} Offerings
                          </div>
                          <div className="grid grid-cols-2 gap-3">
                            {section.items.map((item, idx) => (
                              <a
                                key={idx}
                                href={item.href}
                                onClick={(e) => {
                                  e.preventDefault();
                                  handleLinkClick(item.href);
                                }}
                                className="group flex items-start gap-3 p-2.5 rounded-lg transition-colors hover:bg-[#F9FAFB] border border-transparent hover:border-[#E5E7EB]"
                              >
                                <div className="p-2 rounded-md bg-[#F3F4F6] text-[#0051C3] group-hover:bg-[#E6F0FF] transition-colors shrink-0 mt-0.5">
                                  <IconResolver name={item.iconName} size={16} />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-sm font-semibold text-[#111827] group-hover:text-[#0051C3] transition-colors truncate">
                                      {item.title}
                                    </span>
                                    {item.badge && (
                                      <Badge variant="info" size="sm">
                                        {item.badge}
                                      </Badge>
                                    )}
                                  </div>
                                  <p className="text-xs text-[#6B7280] line-clamp-2 mt-0.5 leading-relaxed">
                                    {item.description}
                                  </p>
                                </div>
                              </a>
                            ))}
                          </div>
                        </div>

                        {/* Optional Featured Column (Cloudflare style) */}
                        {section.featured && (
                          <div className="col-span-4 bg-[#F9FAFB] -my-6 -mr-6 p-6 border-l border-[#E5E7EB] flex flex-col justify-between">
                            <div>
                              <Badge variant="neutral" size="sm" className="mb-2">
                                Spotlight
                              </Badge>
                              <h4 className="text-sm font-bold text-[#111827] mb-1.5">
                                {section.featured.title}
                              </h4>
                              <p className="text-xs text-[#4B5563] leading-relaxed mb-4">
                                {section.featured.description}
                              </p>
                            </div>
                            <button
                              onClick={() => handleLinkClick(section.featured!.href)}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0051C3] hover:underline"
                            >
                              <span>{section.featured.linkText}</span>
                              <ArrowRightIcon size={12} />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Direct Page Links */}
            <button
              onClick={() => onNavigate('pricing')}
              className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors ${
                currentPage === 'pricing'
                  ? 'text-[#0051C3] bg-[#E6F0FF]/50'
                  : 'text-[#374151] hover:text-[#111827] hover:bg-[#F9FAFB]'
              }`}
            >
              Engagement Models
            </button>
          </nav>

          {/* Right Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onNavigate('contact')}
            >
              Contact sales
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={onOpenBookPentest}
            >
              Book a pentest
            </Button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex sm:hidden items-center gap-2">
            <Button
              variant="primary"
              size="sm"
              onClick={onOpenBookPentest}
              className="text-xs px-2.5 py-1.5"
            >
              Book
            </Button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#374151] hover:text-[#111827] hover:bg-[#F3F4F6] rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-[#0051C3]"
              aria-label="Toggle mobile navigation menu"
            >
              {mobileMenuOpen ? <XIcon size={22} /> : <MenuIcon size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-16 bg-white border-b border-[#E5E7EB] shadow-2xl max-h-[calc(100vh-4rem)] overflow-y-auto p-4 animate-fade-up z-50">
          <div className="space-y-2">
            {navKeys.map((key) => {
              const section = NAVIGATION_DATA[key];
              const isExpanded = mobileExpandedSection === key;

              return (
                <div key={key} className="border-b border-[#F3F4F6] pb-2">
                  <button
                    onClick={() => setMobileExpandedSection(isExpanded ? null : key)}
                    className="flex w-full items-center justify-between py-2 text-left font-medium text-[#111827]"
                  >
                    <span>{section.title}</span>
                    <ChevronDownIcon
                      size={16}
                      className={`transition-transform duration-200 text-[#6B7280] ${
                        isExpanded ? 'rotate-180 text-[#0051C3]' : ''
                      }`}
                    />
                  </button>

                  {isExpanded && (
                    <div className="pl-2 pr-1 py-2 space-y-2 bg-[#F9FAFB] rounded-lg mt-1">
                      {section.items.map((item, idx) => (
                        <a
                          key={idx}
                          href={item.href}
                          onClick={(e) => {
                            e.preventDefault();
                            handleLinkClick(item.href);
                          }}
                          className="flex items-start gap-2.5 p-2 rounded-md hover:bg-white transition-colors"
                        >
                          <div className="p-1.5 rounded bg-white text-[#0051C3] shadow-sm shrink-0 mt-0.5">
                            <IconResolver name={item.iconName} size={14} />
                          </div>
                          <div>
                            <div className="text-sm font-medium text-[#111827]">{item.title}</div>
                            <div className="text-xs text-[#6B7280] line-clamp-1">{item.description}</div>
                          </div>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('pricing');
              }}
              className="block w-full text-left py-2 text-base font-medium text-[#111827] border-b border-[#F3F4F6]"
            >
              Engagement Models & Pricing
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('about');
              }}
              className="block w-full text-left py-2 text-base font-medium text-[#111827] border-b border-[#F3F4F6]"
            >
              About & Bengaluru Lab
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('contact');
              }}
              className="block w-full text-left py-2 text-base font-medium text-[#111827] border-b border-[#F3F4F6]"
            >
              Contact Sales & Scoping
            </button>

            <div className="pt-4 flex flex-col gap-2">
              <Button
                variant="primary"
                size="md"
                className="w-full"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBookPentest();
                }}
              >
                Book a pentest
              </Button>
              <Button
                variant="outline"
                size="md"
                className="w-full"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigate('contact');
                }}
              >
                Contact sales
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
