import React, { useEffect } from 'react';
import { XIcon } from './Icons';

export interface DialogProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: React.ReactNode;
}

export const Dialog: React.FC<DialogProps> = ({
  isOpen,
  onClose,
  title,
  description,
  children,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog Card */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
        className="relative w-full max-w-lg rounded-xl bg-white border border-[#E5E7EB] shadow-2xl p-6 sm:p-8 z-10 animate-fade-up max-h-[90vh] overflow-y-auto"
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-[#6B7280] hover:text-[#111827] p-1 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-[#0051C3]"
          aria-label="Close dialog"
        >
          <XIcon size={20} />
        </button>

        <div className="mb-6">
          <h2 id="dialog-title" className="text-xl font-bold text-[#111827]">
            {title}
          </h2>
          {description && (
            <p className="mt-1 text-sm text-[#4B5563]">{description}</p>
          )}
        </div>

        <div>{children}</div>
      </div>
    </div>
  );
};
