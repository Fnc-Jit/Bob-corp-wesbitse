import React from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { CheckIcon } from '../ui/Icons';
import { EXPECTATIONS_DATA } from '../../data/mockData';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-white border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <Badge variant="info" size="sm" className="mb-2">
            Working With Kasaat
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1220]">
            What you can expect
          </h2>
          <p className="mt-2 text-base text-[#475569]">
            Built for engineering teams that want clear evidence, direct communication with testers, and practical remediation guidance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {EXPECTATIONS_DATA.map((item) => (
            <Card
              key={item.id}
              variant="default"
              className="flex flex-col justify-between p-6 rounded-xl hover:shadow-md transition-shadow relative"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="neutral" size="sm">
                    {item.tag}
                  </Badge>
                  <div className="w-7 h-7 rounded-full bg-[#ECFDF5] text-[#047857] flex items-center justify-center">
                    <CheckIcon size={14} />
                  </div>
                </div>

                <h3 className="text-xl font-bold text-[#0B1220] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm font-semibold text-[#047857] mb-3">
                  {item.summary}
                </p>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
