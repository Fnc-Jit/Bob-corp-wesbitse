import React from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { ArrowRightIcon, IconResolver } from '../ui/Icons';
import { SERVICES_DATA } from '../../data/mockData';
import { ServiceItem } from '../../types';

export interface ServicesGridProps {
  onSelectService: (service: ServiceItem) => void;
}

export const ServicesGrid: React.FC<ServicesGridProps> = ({ onSelectService }) => {
  return (
    <section id="services" className="py-20 bg-[#F9FAFB] border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <Badge variant="info" size="sm" className="mb-2">
              Comprehensive Security Assessments
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#111827]">
              Offensive testing engineered for your stack
            </h2>
            <p className="mt-2 text-base text-[#4B5563] max-w-2xl">
              We simulate modern adversary tactics to identify deep architectural bugs, flawed access controls, and cloud misconfigurations before bad actors can exploit them.
            </p>
          </div>
          <div className="text-xs font-mono text-[#6B7280]">
            6 Core Assessment Disciplines
          </div>
        </div>

        {/* 6 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_DATA.map((service) => (
            <Card
              key={service.id}
              variant="default"
              hoverable
              onClick={() => onSelectService(service)}
              className="flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-lg bg-[#E6F0FF] text-[#0051C3] flex items-center justify-center transition-colors group-hover:bg-[#0051C3] group-hover:text-white">
                    <IconResolver name={service.iconName} size={22} />
                  </div>
                  <Badge variant="neutral" size="sm">
                    {service.deliveryTime}
                  </Badge>
                </div>

                <div className="text-xs font-semibold text-[#0051C3] uppercase tracking-wider mb-1">
                  {service.category}
                </div>

                <h3 className="text-xl font-bold text-[#111827] mb-2 group-hover:text-[#0051C3] transition-colors">
                  {service.title}
                </h3>

                <p className="text-sm text-[#4B5563] leading-relaxed mb-6">
                  {service.shortDescription}
                </p>
              </div>

              <div className="pt-4 border-t border-[#F3F4F6] flex items-center justify-between">
                <span className="text-xs font-medium text-[#6B7280]">
                  Target: <span className="text-[#111827]">{service.category}</span>
                </span>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#0051C3] group-hover:underline">
                  <span>Learn more</span>
                  <ArrowRightIcon size={14} className="transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
