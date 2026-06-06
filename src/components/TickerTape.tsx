const tickers = [
  "🔴 LIVE: Robyn bekräftar Ullevi-konsert i augusti",
  "⚽ IFK Göteborg leder Allsvenskan med 3 poäng",
  "🎭 West Pride 2026: Zara Larsson headlinar",
  "🍜 Hisingen – Göteborgs hetaste matscen just nu",
  "🎨 Munch-retrospektiv öppnar på Konstmuseet 15 juni",
  "🌙 Vessel – Göteborgs nya nattliv vaknar till liv",
  "🎡 Liseberg avslöjar världsrekordattraktion 2027",
];

export default function TickerTape() {
  const doubled = [...tickers, ...tickers];

  return (
    <div className="bg-[#c8102e] text-white overflow-hidden py-1.5 border-b border-[#a50d26]">
      <div className="flex items-center">
        <span className="shrink-0 bg-[#0a0a0a] text-white text-[10px] font-['Inter'] font-bold tracking-widest uppercase px-3 py-0.5 mr-3">
          BREAKING
        </span>
        <div className="overflow-hidden flex-1">
          <div className="ticker-tape flex whitespace-nowrap">
            {doubled.map((item, i) => (
              <span
                key={i}
                className="inline-flex items-center text-[11px] font-['Inter'] font-medium mx-8"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
