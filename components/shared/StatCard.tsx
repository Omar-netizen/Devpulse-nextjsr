"use client";

import React from 'react';

export interface StatCardProps {
  title: string;
  value: string | number;
  icon?: React.ElementType;
}

export default function StatCard({ title, value, icon: Icon }: StatCardProps) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 border border-slate-200 dark:border-slate-700 transition-all cursor-default">
      {Icon && (
        <div className="mb-3 text-sky-500">
          <Icon size={22} />
        </div>
      )}

      <h3 className="m-0 text-[13px] font-medium text-slate-500 dark:text-slate-400 tracking-wider uppercase">
        {title}
      </h3>

      <p className="mt-2.5 mb-0 text-[32px] font-bold text-slate-900 dark:text-slate-100 leading-tight tracking-tight">
        {value}
      </p>
    </div>
  );
}
