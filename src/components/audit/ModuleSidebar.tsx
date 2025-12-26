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
    <aside className={`w-72 border-r bg-gray-50 dark:bg-gray-900 dark:border-gray-800 p-4 transition-colors duration-300 ${className}`} aria-label={"module-sidebar"}>
      <div className="space-y-2">
        {modules.map(m => {
          const isSelected = m.id === selectedId;
          return (
            <button
              key={m.id}
              data-module-id={m.id}
              onClick={() => setSelected(m.id)}
              aria-pressed={isSelected}
              className={`w-full text-left px-3 py-2 rounded flex items-start gap-3 transition-all duration-200 ease-in-out hover:translate-x-1 focus:outline-none focus:ring-2 focus:ring-blue-500/50 ${isSelected ? 'bg-white dark:bg-gray-800 shadow-sm border-l-4 border-blue-500 scale-100' : 'hover:bg-gray-100 dark:hover:bg-gray-800 border-l-4 border-transparent active:scale-95'} ${itemClassName}`}>
              <div className="flex-1">
                <div className={`font-medium text-sm ${isSelected ? 'text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-400'}`}>{m.name}</div>
                <div className="text-xs text-gray-500 dark:text-gray-500">{m.insights?.[0] ?? ''}</div>
              </div>
              <div className={`text-sm ${isSelected ? 'text-gray-900 dark:text-white' : 'text-gray-700 dark:text-gray-400'}`}>{m.score}%</div>
            </button>
          );
        })}
      </div>
    </aside>
  );
}