import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import Assortment from '../components/Assortment';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Assortment />
      <Testimonials />
      <Contact />
    </>
  );
}
