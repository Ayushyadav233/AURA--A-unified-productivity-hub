import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/layout/Providers';
import { Sidebar } from '@/components/layout/Sidebar';
import { Topbar } from '@/components/layout/Topbar';
import { cn } from '@/lib/utils';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Productivity Hub',
  description: 'A Next.js 14 Dashboard integrating Weather, News, and Tasks.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn(inter.className, "antialiased relative overflow-x-hidden min-h-screen")}>
        {/* Aesthetic Background Blobs */}
        <div className="fixed -top-24 -left-24 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none z-[-1]" />
        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[150px] pointer-events-none z-[-1]" />
        <div className="fixed -bottom-24 -right-24 w-96 h-96 bg-orange-500/10 rounded-full blur-[120px] pointer-events-none z-[-1]" />
        
        <Providers>
          <Sidebar />
          <div className="flex flex-col sm:ml-64 relative z-10 bg-[#0b0e14] min-h-screen">
            <Topbar />
            <main className="flex-1">
              {children}
            </main>
          </div>
        </Providers>
      </body>
    </html>
  );
}
