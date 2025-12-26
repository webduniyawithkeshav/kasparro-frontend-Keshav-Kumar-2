"use client";
import Link from 'next/link';
import useBrandStore from '../../store/useBrandStore';

export default function Sidebar() {
  const brands = useBrandStore(s => s.brands);
  const selectedBrandId = useBrandStore(s => s.selectedBrandId);
  const setSelectedBrand = useBrandStore(s => s.setSelectedBrand);

  return (
    <aside className="w-56 bg-white dark:bg-gray-900 border-r dark:border-gray-800 min-h-screen p-4 transition-colors duration-300">
      <div className="font-bold text-lg">Product</div>

      <div className="mt-8">
        <div className="px-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">Workspaces</div>
        <div className="mt-3 space-y-1">
          {brands.map(b => {
            const isKasparro = b.id === 'kasparro';
            const isSelected = selectedBrandId === b.id;
            return (
              <button
                key={b.id}
                onClick={() => setSelectedBrand(b.id)}
                className={`w-full group flex items-center justify-between px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 ${isSelected
                    ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
              >
                <div className="flex items-center gap-2">
                  {isKasparro && (
                    <span className="flex h-2 w-2 rounded-full bg-blue-600 dark:bg-blue-400" />
                  )}
                  <span className={isKasparro ? 'font-bold' : ''}>{b.name}</span>
                </div>
                {isKasparro && (
                  <span className="text-[10px] bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 px-1.5 py-0.5 rounded border border-blue-200 dark:border-blue-800">
                    PRO
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <nav className="mt-6 space-y-2 text-sm">
        <Link href="/" className="block text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">Home</Link>
        <Link href="/platform" className="block text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">Platform</Link>
        <Link href="/app/dashboard" className="block text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">Dashboard</Link>
        <Link href="/app/audit" className="block text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">Audit</Link>
        <Link href="/app/architecture" className="block text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">Architecture</Link>
        <Link href="/about" className="block text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">About</Link>
      </nav>
    </aside >
  )
}
