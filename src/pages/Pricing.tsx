import { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';
import AnimatedBackground from '@/components/AnimatedBackground';
import PricingSection from '@/components/PricingSection';
import FAQSection from '@/components/FAQSection';
import FooterCTASection from '@/components/FooterCTASection';
import FloatingActions from "@/components/FloatingActions";
import BottomBlur from "@/components/BottomBlur";

const Pricing = () => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    window.scrollTo(0, 0);
  }, []);

  if (!isMounted) return <div className="bg-background min-h-screen" />;

  return (
    <div className="relative bg-background overflow-x-hidden">
      <AnimatedBackground />
      <Navigation />

      {/* Main Container with vertical lines */}
      <div className="w-[96%] sm:w-[94%] md:w-[92%] lg:w-[88%] max-w-[1600px] mx-auto border-l border-r border-[#E5E7EB] bg-background relative shadow-[0_0_50px_rgba(0,0,0,0.02)]">
        <div className="pt-20" />
        <PricingSection />
        <div className="w-full h-px bg-[#E5E7EB]" />
        <FAQSection />
        <div className="pb-20" />
      </div>

      <FooterCTASection />
      <FloatingActions />
      <BottomBlur />
    </div>
  );
};

export default Pricing;
