import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ArticleCard from "@/components/ArticleCard";
import { articles, getArticleBySlug } from "@/data/articles";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
  };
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

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const related = articles
    .filter((a) => a.category === article.category && a.id !== article.id)
    .slice(0, 3);

  const published = new Date(article.publishedAt).toLocaleDateString("sv-SE", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const badgeColor = categoryColors[article.category] ?? "bg-gray-700";
  const paragraphs = article.body.split("\n\n").filter(Boolean);

  return (
    <>
      <Header />
      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="text-[11px] font-['Inter'] text-gray-500 mb-6 flex items-center gap-1.5">
          <Link href="/" className="hover:text-gray-800">Hem</Link>
          <span>›</span>
          <Link href={`/kategori/${article.category.toLowerCase()}`} className="hover:text-gray-800">
            {article.category}
          </Link>
          <span>›</span>
          <span className="text-gray-400 line-clamp-1">{article.title}</span>
        </nav>

        <div className="grid lg:grid-cols-[1fr_300px] gap-10">
          {/* Article */}
          <article>
            <span className={`category-badge ${badgeColor} text-white px-2 py-1 rounded-sm`}>
              {article.category}
            </span>

            <h1 className="font-serif font-black text-3xl md:text-4xl lg:text-5xl leading-tight mt-4 mb-4">
              {article.title}
            </h1>

            <p className="font-['Inter'] text-lg text-gray-600 leading-relaxed mb-6 font-medium">
              {article.excerpt}
            </p>

            <div className="flex items-center gap-3 border-t border-b border-gray-200 py-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-[#c8102e] flex items-center justify-center shrink-0">
                <span className="text-white text-sm font-bold font-['Inter']">
                  {article.authorAvatar}
                </span>
              </div>
              <div>
                <p className="text-sm font-semibold font-['Inter'] text-gray-900">{article.author}</p>
                <p className="text-[11px] text-gray-500 font-['Inter'] capitalize">
                  {published} · {article.readTime} min läsning
                </p>
              </div>
              <div className="ml-auto flex items-center gap-2">
                {["𝕏", "f", "📧"].map((icon, i) => (
                  <button
                    key={i}
                    className="w-7 h-7 border border-gray-300 hover:border-gray-500 flex items-center justify-center text-xs text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    {icon}
                  </button>
                ))}
              </div>
            </div>

            {/* Hero image */}
            <div className="relative aspect-[16/9] w-full mb-6 overflow-hidden">
              <Image
                src={article.imageUrl}
                alt={article.imageAlt}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 700px"
              />
            </div>
            <p className="text-[11px] text-gray-400 font-['Inter'] italic mb-8">{article.imageAlt}</p>

            {/* Body */}
            <div className="prose prose-lg max-w-none">
              {paragraphs.map((para, i) => (
                <p
                  key={i}
                  className="font-['Inter'] text-base md:text-[17px] leading-[1.8] text-gray-800 mb-5"
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Tags */}
            <div className="flex items-center gap-2 flex-wrap mt-8 pt-6 border-t border-gray-200">
              <span className="text-[11px] font-['Inter'] font-bold uppercase tracking-wider text-gray-500">
                Taggar:
              </span>
              {["Göteborg", article.category, "GBG NU"].map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] font-['Inter'] border border-gray-300 px-2 py-0.5 text-gray-600 hover:border-[#c8102e] hover:text-[#c8102e] cursor-pointer transition-colors"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>

          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="bg-[#0a0a0a] text-white p-5">
              <p className="text-[10px] font-['Inter'] font-bold tracking-widest uppercase text-gray-400 mb-2">
                Nyhetsbrev
              </p>
              <h3 className="font-serif font-bold text-xl mb-2">
                Missa inget i Göteborg
              </h3>
              <p className="text-gray-400 text-xs font-['Inter'] mb-4 leading-relaxed">
                Veckans bästa tips om nöje, mat och event direkt till din inbox.
              </p>
              <input
                type="email"
                placeholder="din@email.se"
                className="w-full bg-gray-900 text-white text-xs font-['Inter'] px-3 py-2 border border-gray-700 outline-none placeholder:text-gray-600 mb-2"
              />
              <button className="w-full bg-[#c8102e] text-white text-[11px] font-['Inter'] font-bold tracking-widest uppercase py-2 hover:bg-[#a50d26] transition-colors">
                Prenumerera gratis
              </button>
            </div>

            <div>
              <div className="nyt-rule mb-4">
                <h3 className="font-serif font-black text-xs tracking-wider uppercase py-0.5">
                  Fler i {article.category}
                </h3>
              </div>
              <div className="space-y-4">
                {related.length > 0
                  ? related.map((a) => (
                      <ArticleCard key={a.id} article={a} variant="horizontal" />
                    ))
                  : articles.slice(0, 3).map((a) => (
                      <ArticleCard key={a.id} article={a} variant="horizontal" />
                    ))}
              </div>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}
