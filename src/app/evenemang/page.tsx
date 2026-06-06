import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { events } from "@/data/articles";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Evenemang i Göteborg",
  description: "Hitta konserter, festivaler, kulturhändelser och allt som händer i Göteborg.",
};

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
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function getDayNum(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("sv-SE", { day: "numeric" });
}

function getMonth(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("sv-SE", { month: "short" }).toUpperCase();
}

export default function EventsPage() {
  return (
    <>
      <Header />
      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Page header */}
        <div className="text-center border-b-2 border-[#0a0a0a] pb-6 mb-8">
          <h1 className="font-serif font-black text-4xl md:text-5xl tracking-tight mb-2">
            Evenemang i Göteborg
          </h1>
          <p className="font-['Inter'] text-gray-500 text-sm">
            Konserter, festivaler, kultur och nöje – allt du inte vill missa
          </p>
        </div>

        {/* Filter row */}
        <div className="flex flex-wrap gap-2 mb-8">
          {["Alla", "Konserter", "Nöje", "Mat", "Kultur", "Sport", "Nattliv"].map((filter) => (
            <button
              key={filter}
              className={`text-[11px] font-['Inter'] font-semibold tracking-wider uppercase px-4 py-1.5 border transition-colors ${
                filter === "Alla"
                  ? "bg-[#0a0a0a] text-white border-[#0a0a0a]"
                  : "border-gray-300 text-gray-600 hover:border-[#c8102e] hover:text-[#c8102e]"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Events grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <div key={event.id} className="article-card bg-white border border-gray-100 overflow-hidden group">
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src={event.imageUrl}
                  alt={event.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {/* Date badge */}
                <div className="absolute top-3 left-3 bg-white text-center min-w-[44px] py-1 px-2 shadow">
                  <div className="font-serif font-black text-xl text-[#0a0a0a] leading-none">
                    {getDayNum(event.date)}
                  </div>
                  <div className="text-[9px] font-['Inter'] font-bold tracking-widest uppercase text-[#c8102e]">
                    {getMonth(event.date)}
                  </div>
                </div>
                <div className="absolute top-3 right-3">
                  <span className={`${categoryColors[event.category] ?? "bg-gray-700"} text-white category-badge px-2 py-0.5 rounded-sm`}>
                    {event.category}
                  </span>
                </div>
              </div>

              <div className="p-4">
                <h3 className="font-serif font-bold text-xl leading-snug mb-2 group-hover:text-[#c8102e] transition-colors">
                  {event.title}
                </h3>
                <p className="text-gray-600 text-xs font-['Inter'] leading-relaxed mb-3">
                  {event.description}
                </p>

                <div className="space-y-1.5 mb-4">
                  <div className="flex items-center gap-2 text-xs font-['Inter'] text-gray-600">
                    <svg className="w-3.5 h-3.5 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>{event.venue}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-['Inter'] text-gray-600">
                    <svg className="w-3.5 h-3.5 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="capitalize">{formatDate(event.date)} · {event.time}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-gray-100 pt-3">
                  <span className="font-['Inter'] font-bold text-sm text-[#0a0a0a]">
                    {event.price}
                  </span>
                  <button className="text-[11px] font-['Inter'] font-semibold tracking-wider uppercase bg-[#c8102e] text-white px-3 py-1.5 hover:bg-[#a50d26] transition-colors">
                    Mer info →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
