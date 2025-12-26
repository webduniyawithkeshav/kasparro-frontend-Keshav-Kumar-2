import React from 'react';

type SnapshotCardProps = {
  label: string;
  value: string | number;
  trend?: string;
  trendUp?: boolean;
};

export default function SnapshotCard({ label, value, trend, trendUp }: SnapshotCardProps) {
  return (
    <div className="flex flex-col p-6 bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow duration-200">
      <h3 className="text-xs font-medium text-gray-400 dark:text-gray-500 uppercase tracking-widest leading-none mb-4">
        {label}
      </h3>
      <div className="flex items-end justify-between">
        <div className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
          {value}
        </div>
        {trend && (
          <div className={`text-[11px] font-medium px-2 py-0.5 rounded-full border ${trendUp ? 'bg-green-50 border-green-100 text-green-600 dark:bg-green-900/10 dark:border-green-800/50 dark:text-green-400' : 'bg-red-50 border-red-100 text-red-600 dark:bg-red-900/10 dark:border-red-800/50 dark:text-red-400'}`}>
            {trend}
          </div>
        )}
      </div>
    </div>
  );
}
