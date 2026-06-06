import Header from "@/components/Header";
import TickerTape from "@/components/TickerTape";
import StoriesRow from "@/components/StoriesRow";
import FeaturedHero from "@/components/FeaturedHero";
import ArticleCard from "@/components/ArticleCard";
import TrendingBar from "@/components/TrendingBar";
import EventsWidget from "@/components/EventsWidget";
import Footer from "@/components/Footer";
import { articles, events, getFeaturedArticle, getTrendingArticles } from "@/data/articles";

export default function HomePage() {
  const featured = getFeaturedArticle();
  const trending = getTrendingArticles();
  const secondaryArticles = articles.filter((a) => !a.featured).slice(0, 6);
  const overlayArticles = articles.filter((a) => a.trending).slice(0, 3);
  const sidebarArticles = articles.filter((a) => !a.featured && !a.trending).slice(0, 4);

  return (
    <>
      <Header />
      <TickerTape />
      <StoriesRow />

      <main className="max-w-6xl mx-auto px-4 py-6">
        {/* Section label */}
        <div className="nyt-rule mb-6">
          <h2 className="font-serif font-black text-sm tracking-wider uppercase py-0.5">
            Senaste nytt
          </h2>
        </div>

        {/* Main layout: hero + sidebar */}
        <div className="grid lg:grid-cols-[1fr_280px] gap-8 mb-10">
          <div>
            <FeaturedHero article={featured} />

            {/* 3-column grid */}
            <div className="grid sm:grid-cols-3 gap-5 mt-6">
              {secondaryArticles.slice(0, 3).map((article, i) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  variant="default"
                  priority={i === 0}
                />
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <TrendingBar articles={trending} />
            <div className="border-t border-gray-200 pt-5">
              <EventsWidget events={events} />
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="nyt-rule mb-6">
          <h2 className="font-serif font-black text-sm tracking-wider uppercase py-0.5">
            Nöje & Nattliv
          </h2>
        </div>

        {/* Instagram-style overlay grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-10">
          {overlayArticles.map((article, i) => (
            <ArticleCard
              key={article.id}
              article={article}
              variant="overlay"
              priority={i === 0}
            />
          ))}
          {/* Fill with default cards */}
          {secondaryArticles.slice(3, 6).map((article) => (
            <ArticleCard
              key={article.id}
              article={article}
              variant="overlay"
            />
          ))}
        </div>

        {/* Bottom section: articles + mini sidebar */}
        <div className="grid lg:grid-cols-[1fr_280px] gap-8">
          <div>
            <div className="nyt-rule mb-5">
              <h2 className="font-serif font-black text-sm tracking-wider uppercase py-0.5">
                Stad & Kultur
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              {sidebarArticles.map((article) => (
                <ArticleCard key={article.id} article={article} variant="default" />
              ))}
            </div>
          </div>

          {/* Mini sidebar */}
          <div>
            <div className="nyt-rule mb-5">
              <h2 className="font-serif font-black text-sm tracking-wider uppercase py-0.5">
                Fler nyheter
              </h2>
            </div>
            <div className="space-y-4">
              {articles.slice(5).map((article) => (
                <ArticleCard key={article.id} article={article} variant="horizontal" />
              ))}
            </div>

            {/* Newsletter box */}
            <div className="mt-6 bg-[#0a0a0a] text-white p-5">
              <p className="text-[10px] font-['Inter'] font-bold tracking-widest uppercase text-gray-400 mb-1">
                Nyhetsbrev
              </p>
              <h3 className="font-serif font-bold text-lg mb-2">
                Missa inget i Göteborg
              </h3>
              <p className="text-gray-400 text-xs font-['Inter'] mb-4 leading-relaxed">
                Veckans bästa tips om nöje, mat och event direkt till din inbox.
              </p>
              <input
                type="email"
                placeholder="din@email.se"
                className="w-full bg-gray-900 text-white text-xs font-['Inter'] px-3 py-2.5 border border-gray-700 focus:border-[#c8102e] outline-none placeholder:text-gray-600 mb-2"
              />
              <button className="w-full bg-[#c8102e] text-white text-[11px] font-['Inter'] font-bold tracking-widest uppercase py-2.5 hover:bg-[#a50d26] transition-colors">
                Prenumerera gratis
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
