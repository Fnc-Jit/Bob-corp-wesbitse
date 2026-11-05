import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Textarea } from '../components/ui/Textarea';
import { Select } from '../components/ui/Select';
import { CheckIcon, ShieldIcon, MapPinIcon, LockIcon, AlertCircleIcon } from '../components/ui/Icons';
import { ContactFormData } from '../types';

export interface ContactProps {
  initialServiceInterest?: string;
  onNavigateHome: () => void;
}

export const Contact: React.FC<ContactProps> = ({
  initialServiceInterest = 'Web Application Pentesting',
  onNavigateHome,
}) => {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    workEmail: '',
    companyName: '',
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
    // Simulate swift client processing
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  const serviceOptions = [
    { label: 'Web Application Pentesting', value: 'Web Application Pentesting' },
    { label: 'API Security Testing (REST / GraphQL)', value: 'API Security Testing' },
    { label: 'Cloud Infrastructure & IAM Review', value: 'Cloud Infrastructure Review' },
    { label: 'Network Penetration Testing', value: 'Network Pentesting' },
    { label: 'Continuous Attack Surface Management', value: 'Continuous Vulnerability Assessment' },
    { label: 'Red Team & Adversary Simulation', value: 'Red Teaming' },
    { label: 'Comprehensive / Multi-Scope Engagement', value: 'Comprehensive Scope' },
  ];

  const timelineOptions = [
    { label: 'Immediate (Within 2 Weeks - Urgent Compliance)', value: 'Within 2 Weeks (Immediate Audit)' },
    { label: 'Next Month (1 - 2 Months)', value: 'Next Month' },
    { label: 'Quarterly Retainer Planning', value: 'Quarterly Retainer' },
    { label: 'General Inquiry / Consultation', value: 'Consultation' },
  ];

  return (
    <div className="w-full bg-[#F9FAFB] min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <Badge variant="info" size="md" className="mb-3">
            Confidential Scoping & Inquiries
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#111827]">
            Schedule an offensive security assessment
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#4B5563] leading-relaxed">
            Get an exact fixed-price quote and timeline within 24 hours. All communications are protected under strict confidentiality and safe harbor terms.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main Form Column */}
          <div className="lg:col-span-7">
            <Card variant="default" className="p-8 rounded-2xl shadow-sm border-[#E5E7EB]">
              {isSubmitted ? (
                <div className="text-center py-10 space-y-4 animate-fade-up">
                  <div className="w-16 h-16 rounded-full bg-[#ECFDF5] text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
                    <CheckIcon size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-[#111827]">
                    Scoping Request Received
                  </h3>
                  <p className="text-sm text-[#4B5563] max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="font-semibold text-[#111827]">{formData.fullName}</span>. Your request has been routed directly to our Bengaluru offensive security researchers.
                  </p>
                  <div className="p-4 bg-[#F9FAFB] rounded-lg border border-[#E5E7EB] text-xs text-[#374151] max-w-md mx-auto text-left space-y-1.5">
                    <div><strong>Target Service:</strong> {formData.serviceInterest}</div>
                    <div><strong>Company:</strong> {formData.companyName}</div>
                    <div><strong>Response SLA:</strong> Within 4 business hours with calendar invite & NDA</div>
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
                          serviceInterest: 'Web Application Pentesting',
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
                      placeholder="e.g. Rahul Sharma"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      error={errors.fullName}
                    />
                    <Input
                      label="Work Email"
                      type="email"
                      placeholder="e.g. rahul@company.com"
                      required
                      value={formData.workEmail}
                      onChange={(e) => setFormData({ ...formData, workEmail: e.target.value })}
                      error={errors.workEmail}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      label="Company / Organization"
                      placeholder="e.g. FinTrack Technologies"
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

                  <Select
                    label="Desired Engagement Timeline"
                    options={timelineOptions}
                    value={formData.timeline}
                    onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                    helperText="Helps us reserve researcher test pods in advance."
                  />

                  <Textarea
                    label="Scope Details & Target Infrastructure"
                    rows={4}
                    placeholder="Briefly describe your application (e.g. 1 React frontend + GraphQL API on AWS, approximately 20 endpoints, need report for SOC 2 Type II audit by end of month)."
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
                        className="mt-1 h-4 w-4 rounded border-gray-300 text-[#0051C3] focus:ring-[#0051C3]"
                      />
                      <span className="text-xs text-[#4B5563]">
                        <strong className="text-[#111827]">Execute mutual NDA before technical discussion.</strong> We will automatically attach our bilateral standard non-disclosure agreement with your scoping invite.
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
                    {isSubmitting ? 'Transmitting securely...' : 'Request confidential proposal →'}
                  </Button>

                  <div className="text-center text-[11px] text-[#6B7280] pt-1">
                    Protected by end-to-end TLS 1.3 encryption. We never share client contact details.
                  </div>
                </form>
              )}
            </Card>
          </div>

          {/* Right Sidebar: Bengaluru Lab Contacts */}
          <div className="lg:col-span-5 space-y-6">
            <Card variant="dark" className="p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-[#93C5FD]">
                <ShieldIcon size={16} />
                <span>BENGALURU SECURITY OPERATIONS</span>
              </div>
              <h3 className="text-xl font-bold text-white">
                Direct Researcher Contact
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                Need to discuss zero-day triage, emergency incident pentesting, or custom compliance scopes? You can contact our principal security team directly.
              </p>

              <div className="pt-2 space-y-3 text-xs text-gray-300">
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-gray-400 w-20">Email:</span>
                  <span className="text-[#93C5FD] font-mono">security@bobcorp.in</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-gray-400 w-20">Direct Lab:</span>
                  <span className="font-mono">+91 (80) 4920-8800</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-gray-400 w-20">PGP Key ID:</span>
                  <span className="font-mono text-[10px] text-gray-400">0x8B7C9482A10F3E21</span>
                </div>
              </div>
            </Card>

            <Card variant="default" className="p-6 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0051C3] uppercase tracking-wider">
                <MapPinIcon size={16} />
                Physical Headquarters
              </div>
              <h4 className="text-base font-bold text-[#111827]">
                Bob Corp Technologies Pvt. Ltd.
              </h4>
              <p className="text-xs text-[#4B5563] leading-relaxed">
                Level 4, Horizon Towers, 100 Feet Road, Indiranagar, Bengaluru, Karnataka 560038, India
              </p>
              <div className="text-[11px] text-[#6B7280] pt-2 border-t border-[#F3F4F6]">
                Testing infrastructure hosted across ISO 27001 / SOC 2 certified local data centers.
              </div>
            </Card>

            <div className="p-4 rounded-xl bg-[#E6F0FF]/50 border border-[#B8D5FF] text-xs text-[#0051C3] space-y-1">
              <div className="font-bold">Need emergency vulnerability verification?</div>
              <div>We reserve rapid-response pods for high-risk zero-days or imminent vendor audit deadlines.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
