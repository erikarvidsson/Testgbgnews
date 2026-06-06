import Link from "next/link";
import Image from "next/image";
import type { Article } from "@/data/articles";

interface Props {
  article: Article;
  variant?: "default" | "horizontal" | "overlay" | "minimal";
  priority?: boolean;
}

const categoryColors: Record<string, string> = {
  Nöje: "bg-pink-600",
  Krogar: "bg-amber-600",
  Konserter: "bg-purple-600",
  Nattliv: "bg-blue-700",
  Mat: "bg-green-600",
  Kultur: "bg-teal-600",
  Sport: "bg-blue-500",
  Stad: "bg-gray-700",
};

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("sv-SE", {
    day: "numeric",
    month: "short",
  });
}

export default function ArticleCard({ article, variant = "default", priority = false }: Props) {
  const badgeColor = categoryColors[article.category] ?? "bg-gray-700";

  if (variant === "overlay") {
    return (
      <Link href={`/artikel/${article.slug}`} className="article-card block relative overflow-hidden rounded group">
        <div className="relative aspect-[4/5] w-full">
          <Image
            src={article.imageUrl}
            alt={article.imageAlt}
            fill
            priority={priority}
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 100vw, 400px"
          />
          <div className="img-overlay absolute inset-0" />
          <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
            <span className={`category-badge ${badgeColor} text-white px-2 py-0.5 rounded-sm`}>
              {article.category}
            </span>
            <h3 className="font-serif font-bold text-xl leading-tight mt-2 line-clamp-3">
              {article.title}
            </h3>
            <p className="text-xs text-gray-300 mt-1.5 font-['Inter']">
              {article.author} · {formatDate(article.publishedAt)}
            </p>
          </div>
        </div>
      </Link>
    );
  }

  if (variant === "horizontal") {
    return (
      <Link href={`/artikel/${article.slug}`} className="article-card flex gap-3 group">
        <div className="relative w-24 h-24 shrink-0 overflow-hidden">
          <Image
            src={article.imageUrl}
            alt={article.imageAlt}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="96px"
          />
        </div>
        <div className="flex-1 min-w-0">
          <span className={`category-badge ${badgeColor} text-white px-1.5 py-0.5 rounded-sm text-[9px]`}>
            {article.category}
          </span>
          <h3 className="font-serif font-bold text-sm leading-snug mt-1 line-clamp-3 group-hover:text-[#c8102e] transition-colors">
            {article.title}
          </h3>
          <p className="text-[10px] text-gray-500 font-['Inter'] mt-1">
            {formatDate(article.publishedAt)} · {article.readTime} min
          </p>
        </div>
      </Link>
    );
  }

  if (variant === "minimal") {
    return (
      <Link href={`/artikel/${article.slug}`} className="group block border-t border-gray-200 pt-3">
        <span className={`category-badge ${badgeColor} text-white px-1.5 py-0.5 rounded-sm`}>
          {article.category}
        </span>
        <h3 className="font-serif font-bold text-base leading-snug mt-1.5 line-clamp-2 group-hover:text-[#c8102e] transition-colors">
          {article.title}
        </h3>
        <p className="text-[11px] text-gray-500 font-['Inter'] mt-1">
          {article.author} · {formatDate(article.publishedAt)}
        </p>
      </Link>
    );
  }

  // Default card
  return (
    <Link href={`/artikel/${article.slug}`} className="article-card block group">
      <div className="relative overflow-hidden aspect-[16/10]">
        <Image
          src={article.imageUrl}
          alt={article.imageAlt}
          fill
          priority={priority}
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
        />
      </div>
      <div className="pt-3">
        <span className={`category-badge ${badgeColor} text-white px-2 py-0.5 rounded-sm`}>
          {article.category}
        </span>
        <h3 className="font-serif font-bold text-lg leading-snug mt-2 line-clamp-3 group-hover:text-[#c8102e] transition-colors">
          {article.title}
        </h3>
        <p className="text-sm text-gray-600 font-['Inter'] mt-1.5 line-clamp-2 leading-relaxed">
          {article.excerpt}
        </p>
        <p className="text-[11px] text-gray-400 font-['Inter'] mt-2">
          {article.author} · {formatDate(article.publishedAt)} · {article.readTime} min läsning
        </p>
      </div>
    </Link>
  );
}
