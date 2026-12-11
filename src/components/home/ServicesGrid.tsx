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
    <section id="services" className="py-20 bg-[#F8FAFC] border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <Badge variant="info" size="sm" className="mb-2">
              Comprehensive Security Assessments
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1220]">
              Offensive testing engineered for your stack
            </h2>
            <p className="mt-2 text-base text-[#475569] max-w-2xl">
              We simulate realistic attacker behaviour to identify deep logic bugs, flawed access controls, and infrastructure misconfigurations before they are exploited.
            </p>
          </div>
          <div className="text-xs font-mono text-[#64748B]">
            Full Analysis + 6 Core Disciplines
          </div>
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_DATA.map((service) => {
            const isFeatured = service.id === 'complete-vulnerability-analysis';
            return (
              <Card
                key={service.id}
                variant="default"
                hoverable
                onClick={() => onSelectService(service)}
                className={`flex flex-col justify-between group ${
                  isFeatured ? 'md:col-span-2 lg:col-span-3 border-[#047857]/40 bg-white' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-lg bg-[#ECFDF5] text-[#047857] flex items-center justify-center transition-colors group-hover:bg-[#047857] group-hover:text-white">
                      <IconResolver name={service.iconName} size={22} />
                    </div>
                    <Badge variant={isFeatured ? 'info' : 'neutral'} size="sm">
                      {service.deliveryTime}
                    </Badge>
                  </div>

                  <div className="text-xs font-semibold text-[#047857] uppercase tracking-wider mb-1">
                    {service.category}
                  </div>

                  <h3 className="text-xl font-bold text-[#0B1220] mb-2 group-hover:text-[#047857] transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-sm text-[#475569] leading-relaxed mb-4">
                    {service.shortDescription}
                  </p>

                  {service.bestFor && (
                    <div className="text-xs font-medium text-[#334155] bg-[#F8FAFC] border border-[#E2E8F0] rounded-md px-3 py-2 mb-4">
                      {service.bestFor}
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-[#F1F5F9] flex items-center justify-between">
                  <span className="text-xs font-medium text-[#64748B]">
                    {isFeatured ? 'Full 8-phase assessment' : `Scope: ${service.category}`}
                  </span>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#047857] group-hover:underline">
                    <span>{isFeatured ? 'See details & methodology' : 'Learn more'}</span>
                    <ArrowRightIcon size={14} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
