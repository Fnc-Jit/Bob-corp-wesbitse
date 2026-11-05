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
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-150 rounded-[6px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0051C3] focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none select-none';

  const sizeStyles = {
    sm: 'text-xs px-3 py-1.5 gap-1.5 h-8',
    md: 'text-sm px-4 py-2 gap-2 h-10',
    lg: 'text-base px-6 py-3 gap-2.5 h-12',
  }[size];

  const variantStyles = {
    primary: 'bg-[#0051C3] text-white hover:bg-[#0043A4] active:bg-[#003585] shadow-sm',
    secondary: 'bg-white text-[#111827] border border-[#E5E7EB] hover:bg-[#F9FAFB] active:bg-[#F3F4F6] shadow-sm',
    outline: 'bg-transparent text-[#0051C3] border border-[#0051C3] hover:bg-[#E6F0FF] active:bg-[#d0e3ff]',
    ghost: 'bg-transparent text-[#111827] hover:bg-[#F3F4F6] active:bg-[#E5E7EB]',
    link: 'bg-transparent text-[#0051C3] hover:text-[#0043A4] hover:underline p-0 h-auto rounded-none',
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
