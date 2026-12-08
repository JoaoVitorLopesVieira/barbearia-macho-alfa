import { MotionConfig } from 'motion/react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Differentials } from './components/Differentials';
import { Services } from './components/Services';
import { About } from './components/About';
import { Gallery } from './components/Gallery';
import { Reviews } from './components/Reviews';
import { LocationAndHours } from './components/LocationAndHours';
import { FinalCtaAndFooter } from './components/FinalCtaAndFooter';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF9F6] text-[#111111] overflow-x-clip">
        <Header />
        <main>
          <Hero />
          <Differentials />
          <Services />
          <About />
          <Gallery />
          <Reviews />
          <LocationAndHours />
        </main>
        <FinalCtaAndFooter />
      </div>
    </MotionConfig>
  );
}
