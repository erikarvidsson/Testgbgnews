import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ArticleCard from "@/components/ArticleCard";
import { articles, categories } from "@/data/articles";
import type { Metadata } from "next";
import type { Category } from "@/data/articles";

interface Props {
  params: Promise<{ slug: string }>;
}

const slugToCategory: Record<string, Category> = {
  noje: "Nöje",
  krogar: "Krogar",
  konserter: "Konserter",
  nattliv: "Nattliv",
  mat: "Mat",
  kultur: "Kultur",
  sport: "Sport",
  stad: "Stad",
};

export async function generateStaticParams() {
  return Object.keys(slugToCategory).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = slugToCategory[slug];
  if (!category) return {};
  return {
    title: `${category} i Göteborg`,
    description: `Senaste nyheter och reportage om ${category.toLowerCase()} i Göteborg.`,
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = slugToCategory[slug];
  if (!category) notFound();

  const categoryArticles = articles.filter((a) => a.category === category);
  const allArticles = categoryArticles.length > 0 ? categoryArticles : articles;
  const catInfo = categories.find((c) => c.name === category);

  return (
    <>
      <Header />
      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Category header */}
        <div className="border-b-2 border-[#0a0a0a] pb-4 mb-8 flex items-center gap-4">
          {catInfo && (
            <span className="text-4xl">{catInfo.emoji}</span>
          )}
          <div>
            <h1 className="font-serif font-black text-4xl md:text-5xl tracking-tight">
              {category}
            </h1>
            <p className="text-gray-500 text-sm font-['Inter'] mt-1">
              Senaste om {category.toLowerCase()} i Göteborg
            </p>
          </div>
        </div>

        {allArticles.length === 0 ? (
          <div className="text-center py-20">
            <p className="font-serif text-2xl text-gray-400">
              Inga artiklar i {category} ännu
            </p>
            <p className="text-gray-400 font-['Inter'] text-sm mt-2">
              Kom tillbaka snart!
            </p>
          </div>
        ) : (
          <>
            {/* Featured */}
            <div className="mb-10">
              <ArticleCard article={allArticles[0]} variant="default" priority />
            </div>

            {/* Grid */}
            {allArticles.length > 1 && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {allArticles.slice(1).map((article) => (
                  <ArticleCard key={article.id} article={article} variant="default" />
                ))}
              </div>
            )}
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
