import React from 'react';

export default function SectionTitle({ title }: { title: React.ReactNode }) {
  return (
    <div className="mb-4">
      <h2
        className="m-0 text-[22px] font-semibold text-slate-900 dark:text-slate-100 tracking-tight leading-snug"
      >
        {title}
      </h2>
      <div
        className="w-10 h-[3px] bg-gradient-to-r from-blue-500 to-indigo-500 rounded-sm mt-2"
      />
    </div>
  );
}
