import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Flame, Zap, Settings, Forklift, Ruler, Cog,
  TreePine, ShieldCheck, Wind, Hammer, Layers,
  Wrench, HardHat, Flower2, Tag, Sparkles,
  Battery, Package, Leaf
} from 'lucide-react';

const categories = [
  { title: "Brusivo", id: "brusivo", icon: Layers, desc: "Kotouče, pásy, archy a další brusné materiály pro dokonalý povrch." },
  { title: "Elektrické nářadí", id: "elektricke-naradi", icon: Zap, desc: "Vrtačky, brusky, pily a další elektrické nástroje pro profesionály." },
  { title: "Kovoobráběcí nástroje", id: "kovoobrabeci-nastroje", icon: Settings, desc: "Nástroje pro přesné obrábění kovů všech typů." },
  { title: "Manipulační technika", id: "manipulacni-technika", icon: Forklift, desc: "Vozíky, jeřáby a zařízení pro manipulaci s materiálem." },
  { title: "Měřící nástroje", id: "merici-nastroje", icon: Ruler, desc: "Přesné měřicí přístroje, na které se můžete spolehnout." },
  { title: "Kovoobráběcí stroje", id: "kovoobrabeci-stroje", icon: Cog, desc: "Soustruhy, frézky a další stroje pro kovoobrábění." },
  { title: "Dřevoobráběcí stroje", id: "drevoobrabeci-stroje", icon: TreePine, desc: "Stroje pro profesionální zpracování dřeva." },
  { title: "Ochranné pomůcky", id: "ochranne-pomucky", icon: ShieldCheck, desc: "Bezpečnost práce na prvním místě – helmy, rukavice, brýle a více." },
  { title: "Plyn a plynové hořáky", id: "plyn-a-plynove-horaky", icon: Flame, desc: "Plynové hořáky, regulátory tlaku a příslušenství." },
  { title: "Ruční nářadí", id: "rucni-naradi", icon: Hammer, desc: "Klíče, kladiva, šroubováky a veškeré ruční nářadí." },
  { title: "Přídavné svařovací materiály", id: "pridavne-svarovaci-materialy", icon: Wrench, desc: "Elektrody, dráty, tavidla a další spotřební materiál pro svářeče." },
  { title: "Svařovací technika", id: "svarovaci-technika", icon: Flame, desc: "Svářečky MIG/MAG, TIG, MMA a kompletní svařovací příslušenství." },
  { title: "Vzduchotechnika", id: "vzduchotechnika", icon: Wind, desc: "Kompresory, hadice, spojky a vzduchové nástroje." },
  { title: "Stavební technika", id: "stavebni-technika", icon: HardHat, desc: "Míchačky, lešení, bourací kladiva a stavební vybavení." },
  { title: "Zahrada", id: "zahrada", icon: Flower2, desc: "Zahradní nářadí a nástroje pro péči o zahradu." },
  { title: "Značkovače a popisovače", id: "znackovace-a-popisovace", icon: Tag, desc: "Průmyslové značkovače, štítkovače a popisovací přístroje." },
  { title: "Čistící technika", id: "cistici-technika", icon: Sparkles, desc: "Vysokotlaké čističe, vysavače a průmyslové čistící stroje." },
  { title: "Repas akumulátorů", id: "repas-akumulatoru", icon: Battery, desc: "Oprava a repasování akumulátorů pro elektrické nářadí." },
  { title: "Půjčovna nářadí", id: "pujcovna-naradi", icon: Package, desc: "Krátkodobý i dlouhodobý pronájem strojů a nářadí pro vaše projekty." },
  { title: "Zahradní technika", id: "zahradni-technika", icon: Leaf, desc: "Sekačky, křovinořezy, fukary a zahradní stroje." },
];

export default function Assortment() {
  const navigate = useNavigate();

  return (
    <section
      id="assortment-section-v7b5n2"
      className="py-24 bg-[#1e293b]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16" id="assortment-header-wrapper-m9n2b4">
          <h2
            className="text-[#ea580c] font-semibold tracking-wider uppercase text-sm mb-3"
            id="assortment-subtitle-c1x3z5"
          >
            Náš sortiment
          </h2>
          <h3
            className="text-4xl md:text-5xl font-bold text-white mb-4"
            id="assortment-title-p8l4k2"
          >
            Vše, co potřebujete pro práci
          </h3>
          <p className="text-slate-400 text-lg" id="assortment-desc-r3t5y7">
            Nabízíme široký sortiment nářadí, strojů a vybavení pro řemeslníky, firmy i domácí kutily.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 mb-10" id="assortment-grid-w5e7r9">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
                className="group bg-slate-800/60 hover:bg-[#ea580c] border border-slate-700/50 hover:border-[#ea580c] rounded-xl p-5 cursor-pointer transition-all duration-300 flex flex-col items-center text-center"
                id={`assortment-card-${index}-t3y5u7`}
                onClick={() => navigate(`/sortiment?kategorie=${category.id}`)}
              >
                <div className="w-12 h-12 flex items-center justify-center mb-3 bg-slate-700/60 group-hover:bg-white/20 rounded-lg transition-colors duration-300">
                  <Icon className="w-6 h-6 text-[#ea580c] group-hover:text-white transition-colors duration-300" />
                </div>
                <h4 className="text-sm font-semibold text-white leading-tight" id={`assortment-card-title-${index}`}>
                  {category.title}
                </h4>
                <p className="text-xs text-slate-400 group-hover:text-white/80 mt-2 leading-snug transition-colors duration-300" id={`assortment-card-desc-${index}`}>
                  {category.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
        <div className="text-center mt-2">
          <button
            onClick={() => navigate('/sortiment')}
            className="inline-block bg-white/10 hover:bg-[#ea580c] border border-white/20 hover:border-[#ea580c] text-white font-semibold px-8 py-3 rounded-md transition-all duration-300"
          >
            Zobrazit celý sortiment
          </button>
        </div>
      </div>
    </section>
  );
}
