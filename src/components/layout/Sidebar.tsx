"use client";

import { LayoutDashboard, CheckSquare, Newspaper, Cloud, Settings } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/tasks', icon: CheckSquare, label: 'Tasks' },
  { href: '/news', icon: Newspaper, label: 'News' },
  { href: '/weather', icon: Cloud, label: 'Weather' },
  { href: '/settings', icon: Settings, label: 'Settings' },
];

export function Sidebar() {
  const pathname = usePathname();
  
  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-white/5 bg-[#0b0e14] transition-all">
      <div className="flex h-full flex-col overflow-y-auto px-4 py-8">
        <div className="mb-10 px-4 flex items-center gap-3">
          <div className="p-2 bg-[#1c1f26] rounded-xl border border-white/5 shadow-2xl">
            <Cloud className="h-6 w-6 text-[#3eadff]" />
          </div>
          <span className="text-xl font-black tracking-tight italic text-white selection:bg-[#3eadff]/30">Aura</span>
        </div>
        
        <nav className="flex-1 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-4 rounded-2xl px-4 py-3 text-sm font-bold transition-all group",
                  isActive 
                    ? "bg-[#1c1f26] text-white shadow-lg border border-white/5" 
                    : "text-[#9399a2] hover:bg-white/5 hover:text-white"
                )}
              >
                <Icon className={cn(
                  "h-5 w-5 transition-transform group-hover:scale-110",
                  isActive ? "text-[#3eadff]" : "text-[#9399a2]"
                )} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto px-4">
          <div className="p-6 rounded-[2rem] bg-gradient-to-br from-[#1c1f26] to-[#0b0e14] border border-white/5 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-20 h-20 bg-[#3eadff]/10 blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:bg-[#3eadff]/20 transition-all duration-700" />
            <p className="text-[10px] font-black uppercase tracking-widest text-[#9399a2] mb-1">Status</p>
            <p className="text-sm font-bold text-white flex items-center gap-2">
               <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
               Spectral System
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
