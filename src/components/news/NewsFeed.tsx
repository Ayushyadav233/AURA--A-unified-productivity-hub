"use client";

import { useInfiniteNews, Article, NewsCategory } from "@/hooks/useNews";
import { formatDistanceToNow } from "date-fns";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { Layers, ArrowUpRight, Activity, ExternalLink } from "lucide-react";
import { useState, useEffect } from "react";
import { useInView } from "react-intersection-observer";

export function NewsHero({ article }: { article: Article }) {
  return (
    <a 
      href={article.url} 
      target="_blank" 
      rel="noreferrer"
      className="group relative block w-full h-full overflow-hidden rounded-3xl bg-[#161a22] border border-white/5 transition-all duration-500 hover:border-white/20"
    >
      {article.urlToImage && (
        <div className="absolute inset-0 z-0">
          <img 
            src={article.urlToImage} 
            alt={article.title} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-60 group-hover:opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0e14] via-[#0b0e14]/40 to-transparent" />
        </div>
      )}
      
      <div className="absolute bottom-0 left-0 p-8 md:p-12 space-y-4 w-full z-10">
        <div className="flex items-center gap-4">
          <span className="text-[10px] bg-white/10 px-3 py-1 rounded-full text-white/80 font-bold uppercase tracking-widest backdrop-blur-md">
            {article.source.name}
          </span>
          <span className="text-[10px] text-white/40 font-bold uppercase tracking-widest">
            {article.category}
          </span>
        </div>
        
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight group-hover:text-[#3eadff] transition-colors">
          {article.title}
        </h2>
        
        <div className="flex items-end justify-between gap-8 pt-2">
            <p className="text-[#9399a2] text-sm md:text-base line-clamp-2 max-w-3xl">
                {article.description}
            </p>
            <ArrowUpRight className="h-6 w-6 text-white/40 group-hover:text-[#3eadff] transition-all group-hover:translate-x-1 group-hover:-translate-y-1" />
        </div>
      </div>
    </a>
  );
}

export function NewsList({ articles, title = "Trending" }: { articles: Article[], title?: string }) {
  return (
    <div className="bg-[#161a22] rounded-3xl p-8 border border-white/5 space-y-8 h-full">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-bold text-white/40 uppercase tracking-[0.3em]">{title}</h3>
        <Activity className="h-4 w-4 text-white/10" />
      </div>
      <div className="space-y-6 overflow-y-auto max-h-[800px] scrollbar-hide">
        {articles.map((article, i) => (
          <a 
            key={i} 
            href={article.url} 
            target="_blank" 
            rel="noreferrer"
            className="group block space-y-3 border-b border-white/5 pb-6 last:border-0 last:pb-0 transition-opacity hover:opacity-70"
          >
            <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-[#3eadff] uppercase tracking-wider">
                    {article.source.name}
                </span>
                <span className="text-[10px] text-white/20 font-bold uppercase tracking-widest">{formatDistanceToNow(new Date(article.publishedAt))} ago</span>
            </div>
            <h4 className="text-base font-bold leading-snug tracking-tight">
              {article.title}
            </h4>
          </a>
        ))}
      </div>
    </div>
  );
}

export function NewsGridCard({ article }: { article: Article }) {
  return (
    <a 
      href={article.url} 
      target="_blank" 
      rel="noreferrer"
      className="group relative flex flex-col rounded-2xl overflow-hidden bg-[#161a22] border border-white/5 hover:border-white/10 transition-all duration-500"
    >
      <div className="aspect-[16/10] overflow-hidden">
        {article.urlToImage && (
            <img 
            src={article.urlToImage} 
            alt={article.title} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-70 group-hover:opacity-90"
            />
        )}
      </div>
      <div className="p-6 space-y-3">
        <div className="flex items-center justify-between">
            <span className="text-[9px] bg-white/5 px-2 py-1 rounded text-white/60 font-bold uppercase tracking-widest">
                {article.source.name}
            </span>
            <span className="text-[9px] text-white/30 font-bold uppercase tracking-widest">
                {article.category}
            </span>
        </div>
        <h4 className="text-base font-bold leading-tight group-hover:text-[#3eadff] transition-colors line-clamp-2 tracking-tight">
          {article.title}
        </h4>
        <div className="pt-2 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <ExternalLink className="h-3 w-3 text-[#3eadff]" />
            <span className="text-[9px] font-bold text-[#3eadff] uppercase tracking-widest">Read More</span>
        </div>
      </div>
    </a>
  );
}

const CATEGORIES: NewsCategory[] = ['All', 'Technology', 'Sports', 'Business', 'World', 'Entertainment', 'Finance', 'Science', 'Health'];

export function NewsFeed({ category: dashboardCategory }: { category?: NewsCategory }) {
  const [activeCategory, setActiveCategory] = useState<NewsCategory>(dashboardCategory || 'All');
  const { 
    data, 
    isLoading, 
    fetchNextPage, 
    hasNextPage, 
    isFetchingNextPage 
  } = useInfiniteNews(activeCategory);
  
  const { ref, inView } = useInView();

  useEffect(() => {
    if (inView && hasNextPage) {
      fetchNextPage();
    }
  }, [inView, fetchNextPage, hasNextPage]);

  const articles = data?.pages.flatMap(page => page.articles) || [];

  return (
    <div className="space-y-12">
      <div className="flex flex-wrap items-center gap-3">
        <Layers className="h-5 w-5 text-white/20 mr-2" />
        <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(cat => (
                <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={cn(
                        "px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all",
                        activeCategory === cat 
                            ? "bg-white text-black" 
                            : "bg-white/5 text-white/40 hover:bg-white/10 hover:text-white"
                    )}
                >
                    {cat}
                </button>
            ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {articles.map((article, i) => (
          <NewsGridCard key={article.id + i} article={article} />
        ))}
        {(isLoading || isFetchingNextPage) && (
          Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="aspect-[16/10] rounded-2xl bg-[#161a22] animate-pulse" />
          ))
        )}
      </div>
      
      <div ref={ref} className="h-20 flex items-center justify-center">
        {isFetchingNextPage && <div className="h-6 w-6 rounded-full border-2 border-white/10 border-t-[#3eadff] animate-spin" />}
      </div>
    </div>
  );
}
