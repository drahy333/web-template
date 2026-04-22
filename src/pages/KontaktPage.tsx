import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Building2 } from 'lucide-react';
import SiteJourneyForm from '../components/SiteJourneyForm';

const departments = [
  {
    label: "Vedení společnosti",
    people: [
      { name: "Simona Hrubá", phone: "+420 777 797 307", email: "simona.hruba@degas-km.cz" },
      { name: "Vlastibor Hrubý", phone: null, email: null },
      { name: "Jana Hrubá", phone: "+420 777 797 302", email: "p.jana.hruba@degas-km.cz" },
    ],
  },
  {
    label: "Prodejna",
    people: [
      { name: "René Holan", phone: "+420 777 797 303", email: "objednavky@degas-km.cz" },
      { name: "Karel Vlach", phone: "+420 777 797 304", email: "prodejna@degas-km.cz" },
    ],
    note: "Přímá linka prodejny: 573 502 216",
  },
  {
    label: "Servis – opravy svařovacích zdrojů a hořáků",
    people: [
      { name: "Petr Černoch", phone: "+420 777 797 311", email: "servis@degas-km.cz" },
    ],
  },
  {
    label: "Účtárna",
    people: [
      { name: "Bc. Kateřina Bajczerová", phone: "+420 777 797 308", email: "administrativa@degas-km.cz", phone2: "573 502 211" },
    ],
  },
];

export default function KontaktPage() {
  return (
    <div id="kontakt-page-wrapper-n4m8k2" className="min-h-screen bg-[#f8fafc]">
      {/* Hero */}
      <div className="bg-[#1e293b] pt-36 pb-20 px-4" id="kontakt-hero-a1b2c3">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-[#ea580c] font-semibold uppercase tracking-wider text-sm mb-3">Kontakt</p>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Kontaktujte nás</h1>
            <p className="text-slate-300 text-lg max-w-xl mx-auto">
              Jsme tu pro vás. Rádi vám poradíme s výběrem nářadí, zamluvíme stroj z půjčovny nebo sjednáme servis.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16" id="kontakt-content-d4e6f8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* Left column: company info + departments */}
          <div className="space-y-8" id="kontakt-left-col-g2h4j6">

            {/* Company info */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-2xl border border-slate-100 shadow-sm p-7"
              id="kontakt-company-info-p7l3k9"
            >
              <div className="flex items-center gap-3 mb-5">
                <Building2 className="w-5 h-5 text-[#ea580c]" />
                <h2 className="text-lg font-bold text-slate-900">DEGAS s.r.o.</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#ea580c] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-slate-800 mb-0.5">Provozovna / Sídlo</p>
                      <p className="text-slate-600">Hulínská 1802/1A<br />767 01 Kroměříž</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-[#ea580c] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-slate-800 mb-0.5">Telefon</p>
                      <a href="tel:+420573502211" className="text-slate-600 hover:text-[#ea580c] transition-colors">+420 573 502 211</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-[#ea580c] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-slate-800 mb-0.5">E-mail</p>
                      <a href="mailto:objednavky@degas-km.cz" className="text-slate-600 hover:text-[#ea580c] transition-colors">objednavky@degas-km.cz</a>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#ea580c] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-slate-800 mb-0.5">Otevírací doba</p>
                      <p className="text-slate-600">
                        Po – Pá: 7:00 – 15:30<br />
                        So – Ne: Zavřeno
                      </p>
                    </div>
                  </div>
                  <div className="text-slate-500 text-xs leading-relaxed pl-7">
                    <p>IČ: 46967567</p>
                    <p>DIČ: CZ46967567</p>
                    <p className="mt-1">Zapsána u Krajského soudu v Brně, vložka C 6918</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Departments */}
            {departments.map((dept, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="bg-white rounded-2xl border border-slate-100 shadow-sm p-7"
                id={`kontakt-dept-${i}-m5n7b3`}
              >
                <h3 className="font-bold text-slate-800 text-sm uppercase tracking-wide mb-4 text-[#ea580c]">
                  {dept.label}
                </h3>
                {'note' in dept && dept.note && (
                  <p className="text-xs text-slate-500 mb-3">{dept.note}</p>
                )}
                <div className="space-y-4">
                  {dept.people.map((person, j) => (
                    <div key={j} className="flex flex-col gap-0.5" id={`kontakt-person-${i}-${j}`}>
                      <p className="font-semibold text-slate-900">{person.name}</p>
                      {person.phone && (
                        <a href={`tel:${person.phone.replace(/\s/g, '')}`} className="text-sm text-slate-600 hover:text-[#ea580c] transition-colors">
                          {person.phone}
                        </a>
                      )}
                      {'phone2' in person && person.phone2 && (
                        <a href={`tel:${person.phone2.replace(/\s/g, '')}`} className="text-sm text-slate-600 hover:text-[#ea580c] transition-colors">
                          {person.phone2}
                        </a>
                      )}
                      {person.email && (
                        <a href={`mailto:${person.email}`} className="text-sm text-slate-600 hover:text-[#ea580c] transition-colors">
                          {person.email}
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right column: contact form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-2xl border border-slate-100 shadow-xl p-8 md:p-10 self-start sticky top-28"
            id="kontakt-form-container-v3b7n1"
          >
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Napište nám zprávu</h3>
            <SiteJourneyForm
              formType="contact"
              className="space-y-5"
              successMessage="Děkujeme za vaši zprávu. Ozveme se vám co nejdříve."
            >
              <div>
                <label htmlFor="kname" className="block text-sm font-medium text-slate-700 mb-1">Jméno a příjmení</label>
                <input
                  type="text"
                  name="name"
                  id="kname"
                  required
                  className="w-full px-4 py-3 rounded-md border border-slate-300 focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c] bg-white transition-colors"
                  placeholder="Jan Novák"
                />
              </div>
              <div>
                <label htmlFor="kemail" className="block text-sm font-medium text-slate-700 mb-1">E-mail</label>
                <input
                  type="email"
                  name="email"
                  id="kemail"
                  required
                  className="w-full px-4 py-3 rounded-md border border-slate-300 focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c] bg-white transition-colors"
                  placeholder="jan.novak@email.cz"
                />
              </div>
              <div>
                <label htmlFor="kphone" className="block text-sm font-medium text-slate-700 mb-1">Telefon (volitelné)</label>
                <input
                  type="tel"
                  name="phone"
                  id="kphone"
                  className="w-full px-4 py-3 rounded-md border border-slate-300 focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c] bg-white transition-colors"
                  placeholder="+420 777 000 000"
                />
              </div>
              <div>
                <label htmlFor="kmessage" className="block text-sm font-medium text-slate-700 mb-1">Zpráva nebo dotaz</label>
                <textarea
                  name="message"
                  id="kmessage"
                  rows={5}
                  required
                  className="w-full px-4 py-3 rounded-md border border-slate-300 focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c] bg-white transition-colors resize-none"
                  placeholder="Dobrý den, potřeboval bych poradit ohledně..."
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#ea580c] hover:bg-[#c2410c] text-white font-bold py-4 rounded-md transition-all duration-300 shadow-md hover:shadow-lg"
              >
                Odeslat zprávu
              </button>
            </SiteJourneyForm>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
