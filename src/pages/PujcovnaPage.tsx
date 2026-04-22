import { motion } from 'framer-motion';
import { Info } from 'lucide-react';

type RentalItem = {
  name: string;
  dayPrice: number;
  weekendPrice: number;
  category: string;
};

const rentalItems: RentalItem[] = [
  // Vrtačky
  { name: "Vrtačka elektrická příklepová", dayPrice: 150, weekendPrice: 250, category: "Vrtačky" },
  // Bourací kladiva
  { name: "Bourací kladivo SDS max 10 kg", dayPrice: 450, weekendPrice: 800, category: "Bourací kladiva" },
  { name: "Kombinované kladivo SDS max 8 kg", dayPrice: 390, weekendPrice: 680, category: "Bourací kladiva" },
  { name: "Kombinované kladivo SDS+ 2 kg", dayPrice: 190, weekendPrice: 300, category: "Bourací kladiva" },
  { name: "Bourací kladivo SDS MAX 5 kg", dayPrice: 250, weekendPrice: 400, category: "Bourací kladiva" },
  { name: "Bourací kladivo šestihran 30 mm 17 kg", dayPrice: 590, weekendPrice: 990, category: "Bourací kladiva" },
  // Pily
  { name: "Pila okružní 190 mm", dayPrice: 300, weekendPrice: 500, category: "Pily" },
  { name: "Přímočará pila", dayPrice: 250, weekendPrice: 400, category: "Pily" },
  // Doplňky pro stavbu
  { name: "Průmyslový vysavač", dayPrice: 300, weekendPrice: 500, category: "Doplňky pro stavbu" },
  { name: "Míchadlo", dayPrice: 150, weekendPrice: 250, category: "Doplňky pro stavbu" },
  { name: "Laser křížový se stativem", dayPrice: 300, weekendPrice: 500, category: "Doplňky pro stavbu" },
  { name: "Vibrační deska 95 kg", dayPrice: 500, weekendPrice: 900, category: "Doplňky pro stavbu" },
  { name: "Vibrátor betonu", dayPrice: 250, weekendPrice: 400, category: "Doplňky pro stavbu" },
  { name: "Míchadlo dvoumetlové", dayPrice: 200, weekendPrice: 350, category: "Doplňky pro stavbu" },
  { name: "Elektrocentrála 3,5 kVA (230 V)", dayPrice: 390, weekendPrice: 690, category: "Doplňky pro stavbu" },
  { name: "Drážkovací fréza Makita SG1251J 125 mm", dayPrice: 290, weekendPrice: 500, category: "Doplňky pro stavbu" },
  // Brusky
  { name: "Úhlová bruska 230 mm", dayPrice: 150, weekendPrice: 250, category: "Brusky" },
  { name: "Úhlová bruska s regulací otáček 125 mm", dayPrice: 125, weekendPrice: 200, category: "Brusky" },
  { name: "Excentrická bruska 125 mm", dayPrice: 100, weekendPrice: 170, category: "Brusky" },
  { name: "Leštička orbitální 150 mm", dayPrice: 200, weekendPrice: 300, category: "Brusky" },
  { name: "Pásová bruska", dayPrice: 250, weekendPrice: 400, category: "Brusky" },
  // Svařovací technika
  { name: "Svařovací podpěťový invertorový stroj", dayPrice: 300, weekendPrice: 500, category: "Svařovací technika" },
  { name: "Svářečka plastů", dayPrice: 250, weekendPrice: 400, category: "Svařovací technika" },
  // Ostatní
  { name: "Kalové čerpadlo", dayPrice: 150, weekendPrice: 250, category: "Ostatní" },
  { name: "Tlaková myčka 160 bar", dayPrice: 450, weekendPrice: 800, category: "Ostatní" },
  { name: "Nabíječka autobaterií (20–300 A)", dayPrice: 150, weekendPrice: 250, category: "Ostatní" },
  { name: "Kompresor 230 V", dayPrice: 200, weekendPrice: 350, category: "Ostatní" },
  { name: "Podlahový mycí stroj", dayPrice: 890, weekendPrice: 1590, category: "Ostatní" },
];

const categories = ["Vrtačky", "Bourací kladiva", "Pily", "Doplňky pro stavbu", "Brusky", "Svařovací technika", "Ostatní"];

export default function PujcovnaPage() {
  return (
    <div id="pujcovna-page-wrapper-n8m2k4" className="min-h-screen bg-[#f8fafc]">
      {/* Hero */}
      <div className="bg-[#1e293b] pt-36 pb-20 px-4" id="pujcovna-hero-a1b2c3">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-[#ea580c] font-semibold uppercase tracking-wider text-sm mb-3">Půjčovna nářadí</p>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Půjčte si, co potřebujete
            </h1>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              Nabízíme pronájem širokého sortimentu nářadí a strojů pro všechny vaše projekty.
              Půjčovna s bezkonkurenčně nejširším sortimentem v Kroměříži a okolí!
            </p>
          </motion.div>
        </div>
      </div>

      {/* Price list by category */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16" id="pujcovna-content-d4e6f8">
        {categories.map((cat) => {
          const items = rentalItems.filter((item) => item.category === cat);
          return (
            <motion.div
              key={cat}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-12"
              id={`pujcovna-cat-${cat.toLowerCase().replace(/\s/g, '-')}`}
            >
              <h2 className="text-xl font-bold text-slate-900 mb-4 pb-2 border-b-2 border-[#ea580c] inline-block">
                {cat}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {items.map((item, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-xl border border-slate-100 shadow-sm p-5 flex flex-col justify-between"
                    id={`pujcovna-item-${i}-${cat}`}
                  >
                    <p className="font-semibold text-slate-800 mb-4 leading-snug">{item.name}</p>
                    <div className="flex gap-4 mt-auto">
                      <div className="flex-1 bg-slate-50 rounded-lg p-3 text-center">
                        <p className="text-xs text-slate-500 mb-1">Za den</p>
                        <p className="text-lg font-bold text-[#ea580c]">{item.dayPrice} Kč</p>
                      </div>
                      <div className="flex-1 bg-slate-50 rounded-lg p-3 text-center">
                        <p className="text-xs text-slate-500 mb-1">Za víkend</p>
                        <p className="text-lg font-bold text-slate-700">{item.weekendPrice} Kč</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}

        {/* Terms */}
        <div className="bg-white rounded-2xl border border-slate-200 p-8 mt-8" id="pujcovna-terms-v3b7n1">
          <div className="flex items-start gap-4">
            <Info className="w-6 h-6 text-[#ea580c] shrink-0 mt-1" />
            <div className="space-y-3 text-slate-600 text-sm leading-relaxed">
              <p><strong className="text-slate-800">Platnost cen</strong> od 01.04.2018 do vydání nového ceníku. Základní sazba je jeden den. Nájem za každý další den počíná běžet při započetí dalších 24 hodin nájmu.</p>
              <p><strong className="text-slate-800">Kauce:</strong> Při zapůjčení nářadí je vyžadována vratná kauce, jejíž výše je závislá na druhu stroje (rozpětí kauce je od 3 000 – 15 000 Kč s DPH). Po vrácení stroje je vrácena zpět i kauce. Kauci lze složit pomocí blokace na platební kartě.</p>
              <p><strong className="text-slate-800">Doklad totožnosti:</strong> Pro uzavření nájemní smlouvy je potřeba předložit doklad totožnosti (občanský průkaz).</p>
              <p><strong className="text-slate-800">Spotřební materiál</strong> (např. vrtáky, sekáče, kotouče atd.) není v ceně půjčovného a je potřeba si jej u nás zapůjčit (účtuje se zvlášť), nebo zakoupit.</p>
              <p><strong className="text-slate-800">Servis:</strong> Na půjčované nářadí je pravidelně prováděn servis a revizní prohlídky naším servisním technikem.</p>
              <p>Ceny jsou uvedeny <strong className="text-slate-800">včetně DPH</strong>.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
