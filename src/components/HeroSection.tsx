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
          </div>

          {/* Right - Stacked Device Cards - Hidden on mobile, shown on large screens */}
          <div className="hidden lg:flex lg:w-[55%] relative items-center justify-center min-h-[550px]">
            <div className="relative w-full h-full flex items-center justify-center">
              {projects.map((project, idx) => {
                // Determine row/col for grid target (2x2)
                const row = Math.floor(idx / 2); // 0 or 1
                const col = idx % 2; // 0 or 1

                // Base State (Scatter Pile) - 优化正常屏幕下的重叠
                const baseRotations = [-12, 10, -6, 4];
                const baseTranslateX = [-80, 70, -30, 40];
                const baseTranslateY = [-40, -10, 30, 0];
                const baseScale = 0.98 - (idx * 0.05);

                const parallaxInfluence = Math.max(0, 1 - scrollProgress * 2);
                const mouseX = mouseParallaxX * (idx + 1) * 0.8 * parallaxInfluence;
                const mouseY = mouseParallaxY * (idx + 1) * 0.8 * parallaxInfluence;

                // Scroll Animation Logic (Fly to Grid)

                // Destination: Projects Section Grid
                // ~1200px vertical throw (tuned down from 1450px)

                const landingInitialY = 1220; // Re-calibrated for 1400 height
                const gridGapY = 460;
                const targetY = landingInitialY + (row * gridGapY);

                // X Alignment - Perfected for 2x2 grid
                const targetX = col === 0 ? -535 : 15;

                // Scale Logic
                const targetScale = 1.45;

                let scrollTransformX = 0;
                let scrollTransformY = 0;
                let scrollRotate = 0;
                let finalScale = 1;

                if (scrollProgress > 0) {
                  // Reach target at 90% scroll, then hold
                  const animationProgress = Math.min(scrollProgress / 0.9, 1);
                  const ease = animationProgress * (2 - animationProgress);

                  scrollTransformX = ease * targetX;
                  scrollTransformY = ease * targetY;
                  scrollRotate = ease * -baseRotations[idx];
                  finalScale = baseScale + (ease * (targetScale - baseScale));
                }

                const transform = `translate(${baseTranslateX[idx] + mouseX + scrollTransformX}px, ${baseTranslateY[idx] + mouseY + scrollTransformY}px) rotate(${baseRotations[idx] + scrollRotate}deg) scale(${finalScale})`;

                // Handoff Opacity: Stay 100% until 97%, then disappear instantly at 99%
                const cardOpacity = 1 - Math.min(Math.max((scrollProgress - 0.97) / 0.02, 0), 1);

                return (
                  <div
                    key={project.id}
                    className="group absolute transition-transform duration-75 ease-linear will-change-transform hidden sm:block"
                    style={{
                      transform,
                      opacity: cardOpacity,
                      width: 'clamp(280px, 80vw, 380px)',
                      zIndex: 4 - idx,
                      transformOrigin: 'center center'
                    }}
                  >
                    {/* Simplified Frame - Match reference Image 1 */}
                    <div className="relative aspect-[16/10] bg-foreground rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-white/10">
                      <img
                        src={project.image}
                        alt="Project preview"
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                        loading="eager"
                      />
                      {/* Subtle overlay for depth */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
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