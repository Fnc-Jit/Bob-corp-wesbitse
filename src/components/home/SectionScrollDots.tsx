import React, { useEffect, useState } from 'react';

const SECTION_LABELS = [
  'Overview',
  'Standards',
  'How We Work',
  'Services',
  'Workflow',
  'Data Protection',
  'Frameworks',
  'Expectations',
  'FAQ',
  'Book a Pentest',
];

export interface SectionScrollDotsProps {
  containerRef: React.RefObject<HTMLDivElement>;
}

export const SectionScrollDots: React.FC<SectionScrollDotsProps> = ({ containerRef }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [sectionCount, setSectionCount] = useState(SECTION_LABELS.length);

  useEffect(() => {
    const getSections = () => {
      if (!containerRef.current) return [];
      return Array.from(containerRef.current.querySelectorAll(':scope > section')) as HTMLElement[];
    };

    const updateActive = () => {
      const sections = getSections();
      if (sections.length === 0) return;
      setSectionCount(sections.length);

      const viewportCenter = window.innerHeight * 0.4;
      let current = 0;

      for (let i = 0; i < sections.length; i++) {
        const rect = sections[i].getBoundingClientRect();
        if (rect.top <= viewportCenter) {
          current = i;
        }
      }

      // Snap to last section when scrolled to the bottom of the page
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
        current = sections.length - 1;
      }

      setActiveIndex(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, [containerRef]);

  const scrollToSection = (index: number) => {
    if (!containerRef.current) return;
    const sections = Array.from(containerRef.current.querySelectorAll(':scope > section')) as HTMLElement[];
    const target = sections[index];
    if (!target) return;

    if (index === 0) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const navOffset = 64;
    const top = target.getBoundingClientRect().top + window.scrollY - navOffset;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  const labels = SECTION_LABELS.slice(0, sectionCount);
  const isOnDarkSection = activeIndex === sectionCount - 1;

  return (
    <nav
      aria-label="Page sections"
      className="fixed right-4 xl:right-6 top-1/2 -translate-y-1/2 z-30 hidden lg:flex flex-col items-end gap-3"
    >
      {labels.map((label, idx) => {
        const isActive = activeIndex === idx;
        return (
          <button
            key={label}
            type="button"
            onClick={() => scrollToSection(idx)}
            aria-label={`Scroll to ${label}`}
            aria-current={isActive ? 'true' : undefined}
            className="group relative flex items-center justify-end p-0.5 focus:outline-none"
          >
            {/* Hover label tooltip */}
            <span
              className={`pointer-events-none mr-3 rounded px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider whitespace-nowrap opacity-0 translate-x-1 transition-all duration-150 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 shadow-sm ${
                isOnDarkSection
                  ? 'bg-[#111A2E] text-white border border-[#1F2B45]'
                  : 'bg-[#0B1220] text-white'
              }`}
            >
              {label}
            </span>

            {/* Dot indicator */}
            <span
              className={`block rounded-full transition-all duration-200 ${
                isActive
                  ? isOnDarkSection
                    ? 'h-2.5 w-2.5 bg-[#34D399] ring-4 ring-[#34D399]/20'
                    : 'h-2.5 w-2.5 bg-[#047857] ring-4 ring-[#047857]/15'
                  : isOnDarkSection
                  ? 'h-2 w-2 border-[1.5px] border-slate-500 bg-transparent group-hover:border-[#34D399] group-hover:scale-110'
                  : 'h-2 w-2 border-[1.5px] border-[#CBD5E1] bg-white/80 group-hover:border-[#047857] group-hover:scale-110'
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
};
