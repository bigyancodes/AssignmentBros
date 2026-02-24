import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Elite Assignment Services - Professional Essays & Projects',
  description: 'Get an instant quote for your assignments, coding projects, and dissertations.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={`${inter.className} min-h-screen antialiased bg-gray-50 selection:bg-brand-200 selection:text-brand-900`}>
        <main>
          {children}
        </main>
      </body>
    </html>
  );
}
