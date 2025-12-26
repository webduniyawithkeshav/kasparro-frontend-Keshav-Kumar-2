import { create } from 'zustand';
import data from '../data/audit/content.json';
import type { AuditReport, AuditModule } from '../types/audit';

type AuditState = {
  report: AuditReport;
  selectedModuleId: string | null;
  setSelectedModule: (id: string | null) => void;
  selectedModule: () => AuditModule | undefined;
};

const useAuditStore = create<AuditState>((set, get) => ({
  report: data as AuditReport,
  selectedModuleId: ((data as AuditReport).modules?.[0]?.id) ?? null,
  setSelectedModule: (id: string | null) => set({ selectedModuleId: id }),
  selectedModule: () => get().report.modules.find(m => m.id === get().selectedModuleId)
}));

export default useAuditStore;
