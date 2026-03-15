import { useInfiniteQuery, useQuery } from '@tanstack/react-query';

export type NewsCategory = 'All' | 'Technology' | 'Sports' | 'Business' | 'World' | 'Entertainment' | 'Finance' | 'Science' | 'Health';

export interface Article {
  id: string;
  title: string;
  description: string;
  url: string;
  source: { name: string };
  publishedAt: string;
  urlToImage?: string;
  isBreaking?: boolean;
  category: NewsCategory;
}

// Verified High-Resolution Unsplash IDs
const HIGH_DEF_IMAGES = [
    "1518770660439-4636190af475", // Tech
    "1504384308090-c894fdcc538d", // Office/Business
    "1486406146926-c627a92ad1ab", // Finance
    "1574629810360-7efbbe195018", // Sports
    "1506744038136-46273834b3fb", // World
    "1450101499163-c8848c66ca85", // Policy
    "1536440136628-849c177e76a1", // Entertainment
    "1507413245164-6160d8298b31", // Science
    "1505751172107-573cd4a457c7", // Health
    "1461749280684-dccba630e2f6", // Code
    "1581091226825-a6a2a5aee158", // Robotics
    "1504384703387-c4edce00c6a2", // Data
    "1497366216548-37526070297c", // Modern Workspace
];

const REAL_SOURCES = [
    { name: "BBC News", url: "https://www.bbc.com/news" },
    { name: "Reuters", url: "https://www.reuters.com" },
    { name: "The Verge", url: "https://www.theverge.com" },
    { name: "Bloomberg", url: "https://www.bloomberg.com" },
    { name: "ESPN", url: "https://www.espn.com" },
    { name: "TechCrunch", url: "https://techcrunch.com" },
    { name: "The Indian Express", url: "https://indianexpress.com" },
    { name: "Hindustan Times", url: "https://www.hindustantimes.com" },
];

const fetchRealNews = async (category: string) => {
  const response = await fetch(`/api/news?category=${category}`);
  if (!response.ok) throw new Error("Network response was not ok");
  const data = await response.json();
  
  // Assign high-def imagery to the real articles
  return data.articles.map((article: Article, idx: number) => ({
    ...article,
    urlToImage: `https://images.unsplash.com/photo-${HIGH_DEF_IMAGES[idx % HIGH_DEF_IMAGES.length]}?auto=format&fit=crop&w=1200&q=80`
  }));
};

export const fetchNewsBatch = async ({ pageParam = 0, category = 'All' }): Promise<{ articles: Article[], nextCursor: number | null }> => {
  const allArticles = await fetchRealNews(category);
    
  const limit = 12;
  const start = pageParam * limit;
  const end = start + limit;
  const articles = allArticles.slice(start, end);
  
  return {
    articles,
    nextCursor: end < allArticles.length ? pageParam + 1 : null
  };
};

export function useInfiniteNews(category: NewsCategory = 'All') {
  return useInfiniteQuery({
    queryKey: ['news', 'infinite', category],
    queryFn: ({ pageParam }) => fetchNewsBatch({ pageParam, category }),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => lastPage.nextCursor,
    staleTime: 1000 * 60 * 10,
  });
}

export function useNews(category: NewsCategory = 'All') {
  return useQuery({
    queryKey: ['news', category],
    queryFn: async () => {
      const data = await fetchRealNews(category);
      return data.slice(0, 20);
    },
    staleTime: 1000 * 60 * 10,
  });
}
