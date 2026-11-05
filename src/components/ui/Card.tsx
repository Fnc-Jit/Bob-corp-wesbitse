import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'subtle' | 'dark' | 'outline';
  hoverable?: boolean;
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
  variant = 'default',
  hoverable = false,
  className = '',
  children,
  ...props
}) => {
  const variantStyles = {
    default: 'bg-white border border-[#E5E7EB] text-[#111827] shadow-[0_1px_3px_rgba(0,0,0,0.04)]',
    subtle: 'bg-[#F9FAFB] border border-[#E5E7EB] text-[#111827]',
    dark: 'bg-[#0B132B] border border-[#1F2D52] text-white',
    outline: 'bg-transparent border border-[#E5E7EB] text-[#111827]',
  }[variant];

  const hoverStyles = hoverable
    ? 'transition-all duration-200 hover:border-[#0051C3]/40 hover:shadow-[0_4px_16px_rgba(0,81,195,0.08)] hover:-translate-y-0.5 cursor-pointer'
    : '';

  return (
    <div
      className={`rounded-lg p-6 ${variantStyles} ${hoverStyles} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
