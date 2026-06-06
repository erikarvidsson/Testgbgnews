import Link from "next/link";
import Image from "next/image";
import type { Event } from "@/data/articles";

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

function formatEventDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("sv-SE", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

export default function EventsWidget({ events }: { events: Event[] }) {
  return (
    <div>
      <div className="nyt-rule mb-4">
        <h2 className="font-serif font-black text-sm tracking-wider uppercase py-0.5">
          Kommande evenemang
        </h2>
      </div>

      <div className="space-y-3">
        {events.slice(0, 4).map((event) => (
          <div key={event.id} className="flex gap-3 group cursor-pointer">
            <div className="relative w-20 h-20 shrink-0 overflow-hidden">
              <Image
                src={event.imageUrl}
                alt={event.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                sizes="80px"
              />
              <div className="absolute inset-0 bg-black/20" />
            </div>
            <div className="flex-1 min-w-0">
              <span className={`${categoryColors[event.category] ?? "bg-gray-700"} text-white category-badge px-1.5 py-0.5 rounded-sm text-[9px]`}>
                {event.category}
              </span>
              <h4 className="font-serif font-bold text-sm leading-snug mt-0.5 line-clamp-2 group-hover:text-[#c8102e] transition-colors">
                {event.title}
              </h4>
              <p className="text-[10px] text-gray-500 font-['Inter'] mt-0.5">
                {formatEventDate(event.date)} · {event.time}
              </p>
              <p className="text-[10px] text-gray-500 font-['Inter']">
                {event.venue} · <span className="font-semibold text-gray-700">{event.price}</span>
              </p>
            </div>
          </div>
        ))}
      </div>

      <Link
        href="/evenemang"
        className="mt-4 block text-center text-[11px] font-['Inter'] font-semibold tracking-wider uppercase text-[#c8102e] hover:text-[#a50d26] border border-[#c8102e] hover:bg-[#c8102e] hover:text-white py-2 transition-all"
      >
        Se alla evenemang →
      </Link>
    </div>
  );
}
