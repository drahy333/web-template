import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

export default function About() {
  const features = [
    "Komplexní prodej a půjčovna",
    "Odborný záruční a pozáruční servis",
    "Rozvoz zboží přímo k zákazníkovi",
    "Široký výběr ochranných pomůcek"
  ];

  return (
    <section 
      id="about-section-m8k2n4" 
      className="py-24 md:py-32 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            id="about-image-wrapper-c4v9b2"
            className="relative"
          >
            <div className="absolute -inset-4 bg-[#f8fafc] rounded-2xl transform -rotate-3 z-0" id="about-image-bg-decor-n1m3x5"></div>
            <img 
              src="/about-workshop.png" 
              alt="Řemeslník měří dřevo v dílně"
              className="relative z-10 rounded-2xl shadow-xl w-full object-cover aspect-[4/5] md:aspect-square"
              id="about-image-main-j8k2l4"
            />
            <div 
              className="absolute -bottom-8 -right-8 bg-[#1e293b] p-6 rounded-xl shadow-2xl z-20 hidden md:block"
              id="about-experience-badge-p3t7r1"
            >
              <p className="text-white font-display text-4xl font-bold mb-1">15+</p>
              <p className="text-slate-300 text-sm font-medium">Let na trhu<br/>v Kroměříži</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            id="about-content-wrapper-v6b4n8"
          >
            <h2 
              className="text-[#ea580c] font-semibold tracking-wider uppercase text-sm mb-3"
              id="about-subtitle-w2e4r6"
            >
              O společnosti Degas
            </h2>
            <h3 
              className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight"
              id="about-title-q1w3e5"
            >
              Vše pro vaši dílnu i stavbu pod jednou střechou
            </h3>
            <p 
              className="text-lg text-slate-600 mb-8"
              id="about-description-m9n7b5"
            >
              Jsme stabilní společnost zabývající se prodejem a půjčováním svařovací techniky, ručního a elektrického nářadí, ochranných pomůcek, brusiva, vzduchotechniky a spojovacího materiálu. Náš cíl je poskytnout řemeslníkům a firmám v regionu spolehlivé vybavení, na které se mohou spolehnout každý den.
            </p>

            <ul className="space-y-4 mb-10" id="about-features-list-z8x6c4">
              {features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3" id={`about-feature-item-${index}`}>
                  <CheckCircle className="w-6 h-6 text-[#ea580c] shrink-0 mt-0.5" />
                  <span className="text-slate-700 font-medium">{feature}</span>
                </li>
              ))}
            </ul>

            <button 
              onClick={() => document.getElementById('contact-section-k4m9x1')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-block bg-[#1e293b] text-white px-8 py-3 rounded-md font-semibold hover:bg-slate-800 transition-colors"
              id="about-cta-btn-l2k4j6"
            >
              Zjistit více
            </button>
          </motion.div>

        </div>
      </div>
    </section>
  );
}