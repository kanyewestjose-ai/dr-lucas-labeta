import { useState } from 'react';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { PrivacyModal } from './components/PrivacyModal';
import { Hero } from './sections/Hero';
import { PatientIdentification } from './sections/PatientIdentification';
import { Treatments } from './sections/Treatments';
import { About } from './sections/About';
import { Differentials } from './sections/Differentials';
import { Procedures } from './sections/Procedures';
import { Testimonials } from './sections/Testimonials';
import { Clinic } from './sections/Clinic';
import { Contact } from './sections/Contact';
import { Faq } from './sections/Faq';
import { NAV_LINKS, SHOW_DEMO_TESTIMONIALS } from './config/site';
import { TESTIMONIALS } from './data/content';

export default function App() {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  // Só exibe depoimentos reais — ou exemplos, se habilitados para a prévia
  const testimonials = TESTIMONIALS.filter((t) => !t.isDemo || SHOW_DEMO_TESTIMONIALS);
  const links = NAV_LINKS.filter((l) => l.href !== '#depoimentos' || testimonials.length > 0);
  const openPrivacy = () => setPrivacyOpen(true);

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-petrol focus:px-5 focus:py-3 focus:text-white"
      >
        Pular para o conteúdo
      </a>
      <Header links={links} />
      <main id="conteudo">
        <Hero />
        <PatientIdentification />
        <Treatments />
        <About />
        <Differentials />
        <Procedures />
        {testimonials.length > 0 && <Testimonials items={testimonials} />}
        <Clinic />
        <Contact onOpenPrivacy={openPrivacy} />
        <Faq />
      </main>
      <Footer links={links} onOpenPrivacy={openPrivacy} />
      <PrivacyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </>
  );
}
