import { NextResponse } from "next/server";

const DIRECT_RSS_MAP: Record<string, string> = {
  All: "https://feeds.bbci.co.uk/news/rss.xml",
  Technology: "https://feeds.bbci.co.uk/news/technology/rss.xml",
  Sports: "https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=10001147", // CNBC Sports/Business
  Business: "https://feeds.bbci.co.uk/news/business/rss.xml",
  World: "https://feeds.bbci.co.uk/news/world/rss.xml",
  Entertainment: "https://feeds.bbci.co.uk/news/entertainment_and_arts/rss.xml",
  Finance: "https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=10000664", // CNBC Finance
  Science: "https://feeds.bbci.co.uk/news/science_and_environment/rss.xml",
  Health: "https://feeds.bbci.co.uk/news/health/rss.xml"
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") || "All";
  
  const rssUrl = DIRECT_RSS_MAP[category] || DIRECT_RSS_MAP["All"];

  try {
    const response = await fetch(rssUrl, {
      next: { revalidate: 1800 },
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'
      }
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch RSS: ${response.status}`);
    }

    const xml = await response.text();
    
    // Quick and safe regex parser for standard RSS feeds (BBC/CNBC)
    const items: any[] = [];
    const itemRegex = /<item>([\s\S]*?)<\/item>/g;
    const titleRegex = /<title><!\[CDATA\[(.*?)\]\]><\/title>|<title>(.*?)<\/title>/;
    const linkRegex = /<link>(.*?)<\/link>/;
    const descRegex = /<description><!\[CDATA\[(.*?)\]\]><\/description>|<description>(.*?)<\/description>/;
    const dateRegex = /<pubDate>(.*?)<\/pubDate>/;

    let match;
    while ((match = itemRegex.exec(xml)) !== null && items.length < 20) {
      const itemXml = match[1];
      
      const titleMatch = itemXml.match(titleRegex);
      const title = titleMatch ? (titleMatch[1] || titleMatch[2]) : "News Update";
      
      const linkMatch = itemXml.match(linkRegex);
      const link = linkMatch ? linkMatch[1] : "#";
      
      const descMatch = itemXml.match(descRegex);
      const desc = descMatch ? (descMatch[1] || descMatch[2]) : "";
      
      const dateMatch = itemXml.match(dateRegex);
      const pubDate = dateMatch ? dateMatch[1] : new Date().toISOString();

      items.push({ title, link, description: desc, pubDate });
    }

    const articles = items.map((item, index) => {
      let sourceName = rssUrl.includes("bbci") ? "BBC News" : "CNBC";

      return {
        id: `news-${index}`,
        title: item.title.trim(),
        description: item.description.replace(/<[^>]*>?/gm, '').trim().substring(0, 150) + '...',
        url: item.link.trim(),
        source: { name: sourceName },
        publishedAt: new Date(item.pubDate).toISOString(),
        urlToImage: `https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80`,
        category,
        isBreaking: index < 3
      };
    });

    return NextResponse.json({ articles });

  } catch (error: any) {
    console.error("Error fetching news:", error);
    return NextResponse.json({ error: error.message, articles: [] }, { status: 500 });
  }
}
