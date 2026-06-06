import Link from "next/link";
import { categories } from "@/data/articles";

const categoryHrefs: Record<string, string> = {
  Nöje: "/kategori/noje",
  Krogar: "/kategori/krogar",
  Konserter: "/kategori/konserter",
  Nattliv: "/kategori/nattliv",
  Mat: "/kategori/mat",
  Kultur: "/kategori/kultur",
  Sport: "/kategori/sport",
  Stad: "/kategori/stad",
};

export default function StoriesRow() {
  return (
    <section className="bg-white border-b border-gray-100 py-4 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex gap-5 overflow-x-auto pb-1 scrollbar-hide" style={{ scrollbarWidth: "none" }}>
          {/* "Idag" story */}
          <div className="flex flex-col items-center gap-1.5 shrink-0">
            <div className="story-ring w-16 h-16">
              <div className="w-full h-full rounded-full bg-[#0a0a0a] flex items-center justify-center border-2 border-[#fafaf8]">
                <span className="text-white text-lg">📰</span>
              </div>
            </div>
            <span className="text-[10px] font-['Inter'] font-semibold text-[#0a0a0a] text-center">
              Idag
            </span>
          </div>

          {categories.map((cat) => (
            <Link
              key={cat.name}
              href={categoryHrefs[cat.name] ?? "#"}
              className="flex flex-col items-center gap-1.5 shrink-0 group"
            >
              <div className="story-ring w-16 h-16">
                <div className={`w-full h-full rounded-full bg-gradient-to-br ${cat.color} flex items-center justify-center border-2 border-[#fafaf8] group-hover:scale-105 transition-transform`}>
                  <span className="text-2xl">{cat.emoji}</span>
                </div>
              </div>
              <span className="text-[10px] font-['Inter'] font-semibold text-gray-700 group-hover:text-[#c8102e] transition-colors text-center">
                {cat.name}
              </span>
            </Link>
          ))}

          {/* Events story */}
          <Link
            href="/evenemang"
            className="flex flex-col items-center gap-1.5 shrink-0 group"
          >
            <div className="story-ring w-16 h-16">
              <div className="w-full h-full rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center border-2 border-[#fafaf8] group-hover:scale-105 transition-transform">
                <span className="text-2xl">📅</span>
              </div>
            </div>
            <span className="text-[10px] font-['Inter'] font-semibold text-gray-700 group-hover:text-[#c8102e] transition-colors text-center">
              Evenemang
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
