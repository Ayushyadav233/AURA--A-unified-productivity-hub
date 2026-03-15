import { NewsFeed } from "@/components/news/NewsFeed";

export default function NewsPage() {
  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-1000">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">News</h1>
        <p className="text-muted-foreground">Stay updated with the latest headlines today.</p>
      </div>
      <NewsFeed />
    </div>
  );
}
