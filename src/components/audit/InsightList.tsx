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
    <section className={`space-y-3 ${className}`} aria-label="insights">
      <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 uppercase tracking-wider">
        Insights
      </h3>
      <div className="bg-blue-50/50 dark:bg-blue-900/10 rounded-xl p-1">
        <ul className="space-y-1">
          {insights.map((insight, idx) => (
            <li key={idx} className="flex gap-3 items-start p-3 bg-white dark:bg-gray-800 rounded-lg border border-blue-100/50 dark:border-blue-800/30 shadow-sm">
              <span className="flex-shrink-0 w-1.5 h-1.5 mt-2 rounded-full bg-blue-500" />
              <span className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{insight}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
