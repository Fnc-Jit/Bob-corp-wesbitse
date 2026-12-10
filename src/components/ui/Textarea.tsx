import React from 'react';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(({
  label,
  error,
  helperText,
  className = '',
  id,
  required,
  rows = 4,
  ...props
}, ref) => {
  const textareaId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={textareaId} className="block text-sm font-medium text-[#334155] mb-1.5">
          {label} {required && <span className="text-[#DC2626]">*</span>}
        </label>
      )}
      <textarea
        ref={ref}
        id={textareaId}
        rows={rows}
        required={required}
        className={`w-full px-3.5 py-2.5 text-sm rounded-[6px] border bg-white text-[#0B1220] placeholder:text-[#94A3B8] transition-colors focus:outline-none focus:ring-2 focus:ring-[#047857] focus:border-[#047857] ${
          error
            ? 'border-[#DC2626] focus:ring-[#DC2626] focus:border-[#DC2626]'
            : 'border-[#CBD5E1] hover:border-[#94A3B8]'
        } ${className}`}
        {...props}
      />
      {error ? (
        <p className="mt-1.5 text-xs text-[#DC2626]">{error}</p>
      ) : helperText ? (
        <p className="mt-1.5 text-xs text-[#64748B]">{helperText}</p>
      ) : null}
    </div>
  );
});

Textarea.displayName = 'Textarea';
