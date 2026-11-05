import React from 'react';
import { Accordion } from '../ui/Accordion';
import { Badge } from '../ui/Badge';
import { FAQ_DATA } from '../../data/mockData';

export const FaqAccordion: React.FC = () => {
  return (
    <section id="faq" className="py-20 bg-[#F9FAFB] border-b border-[#E5E7EB]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge variant="info" size="sm" className="mb-2">
            Frequently Asked Questions
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#111827]">
            Everything you need to know about our engagements
          </h2>
          <p className="mt-2 text-base text-[#4B5563]">
            Clear, straightforward answers about how Bob Corp conducts security testing, reports findings, and protects your confidential assets.
          </p>
        </div>

        <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 sm:p-8 shadow-xs">
          <Accordion defaultValue="faq-1">
            {FAQ_DATA.map((faq) => (
              <Accordion.Item key={faq.id} id={faq.id}>
                <Accordion.Trigger>
                  <span className="font-semibold text-base sm:text-lg text-[#111827]">
                    {faq.question}
                  </span>
                </Accordion.Trigger>
                <Accordion.Content>
                  <div className="pt-2">
                    <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
                      {faq.answer}
                    </p>
                    {faq.category && (
                      <span className="inline-block mt-3 text-[11px] font-mono text-[#0051C3] bg-[#E6F0FF] px-2 py-0.5 rounded">
                        Category: {faq.category}
                      </span>
                    )}
                  </div>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion>
        </div>

        <div className="mt-8 text-center text-xs text-[#6B7280]">
          Have a unique requirement or custom scope questions?{' '}
          <a href="#contact" className="text-[#0051C3] font-semibold underline underline-offset-4">
            Speak directly with our Bengaluru security engineers →
          </a>
        </div>
      </div>
    </section>
  );
};
