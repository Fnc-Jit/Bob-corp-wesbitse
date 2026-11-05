import React from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { TESTIMONIALS_DATA } from '../../data/mockData';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-white border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <Badge variant="info" size="sm" className="mb-2">
            Client Success & Case Studies
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#111827]">
            Trusted by security-first engineering leaders
          </h2>
          <p className="mt-2 text-base text-[#4B5563]">
            See how high-growth startups and enterprises rely on our Bengaluru team for high-velocity offensive validation and zero-false-positive reporting.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS_DATA.map((item) => (
            <Card
              key={item.id}
              variant="default"
              className="flex flex-col justify-between p-6 rounded-xl hover:shadow-md transition-shadow relative"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="neutral" size="sm">
                    {item.industry}
                  </Badge>
                  <span className="text-xs font-semibold text-[#0051C3] bg-[#E6F0FF] px-2 py-0.5 rounded-full">
                    {item.statHighlight}
                  </span>
                </div>

                <div className="text-[#0051C3] text-2xl font-serif mb-2 leading-none">“</div>
                <p className="text-sm text-[#374151] leading-relaxed italic mb-6">
                  {item.quote}
                </p>
              </div>

              <div className="pt-4 border-t border-[#F3F4F6] flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#E6F0FF] text-[#0051C3] flex items-center justify-center font-bold text-sm shrink-0">
                  {item.author.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="text-sm font-bold text-[#111827]">
                    {item.author}
                  </div>
                  <div className="text-xs text-[#6B7280]">
                    {item.title}, <span className="text-[#111827]">{item.company}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
