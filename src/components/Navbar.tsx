import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Tag } from 'lucide-react';
import logo from '../assets/logo.png';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';

type NavLink =
  | { name: string; path: string; children?: undefined }
  | { name: string; path?: undefined; children: { name: string; path: string }[] };

const navLinks: NavLink[] = [
  { name: 'O nás', path: '/#about-section-m8k2n4' },
  {
    name: 'Služby',
    children: [
      { name: 'Servis', path: '/servis' },
      { name: 'Půjčovna nářadí', path: '/pujcovna' },
      { name: 'Šrotovné', path: '/srotovne' },
    ],
  },
  { name: 'Sortiment', path: '/sortiment' },
  { name: 'Certifikáty', path: '/certifikaty' },
  { name: 'Blog', path: '/blog' },
  { name: 'Kontakt', path: '/kontakt' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [bannerVisible, setBannerVisible] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  const handleAnchorLink = (path: string) => {
    setIsMobileMenuOpen(false);
    const [route, hash] = path.split('#');
    if (route === '' || route === '/') {
      if (location.pathname === '/') {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate('/');
        setTimeout(() => document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' }), 300);
      }
    }
  };

  const renderLink = (link: NavLink, mobile = false) => {
    if (link.path) {
      const isAnchor = link.path.includes('#');
      if (isAnchor) {
        return (
          <button
            key={link.name}
            onClick={() => handleAnchorLink(link.path as string)}
            className={mobile
              ? "text-white text-left text-lg font-medium py-2 border-b border-slate-700/50 w-full"
              : "text-white/90 hover:text-[#ea580c] font-medium transition-colors text-sm uppercase tracking-wider"}
          >
            {link.name}
          </button>
        );
      }
      return (
        <Link
          key={link.name}
          to={link.path}
          className={mobile
            ? "text-white text-left text-lg font-medium py-2 border-b border-slate-700/50 block"
            : "text-white/90 hover:text-[#ea580c] font-medium transition-colors text-sm uppercase tracking-wider"}
        >
          {link.name}
        </Link>
      );
    }

    // Dropdown
    const isOpen = openDropdown === link.name;
    if (mobile) {
      return (
        <div key={link.name}>
          <button
            onClick={() => setOpenDropdown(isOpen ? null : link.name)}
            className="text-white text-left text-lg font-medium py-2 border-b border-slate-700/50 w-full flex justify-between items-center"
          >
            {link.name}
            <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
          </button>
          {isOpen && (
            <div className="pl-4 mt-1 space-y-1">
              {link.children?.map((child) => (
                <Link
                  key={child.name}
                  to={child.path}
                  className="block text-slate-300 hover:text-[#ea580c] py-1.5 text-base transition-colors"
                >
                  {child.name}
                </Link>
              ))}
            </div>
          )}
        </div>
      );
    }

    return (
      <div
        key={link.name}
        className="relative"
        onMouseEnter={() => setOpenDropdown(link.name)}
        onMouseLeave={() => setOpenDropdown(null)}
      >
        <button className="flex items-center gap-1 text-white/90 hover:text-[#ea580c] font-medium transition-colors text-sm uppercase tracking-wider">
          {link.name}
          <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.15 }}
              className="absolute top-full left-0 mt-2 w-48 bg-[#1e293b] border border-slate-700 rounded-xl shadow-xl overflow-hidden z-50"
            >
              {link.children?.map((child) => (
                <Link
                  key={child.name}
                  to={child.path}
                  className="block px-4 py-3 text-sm text-slate-300 hover:text-white hover:bg-[#ea580c] transition-colors"
                >
                  {child.name}
                </Link>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <div id="fixed-header-wrapper-k2m9n4" className="fixed top-0 w-full z-50">
      {/* Promo Banner */}
      <AnimatePresence>
        {bannerVisible && (
          <motion.div
            initial={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            id="promo-banner-srotovne-k9x2m4"
            className="bg-[#ea580c] text-white py-3 px-4 relative overflow-hidden"
          >
            <div className="max-w-7xl mx-auto flex items-center justify-center gap-3 text-sm font-medium">
              <Tag className="w-4 h-4 shrink-0" />
              <span>
                <strong>Akce – Šrotovné:</strong> Přineste staré nářadí a získejte slevu{' '}
                <strong>5 – 15 %</strong> na nový nákup!
              </span>
              <button
                onClick={() => setBannerVisible(false)}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-white/20 rounded transition-colors"
                aria-label="Zavřít oznámení"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    <nav
      id="main-nav-w2e4r6"
      className={`w-full transition-all duration-300 ${isScrolled ? 'bg-[#1e293b]/95 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-5'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center cursor-pointer"
            id="nav-logo-container-c8m2n4"
          >
            <img src={logo} alt="Degas s.r.o." className="h-10 w-auto" />
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-7">
            {navLinks.map((link) => renderLink(link, false))}
            <Link
              to="/kontakt"
              className="bg-[#ea580c] hover:bg-[#c2410c] text-white px-6 py-2.5 rounded-md font-semibold transition-all duration-300 transform hover:-translate-y-0.5 shadow-[0_4px_14px_0_rgba(234,88,12,0.39)] text-sm"
              id="nav-cta-btn-q1w2e3"
            >
              Poptávka
            </Link>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white p-2"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#1e293b] border-t border-slate-700 overflow-hidden"
            id="nav-mobile-menu-a1b2c3"
          >
            <div className="px-4 py-6 flex flex-col space-y-2">
              {navLinks.map((link) => renderLink(link, true))}
              <Link
                to="/kontakt"
                className="bg-[#ea580c] text-white px-4 py-3 rounded-md font-semibold text-center mt-4 block"
              >
                Poptávka
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
    </div>
  );
}
