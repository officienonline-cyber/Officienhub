import React from 'react';
import { PillarMotif } from './PillarMotif';

interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
}

export const SectionLabel: React.FC<SectionLabelProps> = ({ children, className = '' }) => {
  return (
    <div className={`inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-[#F4F9FF] border border-[#DCEAFB] ${className}`}>
      <PillarMotif size={14} />
      <span className="label-mono text-[#3E5878] tracking-widest uppercase font-mono font-semibold text-xs">
        {children}
      </span>
    </div>
  );
};
