import type { ReactNode } from 'react';

export default function AppAreaLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <div className="p-6 bg-white shadow-sm rounded-md m-6">{children}</div>
    </div>
  );
}
