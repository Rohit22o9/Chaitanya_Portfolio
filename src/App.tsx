import { useState } from 'react';
import { AmbientBackground } from './components/AmbientBackground';
import { CursorTracer } from './components/CursorTracer';
import { FaqSection } from './components/FaqSection';
import { FinalCtaAndFooter } from './components/FinalCtaAndFooter';
import { HeroSection } from './components/HeroSection';
import { IntroLoader } from './components/IntroLoader';
import { Navbar } from './components/Navbar';
import { PerceptionSection } from './components/PerceptionSection';
import { PlansSection } from './components/PlansSection';
import { ProcessSection } from './components/ProcessSection';
import { ProductShootsSection } from './components/ProductShootsSection';
import { ProjectModal } from './components/ProjectModal';
import { ReelsShowcase } from './components/ReelsShowcase';
import { ServicesSection } from './components/ServicesSection';
import { SmoothScroll } from './components/SmoothScroll';
import { TestimonialsSection } from './components/TestimonialsSection';

export function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalPreset, setModalPreset] = useState<string | undefined>(undefined);

  const openModal = (preset?: string) => {
    setModalPreset(preset);
    setModalOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-[#040404] text-[#fefefe] selection:bg-[#D4AF37]/30">
      <SmoothScroll />
      <IntroLoader />
      <CursorTracer />
      <AmbientBackground />
      <Navbar onOpenModal={openModal} />

      <main>
        <HeroSection onOpenModal={openModal} />
        <ReelsShowcase />
        <ProductShootsSection />
        <ServicesSection onSelectService={openModal} />
        <PerceptionSection />
        <ProcessSection />
        <PlansSection onSelectPlan={openModal} />
        <TestimonialsSection />
        <FaqSection />
        <FinalCtaAndFooter onOpenModal={openModal} />
      </main>

      <ProjectModal
        isOpen={modalOpen}
        initialPreset={modalPreset}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}

export default App;
