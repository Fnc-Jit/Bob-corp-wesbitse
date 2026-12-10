import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Textarea } from '../components/ui/Textarea';
import { Select } from '../components/ui/Select';
import { DomainScopeFields } from '../components/ui/DomainScopeFields';
import { CheckIcon, ShieldIcon, MapPinIcon } from '../components/ui/Icons';
import { ContactFormData } from '../types';

export interface ContactProps {
  initialServiceInterest?: string;
  onNavigateHome: () => void;
}

export const Contact: React.FC<ContactProps> = ({
  initialServiceInterest = 'Complete Vulnerability Analysis',
  onNavigateHome,
}) => {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    workEmail: '',
    companyName: '',
    baseDomain: '',
    additionalSubdomains: '0',
    serviceInterest: initialServiceInterest,
    timeline: 'Within 2 Weeks (Immediate Audit)',
    message: '',
    ndaRequired: true,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof ContactFormData, string>> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required.';
    }

    if (!formData.workEmail.trim()) {
      newErrors.workEmail = 'Work email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.workEmail)) {
      newErrors.workEmail = 'Please provide a valid work email address.';
    }

    if (!formData.companyName.trim()) {
      newErrors.companyName = 'Company name is required.';
    }

    if (!formData.message.trim() || formData.message.length < 10) {
      newErrors.message = 'Please provide details about your target scope (min 10 characters).';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  const serviceOptions = [
    { label: 'Complete Vulnerability Analysis', value: 'Complete Vulnerability Analysis' },
    { label: 'Web Application Pentesting', value: 'Web Application Pentesting' },
    { label: 'API Security Testing (REST / GraphQL)', value: 'API Security Testing' },
    { label: 'Cloud Infrastructure & IAM Review', value: 'Cloud Infrastructure Review' },
    { label: 'Network Penetration Testing', value: 'Network Pentesting' },
    { label: 'Continuous Attack Surface Management', value: 'Continuous Vulnerability Assessment' },
    { label: 'Red Team & Adversary Simulation', value: 'Red Teaming' },
    { label: 'Comprehensive / Multi-Scope Engagement', value: 'Comprehensive Scope' },
  ];

  const timelineOptions = [
    { label: 'Immediate (Within 2 Weeks - Urgent Audit)', value: 'Within 2 Weeks (Immediate Audit)' },
    { label: 'Next Month (1 - 2 Months)', value: 'Next Month' },
    { label: 'Quarterly Retainer Planning', value: 'Quarterly Retainer' },
    { label: 'General Inquiry / Consultation', value: 'Consultation' },
  ];

  return (
    <div className="w-full bg-[#F8FAFC] min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <Badge variant="info" size="md" className="mb-3">
            Confidential Scoping &amp; Inquiries
          </Badge>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#0B1220]">
            Schedule a security assessment
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#475569] leading-relaxed">
            Tell us your domain and what you want tested. We will confirm scope and price before any work starts, with mutual NDA signed prior to testing.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main Form Column */}
          <div className="lg:col-span-7">
            <Card variant="default" className="p-8 rounded-2xl shadow-sm border-[#E2E8F0]">
              {isSubmitted ? (
                <div className="text-center py-10 space-y-4 animate-fade-up">
                  <div className="w-16 h-16 rounded-full bg-[#ECFDF5] text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
                    <CheckIcon size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-[#0B1220]">
                    Scoping Request Received
                  </h3>
                  <p className="text-sm text-[#475569] max-w-md mx-auto leading-relaxed">
                    Thanks, <span className="font-semibold text-[#0B1220]">{formData.fullName}</span>. We will review your scope and reply within one business day with next steps and a calendar link.
                  </p>
                  <div className="p-4 bg-[#F8FAFC] rounded-lg border border-[#E2E8F0] text-xs text-[#334155] max-w-md mx-auto text-left space-y-1.5">
                    <div><strong>Target Service:</strong> {formData.serviceInterest}</div>
                    <div><strong>Company:</strong> {formData.companyName}</div>
                    {formData.baseDomain && <div><strong>Base Domain:</strong> {formData.baseDomain}</div>}
                    <div><strong>Response SLA:</strong> Within 1 business day with next steps &amp; NDA</div>
                  </div>
                  <div className="pt-4 flex items-center justify-center gap-3">
                    <Button
                      variant="primary"
                      size="md"
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          fullName: '',
                          workEmail: '',
                          companyName: '',
                          baseDomain: '',
                          additionalSubdomains: '0',
                          serviceInterest: 'Complete Vulnerability Analysis',
                          timeline: 'Within 2 Weeks (Immediate Audit)',
                          message: '',
                          ndaRequired: true,
                        });
                      }}
                    >
                      Submit another inquiry
                    </Button>
                    <Button variant="secondary" size="md" onClick={onNavigateHome}>
                      Return to home
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      label="Full Name"
                      placeholder="e.g. Priya Nair"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      error={errors.fullName}
                    />
                    <Input
                      label="Work Email"
                      type="email"
                      placeholder="e.g. priya@yourcompany.com"
                      required
                      value={formData.workEmail}
                      onChange={(e) => setFormData({ ...formData, workEmail: e.target.value })}
                      error={errors.workEmail}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      label="Company / Organization"
                      placeholder="e.g. Your Company Pvt. Ltd."
                      required
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      error={errors.companyName}
                    />
                    <Select
                      label="Service Interest"
                      options={serviceOptions}
                      value={formData.serviceInterest}
                      onChange={(e) => setFormData({ ...formData, serviceInterest: e.target.value })}
                    />
                  </div>

                  <DomainScopeFields
                    baseDomain={formData.baseDomain}
                    onBaseDomainChange={(val) => setFormData({ ...formData, baseDomain: val })}
                    additionalSubdomains={formData.additionalSubdomains}
                    onAdditionalSubdomainsChange={(val) =>
                      setFormData({ ...formData, additionalSubdomains: val })
                    }
                  />

                  <Select
                    label="Desired Engagement Timeline"
                    options={timelineOptions}
                    value={formData.timeline}
                    onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                    helperText="Helps us confirm testing windows in advance."
                  />

                  <Textarea
                    label="Scope Details & Target Infrastructure"
                    rows={4}
                    placeholder="Briefly describe your application (e.g. React frontend + GraphQL API, list any subdomains or user roles, and share your target window)."
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    error={errors.message}
                  />

                  <div className="pt-2">
                    <label className="flex items-start gap-3 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={formData.ndaRequired}
                        onChange={(e) => setFormData({ ...formData, ndaRequired: e.target.checked })}
                        className="mt-1 h-4 w-4 rounded border-slate-300 text-[#047857] focus:ring-[#047857]"
                      />
                      <span className="text-xs text-[#475569]">
                        <strong className="text-[#0B1220]">Execute mutual NDA before technical discussion.</strong> We will send our standard mutual non-disclosure agreement with your scoping invite.
                      </span>
                    </label>
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="w-full mt-4"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Submitting...' : 'Request confidential proposal →'}
                  </Button>

                  <div className="text-center text-[11px] text-[#64748B] pt-1">
                    Strictly confidential. We never share client contact details.
                  </div>
                </form>
              )}
            </Card>
          </div>

          {/* Right Sidebar: Bengaluru Contacts */}
          <div className="lg:col-span-5 space-y-6">
            <Card variant="dark" className="p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-[#6EE7B7]">
                <ShieldIcon size={16} />
                <span>KASAAT SECURITY TEAM</span>
              </div>
              <h3 className="text-xl font-bold text-white">
                Direct Scoping Contact
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Tell us your domain and what you want tested. We will confirm scope and price before any work starts.
              </p>

              <div className="pt-2 space-y-3 text-xs text-slate-300">
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-slate-400 w-20">Email:</span>
                  <span className="text-[#6EE7B7] font-mono">security@kasaat.in</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-slate-400 w-20">Location:</span>
                  <span>Bengaluru, Karnataka, India</span>
                </div>
              </div>
            </Card>

            <Card variant="default" className="p-6 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#047857] uppercase tracking-wider">
                <MapPinIcon size={16} />
                Location
              </div>
              <h4 className="text-base font-bold text-[#0B1220]">
                Kasaat
              </h4>
              <p className="text-xs text-[#475569] leading-relaxed">
                Bengaluru, Karnataka, India
              </p>
              <div className="text-[11px] text-[#64748B] pt-2 border-t border-[#F1F5F9]">
                All engagements run in isolated per-client workspaces under mutual NDA.
              </div>
            </Card>

            <div className="p-4 rounded-xl bg-[#ECFDF5]/50 border border-[#A7F3D0] text-xs text-[#047857] space-y-1">
              <div className="font-bold">Testing more than 5 additional subdomains?</div>
              <div>Larger scopes, cloud reviews, network pentests, and red team exercises are scoped individually so we can plan the work properly.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
