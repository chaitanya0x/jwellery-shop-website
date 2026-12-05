import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { BrandLoader } from './components/BrandLoader';
import { CollectionSection } from './components/CollectionSection';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { StoreVisitSection } from './components/StoreVisitSection';
import { WhyChooseSection } from './components/WhyChooseSection';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF7F2] text-[#1F1E1C]">
        <BrandLoader />
        <Navbar />
        <main>
          <HeroSection />
          <CollectionSection />
          <AboutSection />
          <WhyChooseSection />
          <StoreVisitSection />
        </main>
        <Footer />
        <FloatingActions />
      </div>
    </MotionConfig>
  );
}
