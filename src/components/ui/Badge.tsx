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
    info: 'bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0] font-medium',
    neutral: 'bg-[#F1F5F9] text-[#334155] border border-[#E2E8F0]',
    success: 'bg-[#ECFDF5] text-[#065F46] border border-[#A7F3D0]',
    warning: 'bg-[#FFFBEB] text-[#92400E] border border-[#FDE68A]',
    critical: 'bg-[#FEF2F2] text-[#991B1B] border border-[#FECACA]',
    outline: 'bg-transparent text-[#475569] border border-[#CBD5E1]',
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
