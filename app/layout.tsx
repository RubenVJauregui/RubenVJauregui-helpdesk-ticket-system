import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Ticket Portal',
  description: 'WMS Ticket Portal — Workflow Request System',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className="dark h-full"><body>{children}</body></html>;
}
