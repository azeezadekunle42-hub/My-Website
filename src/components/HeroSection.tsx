import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const getAvailableDate = () => {
  const now = new Date();
  const month = now.toLocaleDateString('en-US', { month: 'short' });
  const day = now.getDate();
  return `${month} '${day}`;
};

const HeroSection = () => {
  const [availableDate, setAvailableDate] = useState(getAvailableDate());
  const sectionRef = useRef<HTMLElement>(null);

  // Use Framer Motion's useScroll for smooth scroll-linked animations
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"]
  });

  // Smooth spring for scroll progress
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Hero content fade out
  const heroOpacity = useTransform(smoothProgress, [0, 0.4], [1, 0]);
  const heroBlur = useTransform(smoothProgress, [0, 0.4], [0, 8]);

  useEffect(() => {
    const updateDate = () => setAvailableDate(getAvailableDate());
    updateDate();
    const dateInterval = setInterval(updateDate, 24 * 60 * 60 * 1000);

    return () => {
      clearInterval(dateInterval);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="hero relative bg-background z-[1] pt-28 pb-12 sm:pt-36 sm:pb-24 md:pt-44 md:pb-32"
      style={{ clipPath: 'inset(0 -200px 0 -200px)' }}
    >
      <div className="w-full px-8 sm:px-12 md:px-16 lg:px-20">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-10 lg:gap-16">
          {/* Left Content */}
          <motion.div
            className="lg:w-[50%] xl:w-[48%] relative z-10 pt-8"
            style={{
              opacity: heroOpacity,
              filter: useTransform(heroBlur, (v) => `blur(${v}px)`)
            }}
          >
            <div className="inline-flex items-center gap-2 bg-gray-50 rounded-full px-4 py-2 mb-8 border border-gray-200 shadow-sm">
              <div className="relative w-2 h-2">
                <div className="absolute inset-0 bg-success rounded-full animate-ping opacity-75" />
                <div className="relative w-2 h-2 bg-success rounded-full shadow-[0_0_8px_2px_rgba(34,197,94,0.6)] animate-pulse" />
              </div>
              <span className="text-sm font-medium text-foreground">Available for {availableDate}</span>
            </div>

            <h1
              className="text-[40px] sm:text-[52px] md:text-[64px] lg:text-[72px] leading-[1.02] mb-4 sm:mb-6 tracking-tight"
              style={{
                fontFamily: 'system-ui, -apple-system, sans-serif'
              }}
            >
              <span className="text-[#a3a3a3] font-medium">Design that</span>
              <br />
              <span className="text-[#111111] font-semibold inline-block whitespace-nowrap">
                delivers results.
              </span>
            </h1>

            <p className="text-[15px] sm:text-[16px] leading-[26px] font-medium text-[#4b5563] mb-6 sm:mb-8 md:mb-10 max-w-full sm:max-w-[460px]">
              Strategic design that drives growth, not just looks good. I create everything your brand needs to attract customers and turn them into sales.
            </p>

            <a href="https://cal.com/smartdigitalidea/call" target="_blank" rel="noopener noreferrer" className="group relative inline-flex items-center bg-gray-900 hover:bg-black text-white rounded-full transition-all duration-300 shadow-xl hover:shadow-2xl overflow-hidden pr-6 py-2 pl-2">
              <img src="https://i.ibb.co/QvPkD3Td/Untitled-design-21.png" alt="Smart Digital Idea" className="w-10 h-10 rounded-full object-cover flex-shrink-0" />
              <div className="flex items-center gap-2 max-w-0 opacity-0 group-hover:max-w-[100px] group-hover:opacity-100 transition-all duration-300 ease-out overflow-hidden ml-3">
                <span className="text-white text-base font-medium">+</span>
                <span className="bg-white text-gray-900 text-[10px] font-bold w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0">YOU</span>
              </div>
              <span className="font-bold text-sm whitespace-nowrap ml-3 tracking-tight">Book a call with me</span>
            </a>
          </motion.div>

          {/* Right Column - clip container for the hero card stack */}
          <div className="hidden projectPlaceholder lg:flex lg:w-[50%] xl:w-[52%] relative items-center justify-center min-h-[420px] overflow-hidden" style={{ clipPath: 'inset(-200px -200px 0px -200px)' }} />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
