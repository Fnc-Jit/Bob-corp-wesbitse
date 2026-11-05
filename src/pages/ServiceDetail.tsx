import React from 'react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import {
  ArrowRightIcon,
  CheckIcon,
  ShieldIcon,
  AlertCircleIcon,
  IconResolver,
  FileTextIcon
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
    <div className="w-full bg-[#F9FAFB] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <div className="mb-8 flex items-center gap-2 text-sm text-[#6B7280]">
          <button
            onClick={onBack}
            className="hover:text-[#0051C3] transition-colors"
          >
            Services
          </button>
          <span>/</span>
          <span className="text-[#111827] font-medium">{service.title}</span>
        </div>

        {/* Service Hero Card */}
        <div className="bg-white rounded-2xl border border-[#E5E7EB] p-8 sm:p-12 mb-10 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <Badge variant="info" size="md">
                  {service.category}
                </Badge>
                <Badge variant="neutral" size="md">
                  Turnaround: {service.deliveryTime}
                </Badge>
                <Badge variant="success" size="md">
                  Complimentary Retest Included
                </Badge>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#111827]">
                {service.title}
              </h1>

              <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed">
                {service.fullDescription}
              </p>

              <div className="pt-2 text-sm text-[#374151]">
                <span className="font-semibold text-[#111827]">Ideal for: </span>
                {service.targetAudience}
              </div>
            </div>

            {/* Quick Action Box */}
            <div className="lg:col-span-4 bg-[#F9FAFB] p-6 rounded-xl border border-[#E5E7EB] space-y-4">
              <div className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider">
                Engagement Specification
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between py-1 border-b border-[#E5E7EB]">
                  <span className="text-[#6B7280]">Standard Duration</span>
                  <span className="font-medium text-[#111827]">{service.deliveryTime}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#E5E7EB]">
                  <span className="text-[#6B7280]">Free Retest Period</span>
                  <span className="font-medium text-[#111827]">30 Days</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#E5E7EB]">
                  <span className="text-[#6B7280]">Testing Standard</span>
                  <span className="font-medium text-[#0051C3]">OWASP ASVS & NIST</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-[#6B7280]">Attestation Letter</span>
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
            {/* Methodology Section */}
            <Card variant="default">
              <h2 className="text-xl font-bold text-[#111827] mb-4">
                Offensive Methodology & Attack Vectors
              </h2>
              <p className="text-sm text-[#4B5563] leading-relaxed mb-6">
                Our Bengaluru offensive research team deploys a hybrid testing workflow. Automated surface mapping locates all reachable interfaces, followed by deep manual exploit chaining that automated scanners cannot replicate.
              </p>
              <div className="space-y-3">
                {service.methodology.map((m, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-sm text-[#374151]">
                    <div className="p-1 rounded bg-[#E6F0FF] text-[#0051C3] shrink-0 mt-0.5">
                      <CheckIcon size={14} />
                    </div>
                    <span>{m}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Sample Vulnerabilities Found (Proof of Competence) */}
            <Card variant="default">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-[#111827]">
                  Representative Findings from Past Audits
                </h2>
                <Badge variant="outline" size="sm">
                  Anonymized Data
                </Badge>
              </div>
              <p className="text-sm text-[#4B5563] mb-6">
                The following findings represent actual architectural flaws identified by our team during real engagements, illustrating our depth of business-logic verification.
              </p>

              <div className="space-y-4">
                {service.sampleFindings.map((finding, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-lg border border-[#E5E7EB] bg-[#F9FAFB] space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-[#111827]">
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
                    <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                      {finding.description}
                    </p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Scope Checklist */}
            <Card variant="default">
              <h2 className="text-xl font-bold text-[#111827] mb-4">
                What We Need to Kick Off Scoping
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {service.scopeChecklist.map((item, idx) => (
                  <div key={idx} className="p-3 rounded-md bg-[#F9FAFB] border border-[#E5E7EB] flex items-center gap-2.5 text-xs font-medium text-[#374151]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0051C3]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Deliverables & Assurance Column */}
          <div className="lg:col-span-4 space-y-6">
            <Card variant="default" className="space-y-4">
              <h3 className="text-base font-bold text-[#111827] flex items-center gap-2">
                <FileTextIcon size={18} className="text-[#0051C3]" />
                Deliverables Package
              </h3>
              <p className="text-xs text-[#4B5563]">
                Every engagement produces tangible artifacts engineered for both technical developers and non-technical board members:
              </p>
              <ul className="space-y-3 pt-2">
                {service.deliverables.map((del, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-[#374151]">
                    <CheckIcon size={14} className="text-[#0051C3] shrink-0 mt-0.5" />
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card variant="subtle" className="border-[#0051C3]/30 bg-[#E6F0FF]/30 p-6 space-y-4">
              <div className="w-10 h-10 rounded-lg bg-[#0051C3] text-white flex items-center justify-center">
                <ShieldIcon size={20} />
              </div>
              <h4 className="text-base font-bold text-[#111827]">
                Zero-Hassle Retest Policy
              </h4>
              <p className="text-xs text-[#4B5563] leading-relaxed">
                Found vulnerabilities only matter if they get fixed. We verify your developers’ fixes within 30 days at zero extra charge and update your Certificate of Attestation.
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
