export type Category = "Nöje" | "Krogar" | "Konserter" | "Stad" | "Sport" | "Kultur" | "Mat" | "Nattliv";

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  category: Category;
  author: string;
  authorAvatar: string;
  publishedAt: string;
  imageUrl: string;
  imageAlt: string;
  featured?: boolean;
  trending?: boolean;
  readTime: number;
}

export interface Event {
  id: string;
  title: string;
  venue: string;
  address: string;
  date: string;
  time: string;
  category: Category;
  imageUrl: string;
  price: string;
  ticketUrl?: string;
  description: string;
}

export const categories: { name: Category; emoji: string; color: string }[] = [
  { name: "Nöje", emoji: "🎭", color: "from-pink-500 to-rose-500" },
  { name: "Krogar", emoji: "🍸", color: "from-amber-500 to-orange-500" },
  { name: "Konserter", emoji: "🎸", color: "from-purple-500 to-violet-500" },
  { name: "Nattliv", emoji: "🌙", color: "from-blue-600 to-indigo-600" },
  { name: "Mat", emoji: "🍜", color: "from-green-500 to-emerald-500" },
  { name: "Kultur", emoji: "🎨", color: "from-teal-500 to-cyan-500" },
  { name: "Sport", emoji: "⚽", color: "from-blue-500 to-sky-500" },
  { name: "Stad", emoji: "🌆", color: "from-slate-600 to-gray-600" },
];

export const articles: Article[] = [
  {
    id: "1",
    slug: "avenyn-nya-restaurang-stor-succé",
    title: "Avenyn nya het restaurang är redan fullbokat i tre månader",
    excerpt: "Kocken bakom Feskekörka-favoriten öppnar Göteborgs mest hett väntade krog – och reservationerna rasade in inom minuter.",
    body: `Göteborg har fått en ny gastronomisk pärla. På Avenyn har den prisbelönade kocken Jonas Lindqvist öppnat sin länge väntade restaurang "Älv" – och mottagandet har överträffat alla förväntningar.

Redan innan öppningsdagen den 1 juni var kvällsbord fullbokade ända in i september. Lunchborden togs slut inom 20 minuter när bokningssystemet öppnade.

"Vi hade hoppats på ett bra mottagande men det här är helt otroligt," säger Jonas Lindqvist när vi träffar honom i det nyrenoverade lokalen vid Vasaplatsen.

Menyn fokuserar på lokala råvaror från Västkusten med nordisk touch. Räkor från Kungshamn, torsk från Gullmarsfjorden och grönsaker från Hisingen pryder menykortet.

Inredningen är minimalistisk med trä och betong i naturliga toner, stora fönster mot gatan och ett öppet kök där gästerna kan se matlagningen på nära håll.`,
    category: "Krogar",
    author: "Sofia Bergman",
    authorAvatar: "SB",
    publishedAt: "2026-06-06",
    imageUrl: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    imageAlt: "Restaurang med stämningsfullt ljus",
    featured: true,
    readTime: 4,
  },
  {
    id: "2",
    slug: "robyn-konsert-ullevi",
    title: "Robyn bekräftar Ullevi-konsert – störst i karriären",
    excerpt: "Popikonen Robyn meddelar att hennes Göteborgskonsert på Ullevi i augusti blir hennes hittills största scen.",
    body: `Det är officiellt: Robyn spelar på Ullevi den 15 augusti och konserten lovar att bli ett spektakel utöver det vanliga.

Biljetter släpps fredag 8 juni klockan 10:00 och beräknas bli årets mest efterfrågade.

"Göteborg betyder enormt mycket för mig. Det var här jag spelade en av mina allra första konserter och nu återvänder jag till den största scenen," skriver Robyn i ett pressmeddelande.

Konserten är en del av hennes "Hej"-turné som sveper igenom Skandinavien under sommaren 2026. Förband är ännu inte annonserat.

Förra gången Robyn spelade i Göteborg var 2019 på Scandinavium och biljetter slutade på 20 minuter.`,
    category: "Konserter",
    author: "Marcus Ek",
    authorAvatar: "ME",
    publishedAt: "2026-06-05",
    imageUrl: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80",
    imageAlt: "Konsertscen med ljusshow",
    trending: true,
    readTime: 3,
  },
  {
    id: "3",
    slug: "liseberg-ny-attraktion",
    title: "Liseberg avslöjar: Ny världsrekordattraktion öppnar 2027",
    excerpt: "Göteborg turistmagnet satsar miljarder på en vattenrutschbana som ska bli världens snabbaste.",
    body: `Liseberg har avslöjat sina nästa stora satsning: en vattenrutschbana som kommer att slå världsrekord i hastighet när den öppnar sommaren 2027.

Attraktionen, som fått arbetsnamnet "Vasaström", beräknas uppnå hastigheter på över 100 km/h och ha ett fall på 65 meter.

"Vi vill att Liseberg ska fortsätta vara en world class destination. Den här attraktionen är vår dristigaste satsning hittills," säger Liseberg CEO Anna Karlsson på en presskonferens i morse.

Investeringen uppgår till 1,2 miljarder kronor och är den enskilt största i nöjesparkens historia. Byggnationen startar i höst och hela södra delen av parken kommer att stängas av under 2026.`,
    category: "Nöje",
    author: "Emma Johansson",
    authorAvatar: "EJ",
    publishedAt: "2026-06-04",
    imageUrl: "https://images.unsplash.com/photo-1551998132-c53f8519bda9?w=800&q=80",
    imageAlt: "Nöjespark attraktion",
    trending: true,
    readTime: 5,
  },
  {
    id: "4",
    slug: "ifk-goteborg-europa-chansen",
    title: "IFK Göteborg på väg mot Europa – Nilsson avgörande",
    excerpt: "Med tre matcher kvar i allsvenskan leder Blåvitt ligan med tre poäng. Forwarden Anton Nilsson har gjort 18 mål.",
    body: `Det är nu verkligen dags att börja tro. IFK Göteborg leder Allsvenskan med tre poäng med tre omgångar kvar att spela.

Lagets stora stjärna är den unge forwarden Anton Nilsson, 22, som noterat sig för häpnadsväckande 18 mål och 8 assist under säsongen.

"Vi tänker inte på tabellen. Vi fokuserar på en match i taget," säger tränaren Patrik Wernbloom till Expressen.

Nästa match är hemma på Gamla Ullevi mot AIK på söndag. Biljetter till matchen sålde slut på under en timme och Göteborgarna räknar med att se ett fullsatt hemmaarena.

Skulle IFK vinna Allsvenskan är det första gången sedan 1996 och skulle innebära kvalspel till Europa League.`,
    category: "Sport",
    author: "Karl Lindgren",
    authorAvatar: "KL",
    publishedAt: "2026-06-03",
    imageUrl: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800&q=80",
    imageAlt: "Fotboll på Ullevi",
    readTime: 3,
  },
  {
    id: "5",
    slug: "konstmuseet-ny-utställning",
    title: "Göteborgs konstmuseum öppnar storslagna Munch-retrospektiv",
    excerpt: "70 verk från Edvard Munch – inklusive tre versioner av Skriet – visas i Göteborg för första gången.",
    body: `Göteborgs Konstmuseum sätter upp sitt hittills mest ambitiösa utställningsprojekt: en fullskalig retrospektiv av den norske expressionisten Edvard Munch.

Utställningen "Munch: Det inre livet" innehåller 70 verk lånade från Munch-museet i Oslo och ett dussintal privatsamlare. Bland verken finns tre olika versioner av det ikoniska "Skriet".

"Det är en utomordentlig förmån att vi lyckats samla dessa verk. Göteborg och Munch har en stark historisk koppling som få känner till," säger museichef Helena Strand.

Utställningen öppnar 15 juni och pågår till 31 oktober. Biljetter kostar 180 kronor för vuxna och är gratis för barn under 18.`,
    category: "Kultur",
    author: "Anna Strand",
    authorAvatar: "AS",
    publishedAt: "2026-06-02",
    imageUrl: "https://images.unsplash.com/photo-1561839561-b13bcfe95249?w=800&q=80",
    imageAlt: "Konstmuseum utställning",
    readTime: 4,
  },
  {
    id: "6",
    slug: "hisingen-bästa-matkvarteren",
    title: "Hisingen exploderar: Här är de nya hetaste restaurangerna du missat",
    excerpt: "Från ramen-ställen till naturvinsbarer – ön på andra sidan älven håller på att bli Göteborgs mest spännande matkvarter.",
    body: `Länge ansågs Hisingen vara Göteborgs lillebror. Nu tar stadssdelen hämnd – med råge.

Under de senaste 18 månaderna har inte mindre än 23 nya restauranger och barer öppnat på ön. Från Lindholmen till Backa präglas Hisingen nu av ett kulinariskt uppvaknande.

Bland höjdpunkterna märks "Ramen Kungssten" på Eriksberg, naturvinskolektivet "Älvstranden", det veganska streetfoodstället "Gröna Ön" vid Sannegårdshamnen och den nyöppnade bryggeriet "Hisingebrygg" i det gamla industriområdet vid Fixfabriken.

"Det händer saker här varje vecka. Det är det mest spännande jag sett i Göteborgs matscen på länge," säger matskribenten Per Olofsson.`,
    category: "Mat",
    author: "Lena Karlsson",
    authorAvatar: "LK",
    publishedAt: "2026-06-01",
    imageUrl: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80",
    imageAlt: "Restaurang på Hisingen",
    readTime: 6,
  },
  {
    id: "7",
    slug: "gothenburg-pride-program",
    title: "West Pride 2026: Här är hela programmet – Zara Larsson headlinar",
    excerpt: "Göteborgs queer-festival presenterar sitt hitintills fullaste program med över 200 evenemang och storartist på Järntorget.",
    body: `West Pride 2026 lovar att bli den största upplagan i festivalens historia. Med Zara Larsson som huvudartist på avslutningskonserten på Järntorget och ett fullspäckat program med över 200 evenemang, sträcker sig festivalen från 13 till 20 juni.

Bland höjdpunkterna finns en gigantisk utomhusutställning på Avenyn, en filmfestival på Hagabion, debatter och föreläsningar på Världskulturmuseet och – för första gången – ett barn- och familjeprogram på Slottsskogen.

"Vi vill att alla ska kunna delta och att West Pride ska vara en folkfest för hela Göteborg," säger festivalchef Petra Lind.

Zara Larsson avslutar veckan med en gratiskonsert lördag den 20 juni. Uppsamlingsplats är Järntorget från klockan 18.`,
    category: "Nöje",
    author: "Robin Svensson",
    authorAvatar: "RS",
    publishedAt: "2026-05-31",
    imageUrl: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&q=80",
    imageAlt: "Festival firande",
    trending: true,
    readTime: 5,
  },
  {
    id: "8",
    slug: "nattklubbar-comeback",
    title: "Nattlivet vaknar: Göteborgs nya klubb-generation tar över",
    excerpt: "Efter pandemins utraderade scen återföds Göteborgs nattliv med en ny generation klubbar som blandar tekno med traditionell gothenburgsflair.",
    body: `Det var länge tyst. Men nu är nattlivet tillbaka – starkare och mer diversifierat än någonsin.

En ny generation nattklubbar har öppnat i Göteborg under det senaste året. Gemensamt är ett fokus på musikupplevelse, mer inkluderande policyer och en blandning av tekno och elektronisk musik.

Toppar listan gör "Vessel" i Tredje Långgatan med sin residenta lineup av skandinaviska DJ:s, "Arkivet" i det gamla posthuset vid Drottningtorget som blandar nattliv med konstinstallationer, och "Älven After Dark" på Lindholmen med uteservering direkt mot vattnet.

"Göteborg hade aldrig riktigt sin Berghain-moment. Nu känns det som att vi äntligen hittar vår grej," säger musikjournalisten Tomas Freij.`,
    category: "Nattliv",
    author: "DJ Freij",
    authorAvatar: "DF",
    publishedAt: "2026-05-30",
    imageUrl: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&q=80",
    imageAlt: "Nattklubb dansarna",
    readTime: 4,
  },
  {
    id: "9",
    slug: "slottsskogen-sommarevenemang",
    title: "Slottsskogen i sommar: Utomhusbiograf, yoga och parkfester varje helg",
    excerpt: "Göteborgs grönaste park fylls med sommarprogram från midsommar till och med september.",
    body: `Slottsskogen kläs för fest i sommar. Staden Göteborg presenterar ett av de fullaste utomhusprogrammen hittills med aktiviteter varje helg från midsommar till september.

Höjdpunkterna inkluderar: utomhusbiograf varje fredag och lördag kväll med filmer under stjärnhimlen, söndagsmorgon-yoga vid djurparken, en pop-up restaurangfestival i juli med 15 restauranger, och tre helgfester med livemusik i augusti.

Hela programmet är antingen gratis eller till symboliska priser. "Vi vill att Slottsskogen ska vara Göteborgs vardagsrum – öppet för alla," säger kommunalrådet Maria Persson.

Midsommarfirandet den 20-21 juni lovar att bli extra stort med folkdans, sill och snaps, och uppträdanden av lokala artister.`,
    category: "Stad",
    author: "Maria Andersen",
    authorAvatar: "MA",
    publishedAt: "2026-05-29",
    imageUrl: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80",
    imageAlt: "Park sommarfest",
    readTime: 3,
  },
];

export const events: Event[] = [
  {
    id: "e1",
    title: "West Pride – Zara Larsson",
    venue: "Järntorget",
    address: "Järntorget, Göteborg",
    date: "2026-06-20",
    time: "18:00",
    category: "Nöje",
    imageUrl: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=600&q=80",
    price: "Gratis",
    description: "West Prides avslutningskonsert med Zara Larsson.",
  },
  {
    id: "e2",
    title: "Robyn – Hej-turné",
    venue: "Ullevi",
    address: "Ullevi, Göteborg",
    date: "2026-08-15",
    time: "19:30",
    category: "Konserter",
    imageUrl: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=600&q=80",
    price: "995 kr",
    description: "Robyn spelar på Ullevi i vad som lovas bli karriärens största konsert.",
  },
  {
    id: "e3",
    title: "IFK Göteborg vs AIK",
    venue: "Gamla Ullevi",
    address: "Gamla Ullevi, Göteborg",
    date: "2026-06-08",
    time: "15:00",
    category: "Sport",
    imageUrl: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=600&q=80",
    price: "290 kr",
    description: "Avgörande allsvenskmatch. Blåvitt jagar serieledning.",
  },
  {
    id: "e4",
    title: "Munch: Det inre livet",
    venue: "Göteborgs Konstmuseum",
    address: "Götaplatsen, Göteborg",
    date: "2026-06-15",
    time: "10:00",
    category: "Kultur",
    imageUrl: "https://images.unsplash.com/photo-1561839561-b13bcfe95249?w=600&q=80",
    price: "180 kr",
    description: "Vernissage för Göteborgs Konstmuseums stora Munch-retrospektiv.",
  },
  {
    id: "e5",
    title: "Hisingedagarna – Matfestival",
    venue: "Sannegårdshamnen",
    address: "Sannegårdshamnen, Hisingen",
    date: "2026-07-12",
    time: "12:00",
    category: "Mat",
    imageUrl: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80",
    price: "Gratis inträde",
    description: "Tre dagar av Hisingens bästa mat, dryck och musik.",
  },
  {
    id: "e6",
    title: "Vessel: Summer Nights",
    venue: "Vessel Tredje Långgatan",
    address: "Tredje Långgatan 11, Göteborg",
    date: "2026-06-07",
    time: "22:00",
    category: "Nattliv",
    imageUrl: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&q=80",
    price: "150 kr",
    description: "Sommarsäsongens öppningsnatt med resident DJ-lineup.",
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getArticlesByCategory(category: Category): Article[] {
  return articles.filter((a) => a.category === category);
}

export function getFeaturedArticle(): Article {
  return articles.find((a) => a.featured) ?? articles[0];
}

export function getTrendingArticles(): Article[] {
  return articles.filter((a) => a.trending).slice(0, 4);
}
