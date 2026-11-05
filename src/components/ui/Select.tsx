import React from 'react';
import { ChevronDownIcon } from './Icons';

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  helperText?: string;
  options: { label: string; value: string }[];
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(({
  label,
  error,
  helperText,
  options,
  className = '',
  id,
  required,
  ...props
}, ref) => {
  const selectId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={selectId} className="block text-sm font-medium text-[#374151] mb-1.5">
          {label} {required && <span className="text-[#DC2626]">*</span>}
        </label>
      )}
      <div className="relative">
        <select
          ref={ref}
          id={selectId}
          required={required}
          className={`w-full px-3.5 py-2.5 text-sm rounded-[6px] border bg-white text-[#111827] appearance-none transition-colors focus:outline-none focus:ring-2 focus:ring-[#0051C3] focus:border-[#0051C3] pr-10 ${
            error
              ? 'border-[#DC2626] focus:ring-[#DC2626] focus:border-[#DC2626]'
              : 'border-[#D1D5DB] hover:border-[#9CA3AF]'
          } ${className}`}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-[#6B7280]">
          <ChevronDownIcon size={16} />
        </div>
      </div>
      {error ? (
        <p className="mt-1.5 text-xs text-[#DC2626]">{error}</p>
      ) : helperText ? (
        <p className="mt-1.5 text-xs text-[#6B7280]">{helperText}</p>
      ) : null}
    </div>
  );
});

Select.displayName = 'Select';
