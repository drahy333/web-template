import { motion } from 'framer-motion';
import { Calendar, User } from 'lucide-react';

const posts = [
  {
    title: "Vybavení pro domácí i profesionální dílnu",
    date: "21. 3. 2017",
    author: "Degas s.r.o.",
    content: `Snahy o minimalizaci námahy, ušetření jednak energie a jednak času a neustálý technologický pokrok zavítaly i do dílen. Ať už budete hovořit o domácích kutilech či profesionálech, kteří se ruční prací živí, nářadí, nástroje a vybavení do dílny jsou něčím, bez čeho se neobejdou.

Jaké vybavení je pro řemeslníky naprostým základem? A jak funguje aku nářadí?

Elektrické nástroje vládnou řemeslníkům. V současné době je jednoznačným trendem přechod od tradičního ručního nářadí k elektrickému – ať už jde o vrtačky, šroubováky, brusky nebo pily. Výhodou elektrického nářadí je především vyšší výkon, rychlost a přesnost práce. Moderní akumulátorové nástroje pak přinášejí navíc mobilitu – pracujete bez kabelu, takže nejste omezeni délkou šňůry nebo dostupností elektrické zásuvky.

Dobrá dílna by měla být vybavena kvalitním pracovním stolem, dostatečným osvětlením, odkládacím prostorem a samozřejmě správným nářadím. Záleží na tom, co budete v dílně vyrábět či opravovat – jiné nástroje potřebuje tesař, jiné autoopravář, jiné domácí kutil.`,
  },
  {
    title: "Běžné vybavení každého kutila",
    date: "5. 2. 2017",
    author: "Degas s.r.o.",
    content: `Pokud za kutila nepovažujeme někoho, kdo jednou za rok zatluče tři hřebíky a vymění dvě prasklé žárovky, potřebuje do své dílny správné vybavení. Aby mu šla práce lépe od ruky, nějaký ten pomocník je nutností.

V zásadě existují dvě varianty nástrojů, které si kutil může pořídit. Buď se bude maximálně spoléhat na svoji zručnost a své dovednosti, v tom případě sáhne po manuálních nářadích – v případě opačném si bude chtít práci usnadnit pomocí elektrického nářadí.

Základní výbava domácí dílny by měla zahrnovat:

• Vrtačku nebo aku šroubovák – nezastupitelný pomocník pro vrtání a šroubování.
• Sadu šroubováků – ploché i křížové v různých velikostech.
• Kladivo – klasické i gumové pro jemné práce.
• Sadu klíčů a kleští – pro montáž a opravy.
• Metr a vodováhu – přesné měření je základ.
• Úhlovou brusku – pro řezání a broušení kovů.
• Pracovní stůl nebo ponk – stabilní plocha je nutností.

Investice do kvalitního nářadí se vždy vyplatí. Levné nástroje se rychle opotřebují, nefungují správně a mohou být i nebezpečné. Přijďte k nám do prodejny a my vám rádi poradíme s výběrem.`,
  },
];

export default function BlogPage() {
  return (
    <div id="blog-page-wrapper-p9l3k7" className="min-h-screen bg-[#f8fafc]">
      {/* Hero */}
      <div className="bg-[#1e293b] pt-36 pb-20 px-4" id="blog-hero-a1b2c3">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-[#ea580c] font-semibold uppercase tracking-wider text-sm mb-3">Blog</p>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Blog a aktuality
            </h1>
            <p className="text-slate-300 text-lg max-w-xl mx-auto">
              Tipy, novinky a zajímavosti ze světa nářadí a dílenského vybavení.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Posts */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-12" id="blog-posts-d4e6f8">
        {posts.map((post, i) => (
          <motion.article
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden"
            id={`blog-post-${i}-g2h4j6`}
          >
            <div className="p-8 md:p-10">
              <div className="flex items-center gap-5 text-sm text-slate-500 mb-5">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  {post.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <User className="w-4 h-4" />
                  {post.author}
                </span>
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-6">{post.title}</h2>
              <div className="text-slate-600 leading-relaxed whitespace-pre-line">
                {post.content}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
