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
    default: 'bg-white border border-[#E2E8F0] text-[#0B1220] shadow-[0_1px_3px_rgba(0,0,0,0.04)]',
    subtle: 'bg-[#F8FAFC] border border-[#E2E8F0] text-[#0B1220]',
    dark: 'bg-[#0B1220] border border-[#1F2B45] text-white',
    outline: 'bg-transparent border border-[#E2E8F0] text-[#0B1220]',
  }[variant];

  const hoverStyles = hoverable
    ? 'transition-all duration-200 hover:border-[#047857]/40 hover:shadow-[0_4px_16px_rgba(4,120,87,0.08)] hover:-translate-y-0.5 cursor-pointer'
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
