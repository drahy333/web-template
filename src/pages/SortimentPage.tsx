import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Phone, Mail, ArrowLeft } from 'lucide-react';
import { useSearchParams, Link } from 'react-router-dom';
import { sortimentData, type Category, type Subcategory } from '../data/sortiment';

function SubcategoryDetail({ sub }: { sub: Subcategory }) {
  const isContactNote = sub.desc?.startsWith('Pro více informací');
  return (
    <motion.div
      key={sub.name}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8"
      id="sortiment-detail-panel"
    >
      <h2 className="text-2xl font-bold text-slate-900 mb-5">{sub.name}</h2>

      {sub.desc && (
        <p className="text-slate-600 leading-relaxed mb-6 whitespace-pre-line">{sub.desc}</p>
      )}

      {sub.items && sub.items.length > 0 && (
        <div className="mb-6">
          <h3 className="font-semibold text-slate-800 mb-3">K dispozici:</h3>
          <ul className="space-y-2">
            {sub.items.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-slate-600">
                <ChevronRight className="w-4 h-4 text-[#ea580c] shrink-0 mt-0.5" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}

      {sub.brands && sub.brands.length > 0 && (
        <div className="mb-6">
          <h3 className="font-semibold text-slate-800 mb-3">Dostupné značky:</h3>
          <div className="flex flex-wrap gap-2">
            {sub.brands.map((brand, i) => (
              <span
                key={i}
                className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      )}

      {isContactNote && (
        <div className="mt-4 p-5 bg-orange-50 rounded-xl border border-orange-100 space-y-2">
          <p className="font-semibold text-slate-800">Máte zájem o tento produkt?</p>
          <p className="text-slate-600 text-sm">Neváhejte nás kontaktovat – rádi odpovíme na všechny vaše dotazy.</p>
          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <a href="tel:+420777797303" className="inline-flex items-center gap-2 text-sm font-medium text-[#ea580c] hover:underline">
              <Phone className="w-4 h-4" /> +420 777 797 303
            </a>
            <a href="tel:+420777797304" className="inline-flex items-center gap-2 text-sm font-medium text-[#ea580c] hover:underline">
              <Phone className="w-4 h-4" /> +420 777 797 304
            </a>
            <a href="mailto:prodejna@degas-km.cz" className="inline-flex items-center gap-2 text-sm font-medium text-[#ea580c] hover:underline">
              <Mail className="w-4 h-4" /> prodejna@degas-km.cz
            </a>
          </div>
        </div>
      )}

      {!isContactNote && (
        <div className="mt-6 pt-6 border-t border-slate-100">
          <p className="text-sm text-slate-500 mb-3">Máte zájem nebo potřebujete více informací?</p>
          <div className="flex flex-wrap gap-3">
            <a href="tel:+420777797303" className="inline-flex items-center gap-2 text-sm font-medium text-[#ea580c] hover:underline">
              <Phone className="w-4 h-4" /> +420 777 797 303
            </a>
            <a href="mailto:prodejna@degas-km.cz" className="inline-flex items-center gap-2 text-sm font-medium text-[#ea580c] hover:underline">
              <Mail className="w-4 h-4" /> prodejna@degas-km.cz
            </a>
          </div>
        </div>
      )}
    </motion.div>
  );
}

export default function SortimentPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);
  const [activeSub, setActiveSub] = useState<Subcategory | null>(null);

  useEffect(() => {
    const catId = searchParams.get('kategorie');
    const subName = searchParams.get('podkategorie');
    if (catId) {
      const cat = sortimentData.find((c) => c.id === catId) ?? null;
      setActiveCategory(cat);
      if (cat && subName) {
        const sub = cat.subcategories.find((s) => s.name === decodeURIComponent(subName)) ?? null;
        setActiveSub(sub);
      } else {
        setActiveSub(null);
      }
    } else {
      setActiveCategory(null);
      setActiveSub(null);
    }
  }, [searchParams]);

  const selectCategory = (cat: Category) => {
    setSearchParams({ kategorie: cat.id });
  };

  const selectSub = (sub: Subcategory) => {
    setSearchParams({ kategorie: activeCategory!.id, podkategorie: encodeURIComponent(sub.name) });
  };

  const goBack = () => {
    if (activeSub) {
      setSearchParams({ kategorie: activeCategory!.id });
    } else {
      setSearchParams({});
    }
  };

  return (
    <div id="sortiment-page-wrapper-m4n8k2" className="min-h-screen bg-[#f8fafc]">
      {/* Hero */}
      <div className="bg-[#1e293b] pt-36 pb-16 px-4" id="sortiment-hero-a1b2c3">
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-[#ea580c] font-semibold uppercase tracking-wider text-sm mb-3">Sortiment</p>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Nabízíme široký sortiment nářadí</h1>
            <p className="text-slate-300 text-lg max-w-2xl">
              Vyberte kategorii a zjistěte, co vše nabízíme. Pro objednávku nebo dotaz nás neváhejte kontaktovat.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="bg-white border-b border-slate-200 px-4 py-3" id="sortiment-breadcrumb">
        <div className="max-w-6xl mx-auto flex items-center gap-2 text-sm text-slate-500">
          <button onClick={() => setSearchParams({})} className="hover:text-[#ea580c] transition-colors">Sortiment</button>
          {activeCategory && (
            <>
              <ChevronRight className="w-4 h-4" />
              <button onClick={() => setSearchParams({ kategorie: activeCategory.id })} className="hover:text-[#ea580c] transition-colors">{activeCategory.name}</button>
            </>
          )}
          {activeSub && (
            <>
              <ChevronRight className="w-4 h-4" />
              <span className="text-slate-800 font-medium">{activeSub.name}</span>
            </>
          )}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10" id="sortiment-content-d4e6f8">

        {/* === ALL CATEGORIES === */}
        <AnimatePresence mode="wait">
          {!activeCategory && (
            <motion.div
              key="categories"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
              id="sortiment-cat-grid"
            >
              {sortimentData.map((cat, i) => (
                <motion.button
                  key={cat.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.03 }}
                  onClick={() => selectCategory(cat)}
                  className="bg-white hover:bg-[#ea580c] group border border-slate-100 rounded-xl p-5 text-left shadow-sm transition-all duration-300 flex flex-col gap-2"
                  id={`sortiment-cat-btn-${cat.id}`}
                >
                  <span className="font-semibold text-slate-900 group-hover:text-white transition-colors leading-snug">
                    {cat.name}
                  </span>
                  <span className="text-xs text-slate-400 group-hover:text-white/80 transition-colors">
                    {cat.subcategories.length} podkategorií
                  </span>
                </motion.button>
              ))}
            </motion.div>
          )}

          {/* === SUBCATEGORIES === */}
          {activeCategory && !activeSub && (
            <motion.div
              key="subcategories"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              id="sortiment-sub-view"
            >
              <button onClick={goBack} className="flex items-center gap-2 text-sm text-slate-500 hover:text-[#ea580c] mb-6 transition-colors">
                <ArrowLeft className="w-4 h-4" /> Zpět na všechny kategorie
              </button>
              <h2 className="text-2xl font-bold text-slate-900 mb-6">{activeCategory.name}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {activeCategory.subcategories.map((sub, i) => (
                  <motion.button
                    key={sub.name}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.04 }}
                    onClick={() => selectSub(sub)}
                    className="bg-white hover:bg-[#ea580c] group border border-slate-100 rounded-xl p-5 text-left shadow-sm transition-all duration-300 flex items-center justify-between"
                    id={`sortiment-sub-btn-${i}`}
                  >
                    <span className="font-medium text-slate-800 group-hover:text-white transition-colors">
                      {sub.name}
                    </span>
                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-white shrink-0 transition-colors" />
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {/* === DETAIL === */}
          {activeCategory && activeSub && (
            <motion.div
              key="detail"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              id="sortiment-detail-view"
            >
              <button onClick={goBack} className="flex items-center gap-2 text-sm text-slate-500 hover:text-[#ea580c] mb-6 transition-colors">
                <ArrowLeft className="w-4 h-4" /> Zpět na {activeCategory.name}
              </button>
              <SubcategoryDetail sub={activeSub} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Contact CTA */}
        <div className="mt-16 bg-[#1e293b] rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6" id="sortiment-cta-p7l3k9">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">Nenašli jste, co hledáte?</h3>
            <p className="text-slate-400">Kontaktujte nás – náš sortiment je širší, než ukazuje tento přehled.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a href="tel:+420573502211" className="inline-flex items-center gap-2 bg-[#ea580c] hover:bg-[#c2410c] text-white font-bold px-6 py-3 rounded-md transition-colors">
              <Phone className="w-4 h-4" /> +420 573 502 211
            </a>
            <Link to="/kontakt" className="inline-flex items-center gap-2 border-2 border-white/30 hover:border-white text-white font-bold px-6 py-3 rounded-md transition-colors">
              Napsat zprávu
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
