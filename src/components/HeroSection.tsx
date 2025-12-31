import { useState, useEffect } from 'react';

const projects = [{
  id: 1,
  image: 'https://framerusercontent.com/images/oTsVXvmDN1kciGuDCMd1tX8nw.jpg'
}, {
  id: 2,
  image: 'https://framerusercontent.com/images/uXaGkwFh6iWdgkKkKyumuHjtaqs.jpg'
}, {
  id: 3,
  image: 'https://framerusercontent.com/images/ML47oNgBeID0LRhJSC1Hm2rc.jpg'
}, {
  id: 4,
  image: 'https://framerusercontent.com/images/Uw6398ll6kGi7RkIvGfPB98ktq0.jpg'
}];

const getAvailableDate = () => {
  const now = new Date();
  const month = now.toLocaleDateString('en-US', { month: 'short' });
  const day = now.getDate();
  return `${month} '${day}`;
};

const HeroSection = () => {
  const [availableDate, setAvailableDate] = useState(getAvailableDate());
  const [scrollY, setScrollY] = useState(0);
  const [mousePosition, setMousePosition] = useState({
    x: 0,
    y: 0
  });

  useEffect(() => {
    // Update date daily
    const updateDate = () => {
      setAvailableDate(getAvailableDate());
    };

    // Update immediately and then check daily
    updateDate();
    const dateInterval = setInterval(updateDate, 24 * 60 * 60 * 1000); // Check every 24 hours

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY
      });
    };
    window.addEventListener('scroll', handleScroll, {
      passive: true
    });
    window.addEventListener('mousemove', handleMouseMove, {
      passive: true
    });
    return () => {
      clearInterval(dateInterval);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const heroHeight = 1400; // Snappier scroll duration for better alignment
  const scrollProgress = Math.min(Math.max(scrollY / heroHeight, 0), 1);
  const mouseParallaxX = (mousePosition.x - (typeof window !== 'undefined' ? window.innerWidth : 1000) / 2) * 0.015;
  const mouseParallaxY = (mousePosition.y - (typeof window !== 'undefined' ? window.innerHeight : 800) / 2) * 0.015;

  const heroOpacity = Math.max(1 - scrollProgress * 1.5, 0);
  const heroBlur = scrollProgress * 8;

  return (
    <section className="relative bg-background overflow-hidden z-20 pt-28 pb-12 sm:pt-36 sm:pb-24 md:pt-44 md:pb-32">
      <div className="w-full px-8 sm:px-12 md:px-16 lg:px-20">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-8 lg:gap-0">
          {/* Left Content */}
          <div className="lg:w-[45%] relative z-10 transition-all duration-300 pt-8" style={{
            opacity: heroOpacity,
            filter: `blur(${heroBlur}px)`
          }}>
            <div className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 mb-10 border border-gray-100 shadow-[0_2px_15px_rgba(0,0,0,0.04)]">
              <div className="relative w-2 h-2">
                <div className="absolute inset-0 bg-success rounded-full animate-ping opacity-75" />
                <div className="relative w-2 h-2 bg-success rounded-full shadow-[0_0_8px_1px_rgba(34,197,94,0.4)]" />
              </div>
              <span className="text-xs font-bold text-gray-900 tracking-tight">Available for Feb'25</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5.5rem] mb-6 sm:mb-8 leading-[1.05] tracking-tighter" style={{
              fontFamily: 'system-ui, -apple-system, sans-serif'
            }}>
              <span className="text-gray-400 font-medium">Design that</span>
              <br />
              <span className="text-gray-950 font-bold">delivers results.</span>
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-gray-500 mb-8 sm:mb-10 md:mb-12 max-w-full sm:max-w-[460px] leading-relaxed">
              <span className="font-bold text-gray-950">Strategic design that drives growth, not just looks good.</span>
              {' '}I create everything your brand needs to attract customers and turn them into sales.
            </p>

            <a href="https://cal.com/smartdigitalidea/call" target="_blank" rel="noopener noreferrer" className="group relative inline-flex items-center bg-gray-950 hover:bg-black text-white rounded-full transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.15)] hover:shadow-[0_15px_40px_rgba(0,0,0,0.2)] overflow-hidden pr-8 py-2.5 pl-2">
              <img src="https://i.ibb.co/QvPkD3Td/Untitled-design-21.png" alt="Avatar" className="w-10 h-10 rounded-full object-cover flex-shrink-0" />
              <div className="flex items-center gap-2 max-w-0 opacity-0 group-hover:max-w-[100px] group-hover:opacity-100 transition-all duration-300 ease-out overflow-hidden ml-3">
                <span className="text-white text-base font-medium">+</span>
                <span className="bg-white text-gray-950 text-[10px] font-bold w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0">YOU</span>
              </div>
              <span className="font-bold text-base whitespace-nowrap ml-4 tracking-tight">Book a call with me</span>
            </a>
          </div>

          {/* Right - Stacked Device Cards - Hidden on mobile, shown on large screens */}
          <div className="hidden lg:flex lg:w-[50%] relative items-center justify-center min-h-[600px] pt-12">
            <div className="relative w-full h-full flex items-center justify-center">
              {projects.map((project, idx) => {
                // Determine row/col for grid target (2x2)
                const row = Math.floor(idx / 2); // 0 or 1
                const col = idx % 2; // 0 or 1

                // Base State (Scatter Pile) - EXACTLY LIKE REFERENCE
                const baseRotations = [-15, 8, -5, 2];
                const baseTranslateX = [-60, 40, -20, 10];
                const baseTranslateY = [-30, -10, 20, 5];
                const baseScale = 1 - (idx * 0.02);

                const parallaxInfluence = Math.max(0, 1 - scrollProgress * 2);
                const mouseX = mouseParallaxX * (idx + 1) * 0.5 * parallaxInfluence;
                const mouseY = mouseParallaxY * (idx + 1) * 0.5 * parallaxInfluence;

                // Destination: Projects Section Grid
                const landingInitialY = 1250;
                const gridGapY = 480;
                const targetY = landingInitialY + (row * gridGapY);
                const targetX = col === 0 ? -560 : 40;
                const targetScale = 1.45;

                let scrollTransformX = 0;
                let scrollTransformY = 0;
                let scrollRotate = 0;
                let finalScale = 1;

                if (scrollProgress > 0) {
                  const animationProgress = Math.min(scrollProgress / 0.85, 1);
                  const ease = animationProgress * (2 - animationProgress);

                  scrollTransformX = ease * targetX;
                  scrollTransformY = ease * targetY;
                  scrollRotate = ease * -baseRotations[idx];
                  finalScale = baseScale + (ease * (targetScale - baseScale));
                }

                const transform = `translate(${baseTranslateX[idx] + mouseX + scrollTransformX}px, ${baseTranslateY[idx] + mouseY + scrollTransformY}px) rotate(${baseRotations[idx] + scrollRotate}deg) scale(${finalScale})`;
                const cardOpacity = 1 - Math.min(Math.max((scrollProgress - 0.96) / 0.03, 0), 1);

                return (
                  <div
                    key={project.id}
                    className="group absolute transition-transform duration-100 ease-out will-change-transform"
                    style={{
                      transform,
                      opacity: cardOpacity,
                      width: '420px',
                      zIndex: 4 - idx,
                      filter: `drop-shadow(0 20px 40px rgba(0,0,0,${0.1 + (idx * 0.05)}))`
                    }}
                  >
                    <div className="relative aspect-[16/10] bg-white rounded-3xl overflow-hidden border border-gray-100">
                      <img
                        src={project.image}
                        alt="Project preview"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        loading="eager"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;