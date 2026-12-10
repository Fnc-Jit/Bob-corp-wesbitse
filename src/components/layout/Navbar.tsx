import React, { useState, useEffect, useRef } from 'react';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import {
  ChevronDownIcon,
  MenuIcon,
  XIcon,
  ArrowRightIcon,
  IconResolver,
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

  const handleLinkClick = (href: string) => {
    setActiveMenu(null);
    setMobileMenuOpen(false);

    if (href.startsWith('#')) {
      const target = href.replace('#', '');
      if (target === 'services') onNavigate('services');
      else if (target === 'methodology') onNavigate('methodology');
      else if (target === 'pricing') onNavigate('pricing');
      else if (target === 'about') onNavigate('about');
      else if (target === 'contact') onNavigate('contact');
      else onNavigate('home', target);
    }
  };

  const navKeys = ['services', 'solutions', 'resources', 'company'];

  const dropdownPosition: Record<string, string> = {
    services: 'left-0 -translate-x-8 w-[min(680px,calc(100vw-2rem))]',
    solutions: 'left-0 -translate-x-12 w-[min(580px,calc(100vw-2rem))]',
    resources: 'left-1/2 -translate-x-1/2 w-[min(580px,calc(100vw-2rem))]',
    company: 'right-0 w-[min(560px,calc(100vw-2rem))]',
  };

  const renderMegaMenu = (key: string) => {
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
              ? 'text-white bg-[#12243B]'
              : 'text-slate-300 hover:text-white hover:bg-[#111A2E]'
          }`}
        >
          <span>{section.title}</span>
          <ChevronDownIcon
            size={14}
            className={`transition-transform duration-200 text-slate-400 ${
              isOpen ? 'rotate-180 text-[#34D399]' : ''
            }`}
          />
        </button>

        {isOpen && (
          <div
            className={`absolute top-full pt-2 animate-fade-up z-50 ${
              dropdownPosition[key] ?? 'left-0 w-[min(600px,calc(100vw-2rem))]'
            }`}
            role="menu"
          >
            <div className="bg-[#111A2E] rounded-xl border border-[#1F2B45] shadow-2xl p-6 grid grid-cols-12 gap-6 overflow-hidden">
              <div className={section.featured ? 'col-span-8' : 'col-span-12'}>
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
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
                      className="group flex items-start gap-3 p-2.5 rounded-lg transition-colors hover:bg-[#12243B] border border-transparent hover:border-[#1F2B45]"
                    >
                      <div className="p-2 rounded-md bg-[#12243B] text-[#34D399] group-hover:bg-[#047857] group-hover:text-white transition-colors shrink-0 mt-0.5">
                        <IconResolver name={item.iconName} size={16} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm font-semibold text-slate-100 group-hover:text-[#34D399] transition-colors truncate">
                            {item.title}
                          </span>
                          {item.badge && (
                            <Badge
                              variant="info"
                              size="sm"
                              className="!bg-[#12243B] !text-[#34D399] !border-[#047857]/60"
                            >
                              {item.badge}
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-slate-400 line-clamp-2 mt-0.5 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {section.featured && (
                <div className="col-span-4 bg-[#12243B] -my-6 -mr-6 p-6 border-l border-[#1F2B45] flex flex-col justify-between">
                  <div>
                    <Badge
                      variant="info"
                      size="sm"
                      className="mb-2 !bg-[#047857] !text-white !border-[#047857]"
                    >
                      Spotlight
                    </Badge>
                    <h4 className="text-sm font-bold text-white mb-1.5">
                      {section.featured.title}
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed mb-4">
                      {section.featured.description}
                    </p>
                  </div>
                  <button
                    onClick={() => handleLinkClick(section.featured!.href)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#6EE7B7] hover:text-white hover:underline text-left"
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
  };

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 w-full bg-[#0B1220] text-white border-b border-[#1F2B45] transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Brand Logo */}
          <button
            onClick={() => {
              onNavigate('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#047857] rounded-md px-1 py-0.5 group"
            aria-label="Kasaat Home"
          >
            <img
              src="/logo.png"
              alt="Kasaat"
              className="h-9 w-auto object-contain transition-transform group-hover:scale-[1.02]"
            />
          </button>

          {/* Desktop Navigation Links with Mega Menu */}
          <nav className="hidden lg:flex items-center gap-1">
            {['services', 'solutions'].map(renderMegaMenu)}

            <button
              onClick={() => onNavigate('methodology')}
              className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors ${
                currentPage === 'methodology'
                  ? 'text-white bg-[#12243B]'
                  : 'text-slate-300 hover:text-white hover:bg-[#111A2E]'
              }`}
            >
              Methodology
            </button>

            {['resources', 'company'].map(renderMegaMenu)}

            {/* Direct Page Links */}
            <button
              onClick={() => onNavigate('pricing')}
              className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors ${
                currentPage === 'pricing'
                  ? 'text-white bg-[#12243B]'
                  : 'text-slate-300 hover:text-white hover:bg-[#111A2E]'
              }`}
            >
              Pricing
            </button>
          </nav>

          {/* Right Action CTAs */}
          <div className="hidden sm:flex items-center gap-4">
            <button
              onClick={() => onNavigate('contact')}
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              Contact sales
            </button>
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
              className="p-2 text-slate-300 hover:text-white hover:bg-[#111A2E] rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-[#047857]"
              aria-label="Toggle mobile navigation menu"
            >
              {mobileMenuOpen ? <XIcon size={22} /> : <MenuIcon size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-16 bg-[#0B1220] border-b border-[#1F2B45] shadow-2xl max-h-[calc(100vh-4rem)] overflow-y-auto p-4 animate-fade-up z-50">
          <div className="space-y-2">
            {navKeys.map((key) => {
              const section = NAVIGATION_DATA[key];
              const isExpanded = mobileExpandedSection === key;

              return (
                <div key={key} className="border-b border-[#1F2B45] pb-2">
                  <button
                    onClick={() => setMobileExpandedSection(isExpanded ? null : key)}
                    className="flex w-full items-center justify-between py-2 text-left font-medium text-slate-200 hover:text-white"
                  >
                    <span>{section.title}</span>
                    <ChevronDownIcon
                      size={16}
                      className={`transition-transform duration-200 text-slate-400 ${
                        isExpanded ? 'rotate-180 text-[#34D399]' : ''
                      }`}
                    />
                  </button>

                  {isExpanded && (
                    <div className="pl-2 pr-1 py-2 space-y-2 bg-[#111A2E] rounded-lg mt-1">
                      {section.items.map((item, idx) => (
                        <a
                          key={idx}
                          href={item.href}
                          onClick={(e) => {
                            e.preventDefault();
                            handleLinkClick(item.href);
                          }}
                          className="flex items-start gap-2.5 p-2 rounded-md hover:bg-[#12243B] transition-colors"
                        >
                          <div className="p-1.5 rounded bg-[#12243B] text-[#34D399] shadow-sm shrink-0 mt-0.5">
                            <IconResolver name={item.iconName} size={14} />
                          </div>
                          <div>
                            <div className="text-sm font-medium text-slate-100">{item.title}</div>
                            <div className="text-xs text-slate-400 line-clamp-1">{item.description}</div>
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
                onNavigate('methodology');
              }}
              className="block w-full text-left py-2 text-base font-medium text-slate-200 hover:text-white border-b border-[#1F2B45]"
            >
              Methodology
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('pricing');
              }}
              className="block w-full text-left py-2 text-base font-medium text-slate-200 hover:text-white border-b border-[#1F2B45]"
            >
              Pricing
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('about');
              }}
              className="block w-full text-left py-2 text-base font-medium text-slate-200 hover:text-white border-b border-[#1F2B45]"
            >
              About Kasaat
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('contact');
              }}
              className="block w-full text-left py-2 text-base font-medium text-slate-200 hover:text-white border-b border-[#1F2B45]"
            >
              Contact Sales &amp; Scoping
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
                className="w-full !text-slate-200 !border-[#1F2B45] hover:!bg-[#111A2E] hover:!text-white"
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
