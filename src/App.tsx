import { Footer } from '@/layout/Footer';
import { Navbar } from '@/layout/Navbar';
import { Faq } from '@/sections/Faq';
import { ForKids } from '@/sections/ForKids';
import { ForParents } from '@/sections/ForParents';
import { Hero } from '@/sections/Hero';
import { HowItWorks } from '@/sections/HowItWorks';
import { Library } from '@/sections/Library';
import { Pricing } from '@/sections/Pricing';
import { Problem } from '@/sections/Problem';
import { Research } from '@/sections/Research';
import { ToriSection } from '@/sections/ToriSection';
import { Waitlist } from '@/sections/Waitlist';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <Navbar />
      <main id="contenido">
        <Hero />
        <Problem />
        <HowItWorks />
        <ForKids />
        <ToriSection />
        <ForParents />
        <Library />
        <Research />
        <Pricing />
        <Faq />
        <Waitlist />
      </main>
      <Footer />
    </>
  );
}
