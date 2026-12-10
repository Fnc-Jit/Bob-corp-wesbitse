import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { ArrowRightIcon, IconResolver } from '../components/ui/Icons';
import { SERVICES_DATA } from '../data/mockData';
import { ServiceItem } from '../types';

export interface ServicesPageProps {
  onSelectService: (service: ServiceItem) => void;
  onBookPentest: () => void;
}

export const Services: React.FC<ServicesPageProps> = ({ onSelectService, onBookPentest }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    'Full Assessment',
    'Applications',
    'Endpoints & Microservices',
    'Cloud Security',
    'Networks',
    'Continuous Assurance',
    'Threat Simulation',
  ];

  const filteredServices = selectedCategory === 'All'
    ? SERVICES_DATA
    : SERVICES_DATA.filter((s) => s.category === selectedCategory);

  return (
    <div className="w-full bg-[#F8FAFC] min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 mb-3">
            <Badge variant="info" size="md">
              Full Spectrum Cybersecurity
            </Badge>
            <span className="text-xs text-[#64748B]">Manual-Led Testing</span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#0B1220]">
            Security Services &amp; Penetration Testing
          </h1>
          <p className="mt-4 text-lg text-[#475569] leading-relaxed">
            Every business runs on different architectures. Whether you are launching an API, reviewing a cloud environment, or preparing for a customer security review, we test how attackers can abuse your systems and verify every finding before reporting it.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-full transition-all whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-[#047857] text-white shadow-xs'
                  : 'bg-white text-[#475569] border border-[#E2E8F0] hover:border-[#CBD5E1]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {filteredServices.map((service) => (
            <Card
              key={service.id}
              variant="default"
              hoverable
              onClick={() => onSelectService(service)}
              className="flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-lg bg-[#ECFDF5] text-[#047857] flex items-center justify-center transition-colors group-hover:bg-[#047857] group-hover:text-white">
                    <IconResolver name={service.iconName} size={22} />
                  </div>
                  <Badge variant="neutral" size="sm">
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

                <div className="space-y-1.5 pt-2 border-t border-[#F1F5F9]">
                  <div className="text-[11px] font-semibold text-[#64748B] uppercase tracking-wider">
                    Core Target Focus:
                  </div>
                  <div className="text-xs text-[#334155] line-clamp-2">
                    {service.targetAudience}
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-6 border-t border-[#F1F5F9] flex items-center justify-between">
                <span className="text-xs text-[#64748B]">
                  {service.deliverables.length} Key Deliverables
                </span>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#047857] group-hover:underline">
                  <span>View methodology</span>
                  <ArrowRightIcon size={14} className="transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Card>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="rounded-2xl bg-[#0B1220] text-white p-8 sm:p-12 border border-[#1F2B45] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-xl">
            <h3 className="text-2xl font-bold text-white mb-2">
              Need more than 5 additional subdomains, or a mix of web, cloud, and network?
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Contact us for a tailored scope. We review your environment and put together a clear plan and quote.
            </p>
          </div>
          <Button
            variant="primary"
            size="lg"
            onClick={onBookPentest}
            className="shrink-0"
          >
            Get a tailored scope
          </Button>
        </div>
      </div>
    </div>
  );
};
