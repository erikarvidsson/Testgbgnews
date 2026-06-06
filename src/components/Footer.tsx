import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] text-white mt-12">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="text-center border-b border-gray-700 pb-8 mb-8">
          <h2 className="font-serif font-black text-4xl tracking-tight">GBG NU</h2>
          <p className="text-gray-400 text-xs font-['Inter'] tracking-widest uppercase mt-1">
            Göteborgs puls sedan 2026
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="text-[10px] font-['Inter'] font-bold tracking-widest uppercase text-gray-400 mb-3">
              Kategorier
            </h4>
            <ul className="space-y-1.5">
              {["Nöje", "Krogar", "Konserter", "Nattliv", "Mat", "Kultur", "Sport"].map((cat) => (
                <li key={cat}>
                  <Link
                    href={`/kategori/${cat.toLowerCase().replace("ö", "o").replace("å", "a")}`}
                    className="text-gray-400 hover:text-white text-xs font-['Inter'] transition-colors"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-['Inter'] font-bold tracking-widest uppercase text-gray-400 mb-3">
              Om oss
            </h4>
            <ul className="space-y-1.5">
              {["Om GBG NU", "Redaktion", "Kontakt", "Annonsera", "Tipsa oss"].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-gray-400 hover:text-white text-xs font-['Inter'] transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-['Inter'] font-bold tracking-widest uppercase text-gray-400 mb-3">
              Följ oss
            </h4>
            <ul className="space-y-1.5">
              {["Instagram", "TikTok", "X / Twitter", "Facebook", "Nyhetsbrev"].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-gray-400 hover:text-white text-xs font-['Inter'] transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-['Inter'] font-bold tracking-widest uppercase text-gray-400 mb-3">
              Newsletter
            </h4>
            <p className="text-gray-400 text-xs font-['Inter'] mb-3 leading-relaxed">
              Få Göteborgs bästa tips direkt i inkorgen.
            </p>
            <div className="flex flex-col gap-2">
              <input
                type="email"
                placeholder="din@email.se"
                className="bg-gray-800 text-white text-xs font-['Inter'] px-3 py-2 border border-gray-700 focus:border-[#c8102e] outline-none placeholder:text-gray-600"
              />
              <button className="bg-[#c8102e] text-white text-xs font-['Inter'] font-semibold tracking-wider uppercase py-2 hover:bg-[#a50d26] transition-colors">
                Prenumerera
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-gray-600 text-[11px] font-['Inter']">
            © 2026 GBG NU. Göteborg, Sverige. Alla rättigheter förbehållna.
          </p>
          <div className="flex gap-4">
            {["Integritetspolicy", "Cookies", "Användarvillkor"].map((item) => (
              <Link key={item} href="#" className="text-gray-600 hover:text-gray-400 text-[11px] font-['Inter'] transition-colors">
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
