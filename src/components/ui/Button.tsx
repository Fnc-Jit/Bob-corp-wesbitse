import React from 'react';
import { ArrowRightIcon } from './Icons';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'link';
  size?: 'sm' | 'md' | 'lg';
  iconRight?: boolean;
  children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({
  variant = 'primary',
  size = 'md',
  iconRight = false,
  className = '',
  children,
  disabled,
  ...props
}, ref) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-150 rounded-[6px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#047857] focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none select-none';

  const sizeStyles = {
    sm: 'text-xs px-3 py-1.5 gap-1.5 h-8',
    md: 'text-sm px-4 py-2 gap-2 h-10',
    lg: 'text-base px-6 py-3 gap-2.5 h-12',
  }[size];

  const variantStyles = {
    primary: 'bg-[#047857] text-white hover:bg-[#065F46] active:bg-[#064E3B] shadow-sm',
    secondary: 'bg-white text-[#0B1220] border border-[#E2E8F0] hover:bg-[#F8FAFC] active:bg-[#F1F5F9] shadow-sm',
    outline: 'bg-transparent text-[#047857] border border-[#047857] hover:bg-[#ECFDF5] active:bg-[#D1FAE5]',
    ghost: 'bg-transparent text-[#0B1220] hover:bg-[#F1F5F9] active:bg-[#E2E8F0]',
    link: 'bg-transparent text-[#047857] hover:text-[#065F46] hover:underline p-0 h-auto rounded-none',
  }[variant];

  return (
    <button
      ref={ref}
      className={`${baseStyles} ${sizeStyles} ${variantStyles} ${className}`}
      disabled={disabled}
      {...props}
    >
      <span>{children}</span>
      {iconRight && <ArrowRightIcon size={size === 'sm' ? 14 : 16} className="transition-transform group-hover:translate-x-0.5" />}
    </button>
  );
});

Button.displayName = 'Button';
