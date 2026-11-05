import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { ArrowRightIcon, CheckIcon, IconResolver, ShieldIcon } from '../components/ui/Icons';
import { SERVICES_DATA } from '../data/mockData';
import { ServiceItem } from '../types';

export interface ServicesPageProps {
  onSelectService: (service: ServiceItem) => void;
  onBookPentest: () => void;
}

export const Services: React.FC<ServicesPageProps> = ({ onSelectService, onBookPentest }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Applications', 'Endpoints & Microservices', 'Cloud Security', 'Networks', 'Continuous Assurance', 'Threat Simulation'];

  const filteredServices = selectedCategory === 'All'
    ? SERVICES_DATA
    : SERVICES_DATA.filter((s) => s.category === selectedCategory);

  return (
    <div className="w-full bg-[#F9FAFB] min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 mb-3">
            <Badge variant="info" size="md">
              Full Spectrum Cybersecurity
            </Badge>
            <span className="text-xs text-[#6B7280]">Human-Led Exploitation</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#111827]">
            Security Services & Penetration Testing
          </h1>
          <p className="mt-4 text-lg text-[#4B5563] leading-relaxed">
            Every business runs on different architectures. Whether you are launching an API, modernizing to Kubernetes, or preparing for SOC 2 Type II audit, we simulate real attacker behaviors to find vulnerabilities before exploitation.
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
                  ? 'bg-[#0051C3] text-white shadow-xs'
                  : 'bg-white text-[#4B5563] border border-[#E5E7EB] hover:border-[#D1D5DB]'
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

                <p className="text-sm text-[#4B5563] leading-relaxed mb-4">
                  {service.shortDescription}
                </p>

                <div className="space-y-1.5 pt-2 border-t border-[#F3F4F6]">
                  <div className="text-[11px] font-semibold text-[#6B7280] uppercase tracking-wider">
                    Core Target Focus:
                  </div>
                  <div className="text-xs text-[#374151] line-clamp-2">
                    {service.targetAudience}
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-6 border-t border-[#F3F4F6] flex items-center justify-between">
                <span className="text-xs text-[#6B7280]">
                  {service.deliverables.length} Key Deliverables
                </span>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#0051C3] group-hover:underline">
                  <span>View methodology</span>
                  <ArrowRightIcon size={14} className="transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Card>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="rounded-2xl bg-[#0B132B] text-white p-8 sm:p-12 border border-[#1F2D52] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-xl">
            <h3 className="text-2xl font-bold text-white mb-2">
              Need a bundled assessment for multiple applications?
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              We frequently bundle web, API, and cloud infrastructure tests under unified engagement models for rapid compliance approval.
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
