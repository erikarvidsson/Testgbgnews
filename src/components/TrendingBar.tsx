import Link from "next/link";
import type { Article } from "@/data/articles";

export default function TrendingBar({ articles }: { articles: Article[] }) {
  return (
    <div className="bg-[#fafaf8] border border-gray-200 p-4">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-2 h-2 rounded-full bg-[#c8102e] animate-pulse" />
        <h3 className="text-[11px] font-['Inter'] font-bold tracking-widest uppercase text-gray-500">
          Trending nu
        </h3>
      </div>
      <div className="space-y-3">
        {articles.map((article, i) => (
          <Link
            key={article.id}
            href={`/artikel/${article.slug}`}
            className="flex items-start gap-3 group"
          >
            <span className="font-serif font-black text-2xl text-gray-200 leading-none w-7 shrink-0 group-hover:text-[#c8102e] transition-colors">
              {i + 1}
            </span>
            <div className="min-w-0">
              <h4 className="font-serif font-bold text-sm leading-snug line-clamp-2 group-hover:text-[#c8102e] transition-colors">
                {article.title}
              </h4>
              <p className="text-[10px] text-gray-400 font-['Inter'] mt-0.5">{article.category}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
