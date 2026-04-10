import { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';
import AnimatedBackground from '@/components/AnimatedBackground';
import HeroSection from '@/components/HeroSection';
import LogoSlider from '@/components/LogoSlider';
import WorkExperienceSection from '@/components/WorkExperienceSection';
import ExpertiseSection from '@/components/ExpertiseSection';
import TestimonialSection from '@/components/TestimonialSection';
import ServicesSection from '@/components/ServicesSection';
import ServicesGridSection from '@/components/ServicesGridSection';
import AboutSection from '@/components/AboutSection';
import PricingSection from '@/components/PricingSection';
import FAQSection from '@/components/FAQSection';
import ContactSection from "@/components/ContactSection";
import FooterCTASection from "@/components/FooterCTASection";
import FloatingActions from "@/components/FloatingActions";
import BottomBlur from "@/components/BottomBlur";

const Index = () => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return <div className="bg-background min-h-screen" />;

  return (
    <div className="relative bg-background overflow-x-hidden">
      <AnimatedBackground />
      <Navigation />

      {/* Main Container with vertical lines */}
      <div className="w-[96%] sm:w-[94%] md:w-[92%] lg:w-[88%] max-w-[1600px] mx-auto border-l border-r border-[#E5E7EB] bg-background relative shadow-[0_0_50px_rgba(0,0,0,0.02)]">
        <HeroSection />
        <LogoSlider />
        <WorkExperienceSection />
        <ExpertiseSection />
        <div className="w-full h-px bg-[#E5E7EB]" />
        <TestimonialSection />
        <div className="w-full h-px bg-[#E5E7EB]" />
        <ServicesGridSection />
        <div className="w-full h-px bg-[#E5E7EB]" />
        <ServicesSection />
        <div className="w-full h-px bg-[#E5E7EB]" />
        <AboutSection />
        <div className="w-full h-px bg-[#E5E7EB]" />
        <PricingSection />
        <div className="w-full h-px bg-[#E5E7EB]" />
        <FAQSection />
        <div className="w-full h-px bg-[#E5E7EB]" />
        <ContactSection />
      </div>

      <FooterCTASection />
      <FloatingActions />
      <BottomBlur />
    </div>
  );
};

export default Index;