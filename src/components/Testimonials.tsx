import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: "Pavel V.",
    text: "Zaměstnanci v obchodě mají příjemný přístup k zákazníkům. Když jsem si hledal zboží, napsal jsem do e-mailu, že je prosím, aby mi dali co nejrychleji vědět, jestli zboží mají. Hned druhý den v osm ráno mi volali na telefon a informovali mě, že mají zboží na skladě. Když jsem potom přijel do prodejny, zaměstnanci mi bez problému poradili se vším. Přístup na úžasné úrovni a ceny jsou jedny z nejnižších z okolí. Jsem nadmíru spokojen.",
  },
  {
    name: "Václav K.",
    text: "Hledal jsem kde koupím nejlevněji to co jsem potřeboval, a našel jsem to v tomto obchodě. Jako bonus jsem získal dobrou komunikaci a ochotný personál. Pokud sháníte potřeby pro sváření a letování, pak je to obchod pro vás.",
  },
  {
    name: "Markéta J.",
    text: "Pán mi v obchodě odborně a trpělivě poradil, jelikož tomu moc nerozumím (byl to dárek pro mého manžela). Výborný obchod s perfektní komunikací a širokým sortimentem s výhodnou cenou. Doporučuji.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials-section-d2r8f4"
      className="py-24 bg-[#f8fafc]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16" id="testimonials-header-a1b2c3">
          <h2
            className="text-[#ea580c] font-semibold tracking-wider uppercase text-sm mb-3"
            id="testimonials-subtitle-x4y6z8"
          >
            Hodnocení zákazníků
          </h2>
          <h3
            className="text-4xl md:text-5xl font-bold text-slate-900"
            id="testimonials-title-p7l3k9"
          >
            Co říkají naši zákazníci
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="testimonials-grid-m5n7b3">
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 flex flex-col"
              id={`testimonial-card-${index}-w4e6r8`}
            >
              <Quote className="w-8 h-8 text-[#ea580c] mb-4 shrink-0" />
              <div className="flex gap-1 mb-4" id={`testimonial-stars-${index}`}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#ea580c] text-[#ea580c]" />
                ))}
              </div>
              <p
                className="text-slate-600 leading-relaxed flex-grow mb-6 italic"
                id={`testimonial-text-${index}`}
              >
                "{t.text}"
              </p>
              <div className="border-t border-slate-100 pt-5" id={`testimonial-author-${index}`}>
                <p className="font-bold text-slate-900">{t.name}</p>
                <p className="text-sm text-slate-500">Ověřený zákazník</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
