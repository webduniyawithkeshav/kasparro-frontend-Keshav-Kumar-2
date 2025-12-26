import ThemeToggle from './ThemeToggle';

export default function Header() {
  return (
    <header className="p-4 border-b bg-white dark:bg-gray-900 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="text-sm text-gray-600 dark:text-gray-300">Workspace / User</div>
        <ThemeToggle />
      </div>
    </header>
  )
}
