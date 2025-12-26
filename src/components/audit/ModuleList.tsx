"use client";
import ModuleDetails from './ModuleDetails';
import type { AuditModule } from '../../types/audit';
import useAuditStore from '../../store/useAuditStore';

export default function ModuleList(){
  const modules = useAuditStore(s => s.report.modules) as AuditModule[];
  const selectedModuleId = useAuditStore(s => s.selectedModuleId);
  const setSelectedModule = useAuditStore(s => s.setSelectedModule);

  return (
    <div className="space-y-4">
      {modules.map(m => {
        const selected = m.id === selectedModuleId;
        return (
          <div
            key={m.id}
            onClick={() => setSelectedModule(m.id)}
            className={`p-3 bg-white rounded shadow-sm cursor-pointer ${selected ? 'ring-2 ring-blue-200' : 'hover:bg-gray-50'}`}>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">{m.name}</div>
                <div className="text-sm text-gray-500">{m.insights?.[0] ?? ''}</div>
              </div>
              <div className="text-sm text-gray-700">Score: {m.score}%</div>
            </div>

            {selected && (
              <div className="mt-3"><ModuleDetails module={m} /></div>
            )}
          </div>
        );
      })}
    </div>
  )
}
