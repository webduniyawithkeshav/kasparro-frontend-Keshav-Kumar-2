"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import useBrandStore from '../../store/useBrandStore';

export default function Sidebar() {
  const brands = useBrandStore(s => s.brands);
  const selectedBrandId = useBrandStore(s => s.selectedBrandId);
  const setSelectedBrand = useBrandStore(s => s.setSelectedBrand);
  const pathname = usePathname();

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/platform', label: 'Platform' },
    { href: '/app/dashboard', label: 'Dashboard' },
    { href: '/app/audit', label: 'Audit' },
    { href: '/app/architecture', label: 'Architecture' },
    { href: '/about', label: 'About' },
  ];

  return (
    <aside className="w-56 bg-white dark:bg-gray-900 border-r dark:border-gray-800 min-h-screen p-4 transition-colors duration-300 flex flex-col">
      <div className="font-bold text-lg px-2 text-gray-900 dark:text-white">Product</div>

      <div className="mt-8">
        <div className="px-2 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Workspaces</div>
        <div className="space-y-1">
          {brands.map(b => {
            const isKasparro = b.id === 'kasparro';
            const isSelected = selectedBrandId === b.id;
            return (
              <button
                key={b.id}
                onClick={() => setSelectedBrand(b.id)}
                className={`w-full group flex items-center justify-between px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1 dark:focus-visible:ring-offset-gray-900 ${isSelected
                  ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'
                  }`}
              >
                <div className="flex items-center gap-2">
                  {isKasparro && (
                    <span className="flex h-2 w-2 rounded-full bg-blue-600 dark:bg-blue-400 shadow-sm" />
                  )}
                  <span className={isKasparro ? 'font-bold' : ''}>{b.name}</span>
                </div>
                {isKasparro && (
                  <span className="text-[10px] bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 px-1.5 py-0.5 rounded border border-blue-200 dark:border-blue-800 group-hover:border-blue-300 dark:group-hover:border-blue-700 transition-colors">
                    PRO
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <nav className="mt-8 space-y-1">
        <div className="px-2 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Navigation</div>
        {navLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`block px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1 dark:focus-visible:ring-offset-gray-900 ${isActive
                  ? 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800/50 hover:text-gray-900 dark:hover:text-gray-200'
                }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
    </aside >
  )
}
