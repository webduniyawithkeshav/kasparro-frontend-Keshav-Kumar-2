import React from 'react';

type SnapshotCardProps = {
  label: string;
  value: string | number;
  trend?: string;
  trendUp?: boolean;
};

export default function SnapshotCard({ label, value, trend, trendUp }: SnapshotCardProps) {
  return (
    <div className="group flex flex-col p-6 bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-lg transition-all duration-300 hover:border-gray-200 dark:hover:border-gray-700">
      <h3 className="text-[11px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-4 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
        {label}
      </h3>
      <div className="flex items-end justify-between">
        <div className="text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight leading-none">
          {value}
        </div>
        {trend && (
          <div className={`flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${trendUp
              ? 'bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400'
              : 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400'
            }`}>
            {trendUp ? '↑' : '↓'} {trend}
          </div>
        )}
      </div>
    </div>
  );
}
