import React from 'react';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'info' | 'neutral' | 'success' | 'warning' | 'critical' | 'outline';
  size?: 'sm' | 'md';
  children: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  variant = 'neutral',
  size = 'md',
  className = '',
  children,
  ...props
}) => {
  const sizeStyles = {
    sm: 'text-[11px] px-2 py-0.5 leading-tight',
    md: 'text-xs px-2.5 py-1 leading-normal',
  }[size];

  const variantStyles = {
    info: 'bg-[#E6F0FF] text-[#0051C3] border border-[#B8D5FF] font-medium',
    neutral: 'bg-[#F3F4F6] text-[#374151] border border-[#E5E7EB]',
    success: 'bg-[#ECFDF5] text-[#065F46] border border-[#A7F3D0]',
    warning: 'bg-[#FFFBEB] text-[#92400E] border border-[#FDE68A]',
    critical: 'bg-[#FEF2F2] text-[#991B1B] border border-[#FECACA]',
    outline: 'bg-transparent text-[#4B5563] border border-[#D1D5DB]',
  }[variant];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-medium tracking-wide ${sizeStyles} ${variantStyles} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
};
