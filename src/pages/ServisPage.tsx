import { motion } from 'framer-motion';
import { Flame, Leaf, Gauge } from 'lucide-react';

const services = [
  {
    icon: Flame,
    title: "Svařovací technika",
    desc: "Provádíme servis svařovacích zařízení MIG/MAG, TIG/WIG. Záruční i pozáruční opravy svařovacích zdrojů a hořáků.",
    contact: "servis@degas-km.cz",
    person: "Petr Černoch",
    phone: "+420 777 797 311",
  },
  {
    icon: Leaf,
    title: "Servis STIHL",
    desc: "Provádíme opravy záruční i pozáruční. Jsme oficiální prodejci a autorizovaný servisní partner značky STIHL. Opravujeme motorové pily, křovinořezy, fukary a veškerou zahradní techniku STIHL.",
    contact: "prodejna@degas-km.cz",
    person: "René Holan",
    phone: "+420 777 797 303",
  },
  {
    icon: Gauge,
    title: "Kalibrace a validace svařovacích zdrojů",
    desc: "Provádíme kalibrace a validace svařovacích zdrojů již cca 16 let na území celé Moravy. Kalibraci a validaci provádíme včetně protokolů a technických zpráv. Kontaktujte nás pro více informací.",
    contact: "servis@degas-km.cz",
    person: "Petr Černoch",
    phone: "+420 777 797 311",
  },
];

export default function ServisPage() {
  return (
    <div id="servis-page-wrapper-k2m9n4" className="min-h-screen bg-[#f8fafc]">
      {/* Hero */}
      <div className="bg-[#1e293b] pt-36 pb-20 px-4" id="servis-hero-a1b2c3">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-[#ea580c] font-semibold uppercase tracking-wider text-sm mb-3">Servis</p>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Záruční i pozáruční servis
            </h1>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              Nabízíme záruční i pozáruční servis značky STIHL, kalibraci a validaci svařovacích zdrojů,
              včetně protokolů a technických zpráv, a také servis svařovací techniky.
              V případě dotazů nás neváhejte kontaktovat.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Service Cards */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20" id="servis-cards-wrapper-d4e6f8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 flex flex-col"
                id={`servis-card-${i}-g2h4j6`}
              >
                <div className="w-14 h-14 bg-orange-50 rounded-xl flex items-center justify-center mb-6">
                  <Icon className="w-7 h-7 text-[#ea580c]" />
                </div>
                <h2 className="text-xl font-bold text-slate-900 mb-4">{s.title}</h2>
                <p className="text-slate-600 leading-relaxed flex-grow mb-6">{s.desc}</p>
                <div className="border-t border-slate-100 pt-5 space-y-1 text-sm text-slate-500">
                  <p className="font-semibold text-slate-800">{s.person}</p>
                  <p>
                    <a href={`tel:${s.phone.replace(/\s/g, '')}`} className="hover:text-[#ea580c] transition-colors">
                      {s.phone}
                    </a>
                  </p>
                  <p>
                    <a href={`mailto:${s.contact}`} className="hover:text-[#ea580c] transition-colors">
                      {s.contact}
                    </a>
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-[#1e293b] py-16 px-4 text-center" id="servis-cta-p7l3k9">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Máte poruchu nebo dotaz?</h2>
        <p className="text-slate-400 mb-8 max-w-xl mx-auto">
          Naši servisní technici jsou připraveni vám pomoci. Kontaktujte nás telefonicky nebo e-mailem.
        </p>
        <a
          href="mailto:servis@degas-km.cz"
          className="inline-block bg-[#ea580c] hover:bg-[#c2410c] text-white font-bold px-8 py-4 rounded-md transition-colors duration-300"
        >
          Kontaktovat servis
        </a>
      </div>
    </div>
  );
}
