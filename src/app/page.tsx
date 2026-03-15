"use client";

import { useState, useEffect } from "react";
import { WeatherStrip } from "@/components/weather/WeatherCard";
import { NewsHero, NewsList, NewsFeed } from "@/components/news/NewsFeed";
import { useNews } from "@/hooks/useNews";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, Bell, Settings, Cloud, Zap, ArrowRight, Activity } from "lucide-react";

function LiveGreeting() {
  const [mounted, setMounted] = useState(false);
  const [timeState, setTimeState] = useState({ greeting: "Good Day", dateStr: "" });

  useEffect(() => {
    setMounted(true);
    const updateTime = () => {
      const now = new Date();
      const hour = now.getHours();
      
      let greeting = "Good Evening";
      if (hour >= 5 && hour < 12) greeting = "Good Morning";
      else if (hour >= 12 && hour < 17) greeting = "Good Afternoon";

      const dateStr = new Intl.DateTimeFormat("en-US", {
        weekday: "long", month: "long", day: "numeric", 
        hour: "numeric", minute: "2-digit", hour12: true
      }).format(now);

      setTimeState({ greeting, dateStr: dateStr.replace(" at ", " • ") });
    };

    updateTime();
    const interval = setInterval(updateTime, 60000); // update every minute
    return () => clearInterval(interval);
  }, []);

  if (!mounted) {
    return (
      <>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-transparent">Good Day</h1>
        <p className="text-transparent text-sm font-medium tracking-wide uppercase">Loading date and time...</p>
      </>
    );
  }

  return (
    <>
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight">{timeState.greeting}</h1>
      <p className="text-white/40 text-sm font-medium tracking-wide uppercase">{timeState.dateStr}</p>
    </>
  );
}

export default function DashboardPage() {
  const { data: allArticles, isLoading: isNewsLoading } = useNews('All');

  return (
    <div className="min-h-screen text-white font-sans selection:bg-[#3eadff]/30 relative overflow-x-hidden">
      
      {/* Subtle Background Elements */}
      <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-[#3eadff]/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none z-0" />

      <div className="max-w-[1400px] mx-auto px-6 pt-0 pb-12 lg:px-12 lg:pb-20 space-y-6 relative z-10">
        
        {/* 1. Minimal Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="space-y-2">
            <LiveGreeting />
          </div>
          
          <div className="flex items-center gap-4 bg-white/5 p-2 rounded-2xl border border-white/5">
            <button className="p-3 hover:bg-white/10 rounded-xl transition-colors text-white/60 hover:text-white">
                <Search className="h-5 w-5" />
            </button>
            <button className="p-3 hover:bg-white/10 rounded-xl transition-colors text-white/60 hover:text-white relative">
                <Bell className="h-5 w-5" />
                <span className="absolute top-3 right-3 h-2 w-2 bg-[#3eadff] rounded-full border-2 border-[#0b0e14]" />
            </button>
            <div className="h-6 w-px bg-white/10 mx-2" />
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#3eadff] to-[#3eadff]/40 flex items-center justify-center font-bold text-black text-sm">
                AU
            </div>
          </div>
        </div>

        {/* 2. Top News Grid (Hero + Trending Now) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Story Hero */}
          <div className="lg:col-span-8 h-[500px] md:h-[600px]">
            {isNewsLoading ? (
              <Skeleton className="w-full h-full rounded-3xl bg-[#161a22]" />
            ) : allArticles?.[0] ? (
              <NewsHero article={allArticles[0]} />
            ) : null}
          </div>

          {/* Trending Now */}
          <div className="lg:col-span-4">
              {isNewsLoading ? (
                  <Skeleton className="w-full h-full rounded-3xl bg-[#161a22]" />
              ) : allArticles ? (
                  <NewsList articles={allArticles.slice(1, 6)} title="Trending Now" />
              ) : null}
          </div>
        </div>

        {/* 3. Surgical Atmodynamic Strip (Refined Horizontal Integration) */}
        <div className="py-2">
            <WeatherStrip />
        </div>

        {/* 4. Infinite Modern Feed */}
        <div className="space-y-12">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="h-8 w-1.5 bg-[#3eadff] rounded-full" />
                    <h2 className="text-3xl font-bold tracking-tight text-white">Latest Intelligence</h2>
                </div>
                <div className="flex items-center gap-3 text-xs font-bold text-white/40 uppercase tracking-widest">
                    <Zap className="h-4 w-4 text-emerald-500" />
                    <span>Real-time Sync Active</span>
                </div>
            </div>

            <NewsFeed />
        </div>

        {/* 5. Minimal Footer */}
        <div className="pt-24 pb-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-4">
                <div className="h-8 w-8 bg-white/5 rounded-lg flex items-center justify-center border border-white/10">
                    <Zap className="h-4 w-4 text-[#3eadff]" />
                </div>
                <span className="text-sm font-bold tracking-tight text-white/60 italic">AURA MODERN DASHBOARD - 2.5.0</span>
            </div>
            
            <div className="flex gap-8 text-[10px] font-bold text-white/20 uppercase tracking-widest">
                <span>© 2026 Aura Hub</span>
                <span className="hover:text-white/60 cursor-pointer transition-colors">Documentation</span>
                <span className="hover:text-white/60 cursor-pointer transition-colors">Protocols</span>
            </div>
        </div>
      </div>
    </div>
  );
}
