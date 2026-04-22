import { motion } from 'framer-motion';
import { Wrench, Truck, ShoppingCart, Clock } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: ShoppingCart,
      title: "Prodej vybavení",
      desc: "Široký sortiment kvalitního ručního a elektrického nářadí, svařovací techniky a spojovacího materiálu."
    },
    {
      icon: Clock,
      title: "Půjčovna nářadí",
      desc: "Nemusíte vše kupovat. Nabízíme krátkodobý i dlouhodobý pronájem profi strojů pro vaše projekty."
    },
    {
      icon: Wrench,
      title: "Odborný servis",
      desc: "Provádíme záruční i pozáruční servis na veškeré elektrické nářadí, svařovací zdroje a hořáky."
    },
    {
      icon: Truck,
      title: "Rozvoz zákazníkům",
      desc: "Šetříme váš čas. Zakoupené či opravené zboží vám dovezeme přímo na dílnu nebo stavbu."
    }
  ];

  return (
    <section 
      id="services-section-p3t9r1" 
      className="py-24 bg-[#f8fafc]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16" id="services-header-wrapper-c4v6b8">
          <h2 
            className="text-[#ea580c] font-semibold tracking-wider uppercase text-sm mb-3"
            id="services-subtitle-m2n4b6"
          >
            Naše služby
          </h2>
          <h3 
            className="text-4xl md:text-5xl font-bold text-slate-900 mb-6"
            id="services-title-q9w8e7"
          >
            Víc než jen obchod
          </h3>
          <p className="text-lg text-slate-600" id="services-desc-z1x3c5">
            Zakládáme si na komplexním přístupu. Od poradenství při nákupu, přes možnost zapůjčení náhradního stroje, až po spolehlivý servis a dopravu.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8" id="services-grid-p5l8k2">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group"
              id={`service-card-${index}-w4e6r8`}
            >
              <div 
                className="w-14 h-14 bg-slate-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#ea580c] transition-colors duration-300"
                id={`service-card-icon-wrap-${index}`}
              >
                <service.icon className="w-7 h-7 text-slate-700 group-hover:text-white transition-colors duration-300" />
              </div>
              <h4 
                className="text-xl font-bold text-slate-900 mb-4"
                id={`service-card-title-${index}`}
              >
                {service.title}
              </h4>
              <p 
                className="text-slate-600 leading-relaxed"
                id={`service-card-desc-${index}`}
              >
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
  