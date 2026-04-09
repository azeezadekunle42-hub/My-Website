import { useState, useEffect, useRef } from 'react';
import { m, useScroll, useTransform, useSpring } from 'framer-motion';
import AnimatedText from './AnimatedText';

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
      className="hero relative bg-background z-[1] pt-12 pb-12 sm:pt-24 sm:pb-24 md:pt-32 md:pb-32"
      style={{ clipPath: 'inset(0 -200px 0 -200px)' }}
    >
      <div className="w-full px-4 sm:px-12 md:px-16 lg:px-20">
        <div className="flex flex-col items-center justify-center gap-10 text-center">
          {/* Center Content */}
          <m.div
            className="w-full max-w-4xl lg:max-w-6xl relative z-10 pt-0 flex flex-col items-center"
            style={{
              willChange: "transform",
              transform: "translateZ(0)"
            }}
          >
            <div className="inline-flex items-center gap-2 bg-gray-50 rounded-full px-4 py-2 mb-8 border border-gray-200 shadow-sm">
              <div className="relative w-2 h-2">
                <div className="absolute inset-0 bg-success rounded-full animate-ping opacity-75" />
                <div className="relative w-2 h-2 bg-success rounded-full shadow-[0_0_8px_2px_rgba(34,197,94,0.6)] animate-pulse" />
              </div>
              <span className="text-sm font-medium text-foreground">Available for {availableDate}</span>
            </div>

            <AnimatedText
              as="h1"
              segments={[
                { text: "Book More " },
                { text: "High-Value ", className: "bg-gradient-to-r from-[#FF6B36] to-[#16181D] bg-clip-text text-transparent" },
                { text: "Clients With A Website That Does The Selling For You" }
              ]}
              className="text-[clamp(1rem,6.2vw,1.75rem)] sm:text-[52px] md:text-[64px] lg:text-[72px] leading-[1.3] mb-4 sm:mb-6 tracking-[-0.04em] text-[#111111] font-bold lg:max-w-[1000px] justify-center"
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif"
              }}
              mode="word"
            />

            <AnimatedText
              as="p"
              text="We help service-based businesses attract clients with strategic branded websites + systems."
              className="text-[clamp(0.875rem,4vw,1.1rem)] sm:text-[16px] leading-[26px] font-medium text-[#4b5563] mb-6 sm:mb-8 md:mb-10 max-w-2xl lg:max-w-none text-center"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              mode="line"
              delay={0.6}
            />

            <a 
              href="https://cal.com/smartdigitalidea/call" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="group relative inline-flex items-center bg-black text-white rounded-[24px] transition-all duration-300 overflow-hidden pr-6 py-2 pl-2 mb-12"
              style={{
                boxShadow: `
                  inset 0px 2px 4px 0px rgba(255, 255, 255, 0.4), 
                  0px 0.74097px 0.74097px -0.75px rgba(0, 0, 0, 0.33), 
                  0px 2.01787px 2.01787px -1.5px rgba(0, 0, 0, 0.31), 
                  0px 4.43051px 4.43051px -2.25px rgba(0, 0, 0, 0.29), 
                  0px 9.83471px 9.83471px -3px rgba(0, 0, 0, 0.24), 
                  0px 25px 25px -3.75px rgba(0, 0, 0, 0.11), 
                  0px 0px 0px 1px rgb(130, 130, 130)
                `,
                border: '1px solid rgb(0, 0, 0)'
              }}
            >
              <div className="w-10 h-10 rounded-full overflow-hidden border border-white/10 flex-shrink-0 shadow-sm relative">
                <img 
                  src="https://i.ibb.co/QvPkD3Td/Untitled-design-21.png" 
                  alt="Smart Digital Idea" 
                  className="absolute inset-0 w-full h-full object-cover" 
                  decoding="async"
                />
              </div>
              <div className="flex items-center gap-2 max-w-0 opacity-0 group-hover:max-w-[120px] group-hover:opacity-100 transition-all duration-300 ease-out overflow-hidden ml-3">
                <span className="text-white text-xl font-medium">+</span>
                <span className="bg-white text-black text-[12px] font-extrabold w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 tracking-tighter">YOU</span>
              </div>
              <span className="font-bold text-sm whitespace-nowrap ml-3 tracking-tight">Get Clients On Autopilot</span>
            </a>

            {/* Video Testimonial Section */}
            <m.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="w-full max-w-[640px] aspect-video rounded-[32px] overflow-hidden border border-[#DEDEDE] shadow-2xl relative group bg-black"
            >
              <iframe
                src="https://www.youtube.com/embed/KdDSsIXVQYY?si=qT3lTj-M_v7vYpXT"
                title="Testimonial Video"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
              <div className="absolute inset-0 pointer-events-none border-[1px] border-white/10 rounded-[32px] shadow-inner" />
            </m.div>
          </m.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

