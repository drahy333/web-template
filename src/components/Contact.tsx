import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import SiteJourneyForm from './SiteJourneyForm';

export default function Contact() {
  return (
    <section 
      id="contact-section-k4m9x1"
      className="py-24 bg-white relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <div id="contact-info-wrapper-p2l8m4">
            <h2 
              className="text-[#ea580c] font-semibold tracking-wider uppercase text-sm mb-3"
              id="contact-subtitle-v5n7b9"
            >
              Kontakt
            </h2>
            <h3 
              className="text-4xl md:text-5xl font-bold text-slate-900 mb-8"
              id="contact-title-c1x3z5"
            >
              Jsme tu pro vás
            </h3>
            <p className="text-lg text-slate-600 mb-10" id="contact-desc-q8w2e4">
              Máte dotaz ohledně sortimentu, potřebujete poradit s výběrem nebo si chcete zamluvit nářadí v půjčovně? Neváhejte nás kontaktovat.
            </p>

            <div className="space-y-6" id="contact-details-list-m3v9n1">
              <div className="flex items-start gap-4" id="contact-item-address">
                <div className="bg-slate-50 p-3 rounded-full">
                  <MapPin className="w-6 h-6 text-[#ea580c]" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Prodejna Kroměříž</h4>
                  <p className="text-slate-600">Hulínská 1802/1A<br/>767 01 Kroměříž</p>
                </div>
              </div>

              <div className="flex items-start gap-4" id="contact-item-phone">
                <div className="bg-slate-50 p-3 rounded-full">
                  <Phone className="w-6 h-6 text-[#ea580c]" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Telefon</h4>
                  <p className="text-slate-600">
                    <a href="tel:+420573502211" className="hover:text-[#ea580c] transition-colors">+420 573 502 211</a><br/>
                    <a href="tel:+420777797303" className="hover:text-[#ea580c] transition-colors">+420 777 797 303</a><br/>
                    <a href="tel:+420777797304" className="hover:text-[#ea580c] transition-colors">+420 777 797 304</a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4" id="contact-item-email">
                <div className="bg-slate-50 p-3 rounded-full">
                  <Mail className="w-6 h-6 text-[#ea580c]" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">E-mail</h4>
                  <p className="text-slate-600">
                    <a href="mailto:prodejna@degas-km.cz" className="hover:text-[#ea580c] transition-colors">prodejna@degas-km.cz</a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4" id="contact-item-hours">
                <div className="bg-slate-50 p-3 rounded-full">
                  <Clock className="w-6 h-6 text-[#ea580c]" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Otevírací doba</h4>
                  <p className="text-slate-600">
                    Po – Pá: 7:00 – 15:30<br/>
                    So – Ne: Zavřeno
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div 
            className="bg-[#f8fafc] p-8 md:p-10 rounded-2xl border border-slate-100 shadow-xl"
            id="contact-form-container-z8x6c4"
          >
            <h3 className="text-2xl font-bold text-slate-900 mb-6" id="contact-form-title-p3m9n1">
              Napište nám zprávu
            </h3>
            
            <SiteJourneyForm 
              formType="contact" 
              className="space-y-5"
              successMessage="Děkujeme za vaši zprávu. Ozveme se vám co nejdříve."
            >
              <div id="form-group-name">
                <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Jméno a příjmení</label>
                <input 
                  type="text" 
                  name="name" 
                  id="name" 
                  required
                  className="w-full px-4 py-3 rounded-md border border-slate-300 focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c] bg-white transition-colors"
                  placeholder="Jan Novák"
                />
              </div>
              
              <div id="form-group-email">
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">E-mail</label>
                <input 
                  type="email" 
                  name="email" 
                  id="email" 
                  required
                  className="w-full px-4 py-3 rounded-md border border-slate-300 focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c] bg-white transition-colors"
                  placeholder="jan.novak@email.cz"
                />
              </div>

              <div id="form-group-phone">
                <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1">Telefon (volitelné)</label>
                <input 
                  type="tel" 
                  name="phone" 
                  id="phone" 
                  className="w-full px-4 py-3 rounded-md border border-slate-300 focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c] bg-white transition-colors"
                  placeholder="+420 123 456 789"
                />
              </div>

              <div id="form-group-message">
                <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">Zpráva nebo dotaz</label>
                <textarea 
                  name="message" 
                  id="message" 
                  rows={4} 
                  required
                  className="w-full px-4 py-3 rounded-md border border-slate-300 focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c] bg-white transition-colors resize-none"
                  placeholder="Dobrý den, potřeboval bych poradit ohledně..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="w-full bg-[#ea580c] hover:bg-[#c2410c] text-white font-bold py-4 rounded-md transition-all duration-300 shadow-md hover:shadow-lg"
                id="contact-submit-btn-v4b6n8"
              >
                Odeslat zprávu
              </button>
            </SiteJourneyForm>
          </div>

        </div>
      </div>
    </section>
  );
}