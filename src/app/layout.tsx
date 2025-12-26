import '../styles/globals.css';
import type { ReactNode } from 'react';
import AppShell from '../components/layout/AppShell';
import { ThemeProvider } from '../components/layout/ThemeProvider';

export const metadata = {
  title: 'Product Dashboard',
  description: 'Demo dashboard'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <AppShell>{children}</AppShell>
        </ThemeProvider>
      </body>
    </html>
  );
}
