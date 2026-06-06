import Link from "next/link";
import Image from "next/image";
import type { Article } from "@/data/articles";

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("sv-SE", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function FeaturedHero({ article }: { article: Article }) {
  return (
    <div className="border-b border-gray-200 pb-6 mb-6">
      <Link href={`/artikel/${article.slug}`} className="group block">
        <div className="grid lg:grid-cols-2 gap-0">
          {/* Image side */}
          <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[420px] overflow-hidden">
            <Image
              src={article.imageUrl}
              alt={article.imageAlt}
              fill
              priority
              className="object-cover group-hover:scale-103 transition-transform duration-700"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          {/* Content side */}
          <div className="bg-[#0a0a0a] text-white p-6 lg:p-10 flex flex-col justify-end">
            <div className="mt-auto">
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-[#c8102e] text-white category-badge px-2 py-1">
                  {article.category}
                </span>
                <span className="text-gray-400 text-[11px] font-['Inter'] uppercase tracking-wider">
                  Toppnyhet
                </span>
              </div>

              <h2 className="font-serif font-black text-3xl lg:text-4xl xl:text-5xl leading-tight mb-4 group-hover:text-gray-200 transition-colors">
                {article.title}
              </h2>

              <p className="text-gray-300 font-['Inter'] text-sm leading-relaxed mb-6 line-clamp-3">
                {article.excerpt}
              </p>

              <div className="flex items-center justify-between border-t border-gray-700 pt-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-[#c8102e] flex items-center justify-center">
                    <span className="text-white text-xs font-bold font-['Inter']">
                      {article.authorAvatar}
                    </span>
                  </div>
                  <div>
                    <p className="text-white text-xs font-semibold font-['Inter']">{article.author}</p>
                    <p className="text-gray-500 text-[10px] font-['Inter'] capitalize">
                      {formatDate(article.publishedAt)}
                    </p>
                  </div>
                </div>
                <span className="text-[#c8102e] text-xs font-['Inter'] font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                  Läs mer
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}
