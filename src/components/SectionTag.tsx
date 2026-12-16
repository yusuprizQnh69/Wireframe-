import React from 'react';

interface SectionTagProps {
  number: string;
  title: string;
  htmlRef: string;
  visible: boolean;
}

export const SectionTag: React.FC<SectionTagProps> = ({
  number,
  title,
  htmlRef,
  visible,
}) => {
  if (!visible) return null;

  return (
    <div className="flex items-center justify-between gap-4 px-4 py-1.5 bg-slate-100 border-b border-slate-200 text-xs">
      <div className="flex items-center gap-2 font-medium text-slate-700">
        <span className="font-mono text-blue-700 tabular-nums">{number}.</span>
        <span>{title}</span>
      </div>
      <span className="font-mono text-[11px] text-slate-500 truncate">{htmlRef}</span>
    </div>
  );
};
