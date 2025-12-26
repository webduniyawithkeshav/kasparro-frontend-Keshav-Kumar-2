import React from 'react';

type ScoreCardProps = {
  title: string;
  value: string | number;
  description?: string;
};

export default function ScoreCard({ title, value, description }: ScoreCardProps) {
  const isNumber = typeof value === 'number';
  let colorClass = 'text-gray-900';
  let bgClass = 'bg-gray-50';

  if (isNumber) {
    if (value >= 80) {
      colorClass = 'text-green-600 dark:text-green-400';
    } else if (value >= 50) {
      colorClass = 'text-yellow-600 dark:text-yellow-400';
    } else {
      colorClass = 'text-red-600 dark:text-red-400';
    }
  }

  return (
    <div className="flex flex-col p-5 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
      <span className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-widest">{title}</span>
      <div className="mt-2 flex items-baseline">
        <span className={`text-4xl font-bold ${colorClass}`}>
          {value}
        </span>
        {isNumber && <span className="ml-1 text-sm text-gray-400 dark:text-gray-500">/ 100</span>}
      </div>
      {description && <p className="mt-2 text-sm text-gray-400 dark:text-gray-500">{description}</p>}
    </div>
  );
}
