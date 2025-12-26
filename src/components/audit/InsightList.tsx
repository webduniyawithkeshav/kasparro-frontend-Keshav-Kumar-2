import React from 'react';

type InsightListProps = {
  insights: string[];
  className?: string;
};

export default function InsightList({ insights, className = '' }: InsightListProps) {
  if (!insights || insights.length === 0) {
    return (
      <section className={`space-y-3 ${className}`} aria-label="insights">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 uppercase tracking-wider">
          Insights
        </h3>
        <div className="flex flex-col items-center justify-center py-6 px-4 text-center bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-gray-100 dark:border-gray-800">
          <p className="text-sm text-gray-500 dark:text-gray-400">No insights available for this module yet.</p>
        </div>
      </section>
    );
  }

  return (
    <section className={`space-y-4 ${className}`} aria-label="insights">
      <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest pl-1">
        Key Insights
      </h3>
      <div className="">
        <ul className="space-y-2">
          {insights.map((insight, idx) => (
            <li key={idx} className="group flex gap-3 items-start p-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-100 dark:border-gray-800 hover:border-blue-100 dark:hover:border-blue-900 transition-colors">
              <span className="flex-shrink-0 w-1.5 h-1.5 mt-2 rounded-full bg-blue-500 group-hover:scale-110 transition-transform" />
              <span className="text-sm text-gray-600 dark:text-gray-300 leading-7">{insight}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
