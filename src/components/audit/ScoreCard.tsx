type ScoreCardProps = {
  title: string;
  value: string | number;
  description?: string;
};

// Helper to derive semantic state from numeric value
function getScoreState(value: number) {
  if (value >= 80) return { label: 'Strong', color: 'text-emerald-700 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-900/20' };
  if (value >= 50) return { label: 'Moderate', color: 'text-amber-700 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-900/20' };
  return { label: 'Weak', color: 'text-rose-700 dark:text-rose-400', bg: 'bg-rose-50 dark:bg-rose-900/20' };
}

export default function ScoreCard({ title, value, description }: ScoreCardProps) {
  const isNumber = typeof value === 'number';

  // Default styling for non-numeric values
  let visualState = {
    label: '',
    color: 'text-gray-900 dark:text-gray-100',
    bg: 'bg-gray-50 dark:bg-gray-800'
  };

  if (isNumber) {
    visualState = getScoreState(value);
  }

  return (
    <div className={`flex flex-col p-5 rounded-xl border border-gray-100 dark:border-gray-800 ${isNumber ? visualState.bg : 'bg-white dark:bg-gray-800'} transition-colors duration-200`}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-widest">{title}</span>
        {isNumber && (
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide bg-white/50 dark:bg-black/20 ${visualState.color}`}>
            {visualState.label}
          </span>
        )}
      </div>

      <div className="mt-3 flex items-baseline">
        <span className={`text-4xl font-bold tracking-tight ${visualState.color}`}>
          {value}
        </span>
        {isNumber && <span className="ml-1 text-sm font-medium text-gray-400 dark:text-gray-500">/ 100</span>}
      </div>

      {description && <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 leading-snug">{description}</p>}
    </div>
  );
}
