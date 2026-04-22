import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import heroBackground from '../assets/hero-tools-display.png';

export default function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      id="hero-section-x1y2z3"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url('${heroBackground}')`,
          backgroundPosition: 'center',
          backgroundSize: 'cover',
        }}
        id="hero-bg-image-p4k9m2"
      />
      
      {/* Dark Overlay for Contrast */}
      <div 
        className="absolute inset-0 bg-slate-900/75 z-0"
        id="hero-overlay-n5b7v1"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center md:text-left flex flex-col items-center md:items-start pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
          id="hero-content-wrapper-c2x8j4"
        >
          <div 
            className="inline-block px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-sm font-semibold tracking-wider mb-6"
            id="hero-badge-m3v9k1"
          >
            PRODEJ NÁŘADÍ KROMĚŘÍŽ
          </div>
          
          <h1 
            className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6"
            id="hero-title-t8r4e2"
          >
            Kvalitní nářadí pro <span className="text-[#ea580c]">profesionály</span> i kutily.
          </h1>
          
          <p 
            className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl"
            id="hero-subtitle-w6n2q7"
          >
            Jsme váš spolehlivý partner v oblasti prodeje, půjčování a servisu svařovací techniky a elektrického nářadí. Vybavíme vás pro každý projekt.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button 
              onClick={() => scrollTo('assortment-section-v7b5n2')}
              className="bg-[#ea580c] hover:bg-[#c2410c] text-white px-8 py-4 rounded-md font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-2 group"
              id="hero-btn-primary-k9l1m3"
            >
              Prozkoumat sortiment
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => scrollTo('contact-section-k4m9x1')}
              className="bg-transparent border-2 border-white/30 hover:border-white hover:bg-white/10 text-white px-8 py-4 rounded-md font-semibold text-lg transition-all duration-300"
              id="hero-btn-secondary-b5n7v2"
            >
              Kontaktujte nás
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}