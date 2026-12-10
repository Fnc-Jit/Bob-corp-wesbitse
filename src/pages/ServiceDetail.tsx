import React from 'react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import {
  CheckIcon,
  ShieldIcon,
  FileTextIcon,
} from '../components/ui/Icons';
import { ServiceItem } from '../types';

export interface ServiceDetailProps {
  service: ServiceItem;
  onBack: () => void;
  onBookPentest: (serviceName?: string) => void;
}

export const ServiceDetail: React.FC<ServiceDetailProps> = ({
  service,
  onBack,
  onBookPentest,
}) => {
  return (
    <div className="w-full bg-[#F8FAFC] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <div className="mb-8 flex items-center gap-2 text-sm text-[#64748B]">
          <button
            onClick={onBack}
            className="hover:text-[#047857] transition-colors"
          >
            Services
          </button>
          <span>/</span>
          <span className="text-[#0B1220] font-medium">{service.title}</span>
        </div>

        {/* Service Hero Card */}
        <div className="bg-white rounded-2xl border border-[#E2E8F0] p-8 sm:p-12 mb-10 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <Badge variant="info" size="md">
                  {service.category}
                </Badge>
                <Badge variant="neutral" size="md">
                  {service.deliveryTime}
                </Badge>
                <Badge variant="success" size="md">
                  Free Retest Included
                </Badge>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0B1220]">
                {service.title}
              </h1>

              <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
                {service.fullDescription}
              </p>

              <div className="pt-2 text-sm text-[#334155]">
                <span className="font-semibold text-[#0B1220]">Ideal for: </span>
                {service.targetAudience}
              </div>
            </div>

            {/* Quick Action Box */}
            <div className="lg:col-span-4 bg-[#F8FAFC] p-6 rounded-xl border border-[#E2E8F0] space-y-4">
              <div className="text-xs font-semibold text-[#64748B] uppercase tracking-wider">
                Engagement Specification
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between py-1 border-b border-[#E2E8F0]">
                  <span className="text-[#64748B]">Typical Duration</span>
                  <span className="font-medium text-[#0B1220]">{service.deliveryTime}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#E2E8F0]">
                  <span className="text-[#64748B]">Remediation Retest</span>
                  <span className="font-medium text-[#0B1220]">Included Free</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#E2E8F0]">
                  <span className="text-[#64748B]">Testing Standards</span>
                  <span className="font-medium text-[#047857]">OWASP &amp; NIST</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-[#64748B]">Coverage Statement</span>
                  <span className="font-medium text-emerald-600">Included</span>
                </div>
              </div>

              <Button
                variant="primary"
                size="lg"
                onClick={() => onBookPentest(service.title)}
                className="w-full"
              >
                Book this pentest
              </Button>
            </div>
          </div>
        </div>

        {/* Two-Column Deep Dive */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main Content Column */}
          <div className="lg:col-span-8 space-y-10">
            {/* How We Test This */}
            {service.howWeTest && (
              <Card variant="default">
                <h2 className="text-xl font-bold text-[#0B1220] mb-3">
                  How we test this
                </h2>
                <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                  {service.howWeTest}
                </p>
              </Card>
            )}

            {/* Methodology Section */}
            <Card variant="default">
              <h2 className="text-xl font-bold text-[#0B1220] mb-4">
                Testing Methodology &amp; Attack Vectors
              </h2>
              <p className="text-sm text-[#475569] leading-relaxed mb-6">
                Automated surface discovery maps reachable interfaces, followed by manual exploit testing and verification so only reproducible findings enter your report.
              </p>
              <div className="space-y-3">
                {service.methodology.map((m, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-sm text-[#334155]">
                    <div className="p-1 rounded bg-[#ECFDF5] text-[#047857] shrink-0 mt-0.5">
                      <CheckIcon size={14} />
                    </div>
                    <span>{m}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Sample Vulnerabilities Found */}
            <Card variant="default">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-[#0B1220]">
                  Illustrative Findings We Look For
                </h2>
                <Badge variant="outline" size="sm">
                  Example Scenarios
                </Badge>
              </div>
              <p className="text-sm text-[#475569] mb-6">
                The examples below illustrate the types of architectural and business-logic vulnerabilities our testers target during an assessment.
              </p>

              <div className="space-y-4">
                {service.sampleFindings.map((finding, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-sm font-bold text-[#0B1220]">
                        {finding.title}
                      </span>
                      <Badge
                        variant={
                          finding.severity === 'Critical'
                            ? 'critical'
                            : finding.severity === 'High'
                            ? 'warning'
                            : 'info'
                        }
                        size="sm"
                      >
                        {finding.severity} Severity
                      </Badge>
                    </div>
                    <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                      {finding.description}
                    </p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Scope Checklist */}
            <Card variant="default">
              <h2 className="text-xl font-bold text-[#0B1220] mb-4">
                What We Need to Kick Off Scoping
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {service.scopeChecklist.map((item, idx) => (
                  <div key={idx} className="p-3 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] flex items-center gap-2.5 text-xs font-medium text-[#334155]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#047857] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Deliverables & Pricing Column */}
          <div className="lg:col-span-4 space-y-6">
            {service.pricingNote && (
              <Card variant="default" className="border-[#047857]/30 bg-[#ECFDF5]/30 space-y-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#047857]">
                  Pricing
                </div>
                <p className="text-sm font-medium text-[#0B1220] leading-relaxed">
                  {service.pricingNote}
                </p>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => onBookPentest(service.title)}
                  className="w-full text-xs"
                >
                  Confirm scope &amp; book
                </Button>
              </Card>
            )}

            <Card variant="default" className="space-y-4">
              <h3 className="text-base font-bold text-[#0B1220] flex items-center gap-2">
                <FileTextIcon size={18} className="text-[#047857]" />
                Deliverables Package
              </h3>
              <p className="text-xs text-[#475569]">
                Every engagement produces clear artifacts written for both developers and leadership:
              </p>
              <ul className="space-y-3 pt-2">
                {service.deliverables.map((del, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-[#334155]">
                    <CheckIcon size={14} className="text-[#047857] shrink-0 mt-0.5" />
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card variant="subtle" className="border-[#E2E8F0] p-6 space-y-4">
              <div className="w-10 h-10 rounded-lg bg-[#047857] text-white flex items-center justify-center">
                <ShieldIcon size={20} />
              </div>
              <h4 className="text-base font-bold text-[#0B1220]">
                Free Retest After Fixes
              </h4>
              <p className="text-xs text-[#475569] leading-relaxed">
                Found vulnerabilities only matter if they get fixed. We re-test each resolved finding after you apply patches and issue an updated report.
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onBookPentest(service.title)}
                className="w-full text-xs"
              >
                Schedule scoping call
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};
