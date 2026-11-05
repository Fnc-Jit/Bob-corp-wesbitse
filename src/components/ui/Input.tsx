import React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(({
  label,
  error,
  helperText,
  className = '',
  id,
  required,
  ...props
}, ref) => {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="block text-sm font-medium text-[#374151] mb-1.5">
          {label} {required && <span className="text-[#DC2626]">*</span>}
        </label>
      )}
      <input
        ref={ref}
        id={inputId}
        required={required}
        className={`w-full px-3.5 py-2.5 text-sm rounded-[6px] border bg-white text-[#111827] placeholder:text-[#9CA3AF] transition-colors focus:outline-none focus:ring-2 focus:ring-[#0051C3] focus:border-[#0051C3] ${
          error
            ? 'border-[#DC2626] focus:ring-[#DC2626] focus:border-[#DC2626]'
            : 'border-[#D1D5DB] hover:border-[#9CA3AF]'
        } ${className}`}
        {...props}
      />
      {error ? (
        <p className="mt-1.5 text-xs text-[#DC2626]">{error}</p>
      ) : helperText ? (
        <p className="mt-1.5 text-xs text-[#6B7280]">{helperText}</p>
      ) : null}
    </div>
  );
});

Input.displayName = 'Input';
