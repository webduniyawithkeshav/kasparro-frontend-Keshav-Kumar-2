"use client";
import type { AuditModule } from '../../types/audit';
import useAuditStore from '../../store/useAuditStore';

type ModuleSidebarProps = {
  modules?: AuditModule[];
  selectedId?: string | null;
  onSelect?: (id: string | null) => void;
  className?: string;
  itemClassName?: string;
};

export default function ModuleSidebar({ modules: modulesProp, selectedId: selectedIdProp, onSelect, className = '', itemClassName = '' }: ModuleSidebarProps) {
  const modules = modulesProp ?? useAuditStore(s => s.report.modules) as AuditModule[];
  const selectedId = selectedIdProp ?? useAuditStore(s => s.selectedModuleId);
  const setSelected = onSelect ?? useAuditStore(s => s.setSelectedModule);

  return (
    <aside className={`w-72 border-r bg-gray-50/50 dark:bg-gray-900/50 dark:border-gray-800 p-4 transition-colors duration-300 backdrop-blur-xl ${className}`} aria-label={"module-sidebar"}>
      <div className="space-y-2">
        {modules.map(m => {
          const isSelected = m.id === selectedId;
          return (
            <button
              key={m.id}
              data-module-id={m.id}
              onClick={() => setSelected(m.id)}
              aria-pressed={isSelected}
              className={`w-full text-left px-4 py-3 rounded-lg flex items-start gap-3 transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900 ${isSelected
                  ? 'bg-white dark:bg-gray-800 shadow-md ring-1 ring-black/5 dark:ring-white/5 translate-x-1'
                  : 'hover:bg-white/60 dark:hover:bg-gray-800/60 hover:shadow-sm'
                } ${itemClassName}`}>

              <div className={`mt-0.5 w-1.5 h-1.5 rounded-full transition-colors duration-200 ${isSelected ? 'bg-blue-500' : 'bg-gray-300 dark:bg-gray-700 group-hover:bg-gray-400'}`} />

              <div className="flex-1">
                <div className={`font-medium text-sm leading-none mb-1.5 ${isSelected ? 'text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-400'}`}>{m.name}</div>
                <div className="text-xs text-gray-500 dark:text-gray-500 line-clamp-1">{m.insights?.[0] ?? 'No insights available'}</div>
              </div>
              <div className={`text-xs font-semibold tabular-nums ${isSelected ? 'text-gray-900 dark:text-white' : 'text-gray-400 dark:text-gray-600'}`}>
                {m.score}%
              </div>
            </button>
          );
        })}
      </div>
    </aside>
  );
}