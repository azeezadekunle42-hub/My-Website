import Navigation from '@/components/Navigation';
import AnimatedBackground from '@/components/AnimatedBackground';
import HeroSection from '@/components/HeroSection';
import LogoSlider from '@/components/LogoSlider';
import ProjectsSection from '@/components/ProjectsSection';
import TestimonialSection from '@/components/TestimonialSection';
import ServicesSection from '@/components/ServicesSection';
import AboutSection from '@/components/AboutSection';
import FAQSection from '@/components/FAQSection';
import FooterCTASection from "@/components/FooterCTASection";
import FloatingActions from "@/components/FloatingActions";

const Index = () => {
  return (
    <div className="relative bg-background overflow-x-hidden">
      <AnimatedBackground />
      <Navigation />

      {/* Grid Layout Container */}
      <div className="w-[92%] sm:w-[90%] md:w-[85%] lg:w-[80%] lg:min-w-[1000px] xl:min-w-[1200px] mx-auto border-l border-r border-[#E5E7EB]">
        <HeroSection />
        <div className="w-full h-px bg-[#E5E7EB]" />

        <LogoSlider />
        <div className="w-full h-px bg-[#E5E7EB]" />

        <ProjectsSection />
        <div className="w-full h-px bg-[#E5E7EB]" />

        <TestimonialSection />
        <div className="w-full h-px bg-[#E5E7EB]" />

        <ServicesSection />
        <div className="w-full h-px bg-[#E5E7EB]" />

        <AboutSection />
        <div className="w-full h-px bg-[#E5E7EB]" />

        <FAQSection />
      </div>

      <FooterCTASection />
      <FloatingActions />
    </div>
  );
};

export default Index;