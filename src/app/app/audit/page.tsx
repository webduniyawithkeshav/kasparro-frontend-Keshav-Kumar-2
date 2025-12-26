import ModuleSidebar from '../../../components/audit/ModuleSidebar';
import ModuleDetails from '../../../components/audit/ModuleDetails';

export default function AuditPage() {
  return (
    <main className="p-6">
      <h3 className="text-lg font-semibold">Audit</h3>

      <div className="mt-4 flex gap-6">
        <ModuleSidebar />

        <div className="flex-1">
          <div className="bg-white p-4 rounded shadow-sm">
            <ModuleDetails />
          </div>
        </div>
      </div>
    </main>
  );
}
