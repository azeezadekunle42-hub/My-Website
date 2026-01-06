import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const projects = [{
  id: 1,
  image: 'https://framerusercontent.com/images/oTsVXvmDN1kciGuDCMd1tX8nw.jpg',
  title: 'Axiom',
  category: 'Ecommerce Site'
}, {
  id: 2,
  image: 'https://framerusercontent.com/images/uXaGkwFh6iWdgkKkKyumuHjtaqs.jpg',
  title: 'Quantum',
  category: '3D / Motion Graphics'
}, {
  id: 3,
  image: 'https://framerusercontent.com/images/ML47oNgBeID0LRhJSC1Hm2rc.jpg',
  title: 'Orbital',
  category: 'Web App'
}, {
  id: 4,
  image: 'https://framerusercontent.com/images/Uw6398ll6kGi7RkIvGfPB98ktq0.jpg',
  title: 'Infinity',
  category: 'Branding'
}];

const getAvailableDate = () => {
  const now = new Date();
  const month = now.toLocaleDateString('en-US', { month: 'short' });
  const day = now.getDate();
  return `${month} '${day}`;
};

// Card initial positions (scattered pile in hero)
const initialPositions = [
  { x: 0, y: 0, rotate: -8, scale: 1 },
  { x: 60, y: 20, rotate: 6, scale: 0.95 },
  { x: -30, y: 40, rotate: -4, scale: 0.9 },
  { x: 40, y: 60, rotate: 3, scale: 0.85 }
];

const HeroSection = () => {
  const [availableDate, setAvailableDate] = useState(getAvailableDate());
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll progress for the entire animation container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Hero content fades out early
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  useEffect(() => {
    const updateDate = () => setAvailableDate(getAvailableDate());
    updateDate();
    const dateInterval = setInterval(updateDate, 24 * 60 * 60 * 1000);
    return () => clearInterval(dateInterval);
  }, []);

  // Calculate grid target positions based on viewport
  const getTargetPosition = (index: number) => {
    const row = Math.floor(index / 2);
    const col = index % 2;
    
    // These values position cards into the Projects section grid
    const cardWidth = 380;
    const gap = 32;
    const xOffset = col === 0 ? -(cardWidth / 2 + gap / 2) : (cardWidth / 2 + gap / 2);
    const yOffset = 800 + (row * (cardWidth * 0.625 + gap)); // 16:10 aspect ratio
    
    return { x: xOffset, y: yOffset };
  };

  return (
    <div ref={containerRef} className="relative" style={{ height: '250vh' }}>
      {/* Sticky hero section */}
      <div className="sticky top-0 h-screen overflow-hidden bg-background z-20">
        <section className="relative pt-28 pb-12 sm:pt-36 sm:pb-24 md:pt-44 md:pb-32 h-full">
          <div className="w-full px-8 sm:px-12 md:px-16 lg:px-20 h-full">
            <div className="flex flex-col lg:flex-row items-start justify-between gap-8 lg:gap-0 h-full">
              {/* Left Content */}
              <motion.div 
                className="lg:w-[45%] relative z-10 pt-8"
                style={{ opacity: heroOpacity }}
              >
                <div className="inline-flex items-center gap-2 bg-gray-50 rounded-full px-4 py-2 mb-8 border border-gray-200 shadow-sm">
                  <div className="relative w-2 h-2">
                    <div className="absolute inset-0 bg-success rounded-full animate-ping opacity-75" />
                    <div className="relative w-2 h-2 bg-success rounded-full shadow-[0_0_8px_2px_rgba(34,197,94,0.6)] animate-pulse" />
                  </div>
                  <span className="text-sm font-medium text-foreground">Available for {availableDate}</span>
                </div>

                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl mb-4 sm:mb-6 leading-[1.1] tracking-tight" style={{
                  fontFamily: 'system-ui, -apple-system, sans-serif'
                }}>
                  <span className="text-muted-foreground font-normal">Design that</span>
                  <br />
                  <span className="text-foreground font-semibold">delivers results.</span>
                </h1>

                <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-6 sm:mb-8 md:mb-10 max-w-full sm:max-w-[420px] leading-relaxed">
                  <span className="font-semibold text-foreground">Strategic design that drives growth, not just looks good.</span>
                  {' '}I create everything your brand needs to attract customers and turn them into sales.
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

              {/* Right - Animated Project Cards */}
              <div className="hidden lg:flex lg:w-[55%] relative items-center justify-center" style={{ minHeight: '550px' }}>
                <div className="relative w-full h-full flex items-center justify-center">
                  {projects.map((project, idx) => {
                    const initial = initialPositions[idx];
                    const target = getTargetPosition(idx);

                    // Transform from scattered pile to grid positions
                    const cardX = useTransform(
                      scrollYProgress,
                      [0, 0.1, 0.5],
                      [initial.x, initial.x, target.x]
                    );
                    const cardY = useTransform(
                      scrollYProgress,
                      [0, 0.1, 0.5],
                      [initial.y, initial.y, target.y]
                    );
                    const cardRotate = useTransform(
                      scrollYProgress,
                      [0, 0.1, 0.5],
                      [initial.rotate, initial.rotate, 0]
                    );
                    const cardScale = useTransform(
                      scrollYProgress,
                      [0, 0.1, 0.5],
                      [initial.scale, initial.scale, 1.2]
                    );
                    
                    // Cards stay visible, fade out at very end for handoff
                    const cardOpacity = useTransform(
                      scrollYProgress,
                      [0, 0.45, 0.5],
                      [1, 1, 0]
                    );

                    // Show project details after cards reach destination
                    const detailsOpacity = useTransform(
                      scrollYProgress,
                      [0.4, 0.5],
                      [0, 1]
                    );

                    return (
                      <motion.div
                        key={project.id}
                        className="group absolute will-change-transform"
                        style={{
                          x: cardX,
                          y: cardY,
                          rotate: cardRotate,
                          scale: cardScale,
                          opacity: cardOpacity,
                          width: 'clamp(280px, 28vw, 380px)',
                          zIndex: 10 + (4 - idx), // Higher z-index, front cards stay in front
                          transformOrigin: 'center center'
                        }}
                      >
                        <div className="relative aspect-[16/10] bg-foreground rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-white/10">
                          <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                            loading="eager"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
                          
                          {/* Category badge */}
                          <motion.div 
                            className="absolute top-4 left-4"
                            style={{ opacity: detailsOpacity }}
                          >
                            <span className="bg-foreground/90 backdrop-blur-sm text-background text-xs px-3 py-1.5 rounded-full font-medium">
                              {project.category}
                            </span>
                          </motion.div>

                          {/* Title at bottom */}
                          <motion.div 
                            className="absolute bottom-4 left-4 right-4"
                            style={{ opacity: detailsOpacity }}
                          >
                            <h3 className="text-white text-xl font-bold">{project.title}</h3>
                          </motion.div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default HeroSection;