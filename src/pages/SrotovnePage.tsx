import { motion } from 'framer-motion';
import { Tag, CheckCircle, MapPin } from 'lucide-react';

const applicableItems = [
  "Veškeré ruční i elektrické nářadí profi i hobby výrobců",
  "Všechny stroje a zařízení pro výrobu, dílny, zahradní a lesní techniku",
  "Široký sortiment v oblasti svařovací techniky",
];

export default function SrotovnePage() {
  return (
    <div id="srotovne-page-wrapper-c8m2n4" className="min-h-screen bg-[#f8fafc]">
      {/* Hero */}
      <div className="bg-[#1e293b] pt-36 pb-20 px-4" id="srotovne-hero-a1b2c3">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 bg-[#ea580c] text-white text-sm font-bold px-5 py-2 rounded-full mb-6">
              <Tag className="w-4 h-4" />
              Aktuální akce
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Šrotovné – sleva 5 až 15 %
            </h1>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              Je načase vyměnit staré za nové! Přineste staré, nefunkční nebo poničené nářadí
              a dostanete od nás slevu na nové zboží.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20" id="srotovne-content-d4e6f8">

        {/* Discount badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-[#ea580c] rounded-2xl p-10 text-center text-white mb-12"
          id="srotovne-badge-v3b7n1"
        >
          <p className="text-6xl font-bold mb-3">5 – 15 %</p>
          <p className="text-xl font-semibold opacity-90">sleva za vaše staré nářadí</p>
        </motion.div>

        {/* Applicable */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8 mb-8"
          id="srotovne-applicable-g2h4j6"
        >
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Slevu lze uplatnit na:</h2>
          <ul className="space-y-4">
            {applicableItems.map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-[#ea580c] shrink-0 mt-0.5" />
                <span className="text-slate-700">{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Note */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-slate-100 rounded-xl p-5 text-sm text-slate-600 mb-10"
          id="srotovne-note-p7l3k9"
        >
          <strong className="text-slate-800">Upozornění:</strong> Sleva se nevztahuje na již zlevněné a akční zboží.
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-[#1e293b] rounded-2xl p-8 text-center"
          id="srotovne-cta-m5n7b3"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <MapPin className="w-6 h-6 text-[#ea580c]" />
            <h2 className="text-xl font-bold text-white">Zastavte se k nám na prodejnu</h2>
          </div>
          <p className="text-slate-400 mb-6">
            Pro více informací nás kontaktujte nebo se zastavte přímo do naší prodejny na Hulínské ulici v Kroměříži.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+420573502211"
              className="inline-block bg-[#ea580c] hover:bg-[#c2410c] text-white font-bold px-8 py-4 rounded-md transition-colors duration-300"
            >
              +420 573 502 211
            </a>
            <a
              href="mailto:prodejna@degas-km.cz"
              className="inline-block border-2 border-white/30 hover:border-white text-white font-bold px-8 py-4 rounded-md transition-colors duration-300"
            >
              prodejna@degas-km.cz
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
