import { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';
import AnimatedBackground from '@/components/AnimatedBackground';
import ExpertiseSection from '@/components/ExpertiseSection';
import FooterCTASection from '@/components/FooterCTASection';
import FloatingActions from "@/components/FloatingActions";

const Store = () => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    window.scrollTo(0, 0);
  }, []);

  if (!isMounted) return <div className="bg-background min-h-screen" />;

  return (
    <div className="relative bg-background overflow-x-hidden min-h-screen">
      <AnimatedBackground />
      <Navigation />

      {/* Main Container with vertical lines */}
      <main className="w-[96%] sm:w-[94%] md:w-[92%] lg:w-[88%] max-w-[1600px] mx-auto border-l border-r border-[#E5E7EB] bg-background relative shadow-[0_0_50px_rgba(0,0,0,0.02)] pt-20">
        <div className="py-12 border-b border-[#E5E7EB]">
          <div className="max-w-[1080px] mx-auto px-6 md:px-11">
            <h1 className="text-[clamp(2.5rem,8vw,5rem)] font-bold tracking-tight text-black leading-tight mb-4">
              The Store
            </h1>
            <p className="text-gray-500 text-lg md:text-xl font-medium max-w-2xl">
              Strategic assets and high-converting templates built for authority-driven experts.
            </p>
          </div>
        </div>
        
        <ExpertiseSection />

        <div className="pb-20" />
      </main>

      <FooterCTASection />
      <FloatingActions />
    </div>
  );
};

export default Store;
