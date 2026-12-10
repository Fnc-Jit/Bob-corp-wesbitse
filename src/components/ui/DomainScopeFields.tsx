import React from 'react';
import { Input } from './Input';
import { Select } from './Select';
import { SUBDOMAIN_COUNT_OPTIONS, calculateDomainEstimate } from '../../utils/pricing';

export interface DomainScopeFieldsProps {
  baseDomain: string;
  onBaseDomainChange: (value: string) => void;
  additionalSubdomains: string;
  onAdditionalSubdomainsChange: (value: string) => void;
  baseDomainError?: string;
  compact?: boolean;
}

/**
 * Reusable base domain + additional subdomains selector with live INR pricing estimate.
 */
export const DomainScopeFields: React.FC<DomainScopeFieldsProps> = ({
  baseDomain,
  onBaseDomainChange,
  additionalSubdomains,
  onAdditionalSubdomainsChange,
  baseDomainError,
  compact = false,
}) => {
  const estimate = calculateDomainEstimate(additionalSubdomains);

  return (
    <div className="space-y-3">
      <div className={compact ? 'grid grid-cols-1 gap-3' : 'grid grid-cols-1 sm:grid-cols-2 gap-4'}>
        <Input
          label="Base domain"
          placeholder="e.g. yourcompany.com"
          value={baseDomain}
          onChange={(e) => onBaseDomainChange(e.target.value)}
          error={baseDomainError}
        />
        <Select
          label="Number of additional subdomains"
          options={SUBDOMAIN_COUNT_OPTIONS}
          value={additionalSubdomains}
          onChange={(e) => onAdditionalSubdomainsChange(e.target.value)}
        />
      </div>

      <div className="rounded-lg bg-[#ECFDF5]/60 border border-[#A7F3D0] px-3.5 py-2.5">
        <div className="text-xs sm:text-sm font-bold text-[#047857]">
          {estimate.formattedEstimate}
        </div>
        <div className="text-[11px] text-[#475569] mt-0.5">
          Final scope is confirmed after your scoping call.
        </div>
      </div>
    </div>
  );
};
