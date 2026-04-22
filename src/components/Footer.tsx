import { ArrowUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer id="main-footer-z9x8c7" className="bg-[#0f172a] text-slate-300 py-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

          {/* Brand Col */}
          <div className="col-span-1 md:col-span-2" id="footer-brand-col-m4n5b6">
            <Link
              to="/"
              className="inline-flex mb-6 cursor-pointer"
              id="footer-logo-container-c8m2n4"
            >
              <img src={logo} alt="Degas s.r.o." className="h-10 w-auto" />
            </Link>
            <p className="text-slate-400 max-w-sm mb-4 leading-relaxed" id="footer-desc-q1w2e3">
              Prodej, půjčovna a servis kvalitního ručního a elektrického nářadí pro řemeslníky i kutily v Kroměříži a okolí.
            </p>
            <div className="text-sm text-slate-500 space-y-1" id="footer-company-info-v2n8b4">
              <p>IČ: 46967567 &nbsp;|&nbsp; DIČ: CZ46967567</p>
              <p>Krajský soud Brno, vložka C 6918</p>
            </div>
          </div>

          {/* Quick Links */}
          <div id="footer-links-col-p8l4k2">
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Navigace</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/" className="hover:text-[#ea580c] transition-colors">Úvod</Link></li>
              <li><Link to="/sortiment" className="hover:text-[#ea580c] transition-colors">Sortiment</Link></li>
              <li><Link to="/servis" className="hover:text-[#ea580c] transition-colors">Servis</Link></li>
              <li><Link to="/pujcovna" className="hover:text-[#ea580c] transition-colors">Půjčovna nářadí</Link></li>
              <li><Link to="/certifikaty" className="hover:text-[#ea580c] transition-colors">Certifikáty</Link></li>
              <li><Link to="/srotovne" className="hover:text-[#ea580c] transition-colors">Šrotovné</Link></li>
              <li><Link to="/blog" className="hover:text-[#ea580c] transition-colors">Blog</Link></li>
              <li><Link to="/kontakt" className="hover:text-[#ea580c] transition-colors">Kontakt</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div id="footer-contact-col-z1x3c5">
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Kontakt</h4>
            <ul className="space-y-3 text-slate-400 text-sm">
              <li>Hulínská 1802/1A<br />767 01 Kroměříž</li>
              <li>
                <a href="tel:+420573502211" className="hover:text-[#ea580c] transition-colors">+420 573 502 211</a>
              </li>
              <li>
                <a href="mailto:prodejna@degas-km.cz" className="hover:text-[#ea580c] transition-colors">prodejna@degas-km.cz</a>
              </li>
              <li className="pt-1">
                <span className="text-slate-500 text-xs uppercase tracking-wide">Otevírací doba</span><br />
                Po – Pá: 7:00 – 15:30<br />
                So – Ne: Zavřeno
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div
          className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4"
          id="footer-bottom-bar-v5n7b9"
        >
          <p className="text-sm text-slate-500" id="footer-copyright">
            &copy; {new Date().getFullYear()} Degas s.r.o. Všechna práva vyhrazena.
          </p>


          <button
            onClick={scrollToTop}
            className="bg-slate-800 hover:bg-slate-700 p-2 rounded-md transition-colors"
            aria-label="Zpět nahoru"
            id="footer-back-to-top-m2n4b6"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
