import { HashRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.tsx'
import ScrollToTop from './components/ScrollToTop.tsx'
import Footer from './components/Footer.tsx'
import HomePage from './pages/Homepage.tsx'
import ServisPage from './pages/ServisPage.tsx'
import PujcovnaPage from './pages/PujcovnaPage.tsx'
import CertifikatyPage from './pages/CertifikatyPage.tsx'
import SrotovnePage from './pages/SrotovnePage.tsx'
import BlogPage from './pages/BlogPage.tsx'
import KontaktPage from './pages/KontaktPage.tsx'
import SortimentPage from './pages/SortimentPage.tsx'

export default function App() {
  return (
    <HashRouter>
      <div className="flex flex-col min-h-screen overflow-x-hidden">
        <ScrollToTop />
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/servis" element={<ServisPage />} />
            <Route path="/pujcovna" element={<PujcovnaPage />} />
            <Route path="/certifikaty" element={<CertifikatyPage />} />
            <Route path="/srotovne" element={<SrotovnePage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/kontakt" element={<KontaktPage />} />
            <Route path="/sortiment" element={<SortimentPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
}
