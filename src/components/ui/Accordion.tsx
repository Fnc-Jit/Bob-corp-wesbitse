import React, { createContext, useContext, useState } from 'react';
import { ChevronDownIcon } from './Icons';

interface AccordionContextType {
  openItem: string | null;
  toggleItem: (id: string) => void;
}

const AccordionContext = createContext<AccordionContextType | undefined>(undefined);

export interface AccordionProps {
  defaultValue?: string;
  children: React.ReactNode;
  className?: string;
}

export const Accordion: React.FC<AccordionProps> & {
  Item: typeof AccordionItem;
  Trigger: typeof AccordionTrigger;
  Content: typeof AccordionContent;
} = ({ defaultValue = null, children, className = '' }) => {
  const [openItem, setOpenItem] = useState<string | null>(defaultValue);

  const toggleItem = (id: string) => {
    setOpenItem((prev) => (prev === id ? null : id));
  };

  return (
    <AccordionContext.Provider value={{ openItem, toggleItem }}>
      <div className={`divide-y divide-[#E5E7EB] border-y border-[#E5E7EB] ${className}`}>
        {children}
      </div>
    </AccordionContext.Provider>
  );
};

const AccordionItemContext = createContext<{ id: string; isOpen: boolean }>({ id: '', isOpen: false });

const AccordionItem: React.FC<{
  id: string;
  children: React.ReactNode;
  className?: string;
}> = ({ id, children, className = '' }) => {
  const context = useContext(AccordionContext);
  if (!context) throw new Error('AccordionItem must be used within Accordion');

  const isOpen = context.openItem === id;

  return (
    <AccordionItemContext.Provider value={{ id, isOpen }}>
      <div className={`py-2 ${className}`}>{children}</div>
    </AccordionItemContext.Provider>
  );
};

const AccordionTrigger: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  const accContext = useContext(AccordionContext);
  const itemContext = useContext(AccordionItemContext);
  if (!accContext || !itemContext) throw new Error('AccordionTrigger must be used within AccordionItem');

  return (
    <button
      type="button"
      onClick={() => accContext.toggleItem(itemContext.id)}
      aria-expanded={itemContext.isOpen}
      className={`flex w-full items-center justify-between py-4 text-left font-medium text-[#111827] hover:text-[#0051C3] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0051C3] rounded-sm ${className}`}
    >
      <span className="text-base sm:text-lg">{children}</span>
      <ChevronDownIcon
        size={18}
        className={`text-[#6B7280] transition-transform duration-200 shrink-0 ml-4 ${
          itemContext.isOpen ? 'rotate-180 text-[#0051C3]' : ''
        }`}
      />
    </button>
  );
};

const AccordionContent: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  const itemContext = useContext(AccordionItemContext);
  if (!itemContext) throw new Error('AccordionContent must be used within AccordionItem');

  if (!itemContext.isOpen) return null;

  return (
    <div className={`pb-4 pt-1 text-sm sm:text-base text-[#4B5563] leading-relaxed animate-fade-up ${className}`}>
      {children}
    </div>
  );
};

Accordion.Item = AccordionItem;
Accordion.Trigger = AccordionTrigger;
Accordion.Content = AccordionContent;
