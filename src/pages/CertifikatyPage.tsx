import { motion } from 'framer-motion';
import { Award, ShieldCheck } from 'lucide-react';

const certificates = [
  {
    title: "ISO 9001:2016",
    desc: "Certifikát systému managementu kvality. Potvrzuje, že naše procesy splňují mezinárodní normy pro řízení kvality a spokojenost zákazníků.",
  },
  {
    title: "ESAB – Autorizační certifikát",
    desc: "Autorizovaný prodejce a servisní partner značky ESAB – světového lídra ve svařovacích technologiích a řešeních.",
  },
  {
    title: "EWM",
    desc: "Certifikovaný partner EWM – přední německé značky svařovacích strojů s důrazem na inovace a kvalitu.",
  },
  {
    title: "LORCH",
    desc: "Autorizovaný partner LORCH – německého výrobce prémiových svařovacích systémů pro profesionální použití.",
  },
  {
    title: "STIHL – Autorizovaný prodejce a servis",
    desc: "Jsme oficiální prodejci a autorizované servisní středisko značky STIHL. Provádíme záruční i pozáruční opravy veškeré zahradní a lesní techniky STIHL.",
  },
];

export default function CertifikatyPage() {
  return (
    <div id="certifikaty-page-wrapper-m4n8k2" className="min-h-screen bg-[#f8fafc]">
      {/* Hero */}
      <div className="bg-[#1e293b] pt-36 pb-20 px-4" id="certifikaty-hero-a1b2c3">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-[#ea580c] font-semibold uppercase tracking-wider text-sm mb-3">Certifikáty</p>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Naše certifikace a partnerství
            </h1>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              Ve společnosti DEGAS s.r.o. dbáme na dodržování pravidel kontroly kvality, abychom zajistili
              maximální spokojenost zákazníků. Správnost nastavených postupů potvrzují následující certifikáty.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Certificates */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20" id="certifikaty-grid-d4e6f8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {certificates.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white rounded-2xl border border-slate-100 shadow-sm p-7 flex items-start gap-5"
              id={`cert-card-${i}-g2h4j6`}
            >
              <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center shrink-0">
                <Award className="w-6 h-6 text-[#ea580c]" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900 mb-2">{cert.title}</h2>
                <p className="text-slate-600 text-sm leading-relaxed">{cert.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Zdravá firma */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-10 bg-[#1e293b] rounded-2xl p-8 flex items-center gap-6"
          id="certifikaty-zdrava-firma-k9l3m7"
        >
          <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
            <ShieldCheck className="w-7 h-7 text-[#ea580c]" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white mb-2">Zdravá firma – hodnocení „Velmi dobrý"</h3>
            <p className="text-slate-400 leading-relaxed">
              Naše společnost získala hodnocení <strong className="text-white">„Velmi dobrý"</strong> v rámci otevřeného ratingu Zdravá firma,
              což ukazuje na její výbornou stabilitu a důvěryhodnost.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
