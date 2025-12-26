import { create } from 'zustand';
import { getAuditReport } from '../lib/data/audit';
import type { AuditReport, AuditModule } from '../types/audit';

type AuditState = {
  report: AuditReport;
  selectedModuleId: string | null;
  setSelectedModule: (id: string | null) => void;
  selectedModule: () => AuditModule | undefined;
};

const useAuditStore = create<AuditState>((set, get) => {
  // Initialize with data from our new service layer
  const initialReport = getAuditReport('default-brand');

  return {
    report: initialReport,
    selectedModuleId: initialReport.modules?.[0]?.id ?? null,
    setSelectedModule: (id: string | null) => set({ selectedModuleId: id }),
    selectedModule: () => get().report.modules.find(m => m.id === get().selectedModuleId)
  };
});

export default useAuditStore;
