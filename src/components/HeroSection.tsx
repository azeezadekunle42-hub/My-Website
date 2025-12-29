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

  const heroHeight = 1400; // Reduced scroll range to finish animation before Testimonials
  const scrollProgress = Math.min(Math.max(scrollY / heroHeight, 0), 1);
  const mouseParallaxX = (mousePosition.x - (typeof window !== 'undefined' ? window.innerWidth : 1000) / 2) * 0.015;
  const mouseParallaxY = (mousePosition.y - (typeof window !== 'undefined' ? window.innerHeight : 800) / 2) * 0.015;

  const heroOpacity = Math.max(1 - scrollProgress * 1.5, 0);
  const heroBlur = scrollProgress * 8;

  return (
    <section className="relative min-h-screen pt-20 sm:pt-24 md:pt-28 pb-8 px-4 sm:px-6 z-20">
      <div className="w-full">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-8 lg:gap-0">
          {/* Left Content */}
          <div className="lg:w-[45%] relative z-10 transition-all duration-300 pt-8" style={{
            opacity: heroOpacity,
            filter: `blur(${heroBlur}px)`
          }}>
            <div className="inline-flex items-center gap-2 bg-card rounded-full px-4 py-2 mb-8 border border-border shadow-sm">
              <div className="relative w-2 h-2">
                <div className="absolute inset-0 bg-success rounded-full animate-ping opacity-75" />
                <div className="relative w-2 h-2 bg-success rounded-full shadow-[0_0_8px_2px_rgba(34,197,94,0.6)] animate-pulse" />
              </div>
              <span className="text-sm font-medium text-foreground">Available for {availableDate}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl mb-4 sm:mb-6 leading-[1.1] tracking-tight" style={{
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

            <a href="https://cal.com/smartdigitalidea/call" target="_blank" rel="noopener noreferrer" className="group relative inline-flex items-center bg-primary text-primary-foreground rounded-full transition-all duration-300 shadow-lg hover:shadow-xl overflow-hidden pr-5 py-2 pl-2">
              <img src="https://i.ibb.co/QvPkD3Td/Untitled-design-21.png" alt="Smart Digital Idea" className="w-8 h-8 rounded-full object-cover flex-shrink-0" />
              <div className="flex items-center gap-2 max-w-0 opacity-0 group-hover:max-w-[100px] group-hover:opacity-100 transition-all duration-300 ease-out overflow-hidden ml-2">
                <span className="text-primary-foreground text-base font-medium">+</span>
                <span className="bg-white text-foreground text-xs font-bold w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0">You</span>
              </div>
              <span className="font-semibold text-sm whitespace-nowrap ml-2">Book a call with me</span>
            </a>
          </div>

          {/* Right - Stacked Device Cards */}
          <div className="lg:w-[55%] relative flex items-center justify-center min-h-[300px] sm:min-h-[400px] md:min-h-[500px] lg:min-h-[550px]">
            <div className="relative w-full h-full flex items-center justify-center">
              {projects.map((project, idx) => {
                // Determine row/col for grid target (2x2)
                const row = Math.floor(idx / 2); // 0 or 1
                const col = idx % 2; // 0 or 1

                // Base State (Scatter Pile)
                const baseRotations = [-12, 12, -5, 5];
                const baseTranslateX = [-40, 40, -10, 10];
                const baseTranslateY = [-20, -20, 10, 10];
                const baseScale = 1 - (idx * 0.05);

                const parallaxInfluence = Math.max(0, 1 - scrollProgress * 2);
                const mouseX = mouseParallaxX * (idx + 1) * 0.8 * parallaxInfluence;
                const mouseY = mouseParallaxY * (idx + 1) * 0.8 * parallaxInfluence;

                // Scroll Animation Logic (Fly to Grid)

                // Destination: Projects Section Grid
                // ~1200px vertical throw (tuned down from 1450px)

                const landingInitialY = 1200;
                const gridGapY = 450; // Vertical gap between grid items
                const targetY = landingInitialY + (row * gridGapY);

                // X Alignment
                // Roughly tuned for 1200px container width
                const targetX = col === 0 ? -560 : 40;

                // Scale Logic
                const targetScale = 1.55;

                let scrollTransformX = 0;
                let scrollTransformY = 0;
                let scrollRotate = 0;
                let finalScale = 1;

                if (scrollProgress > 0) {
                  // Smooth easing
                  const ease = scrollProgress * (2 - scrollProgress); // easeOutQuad-ish

                  scrollTransformX = ease * targetX;
                  scrollTransformY = ease * targetY;
                  scrollRotate = ease * -baseRotations[idx];
                  finalScale = baseScale + (ease * (targetScale - baseScale));
                }

                const transform = `translate(${baseTranslateX[idx] + mouseX + scrollTransformX}px, ${baseTranslateY[idx] + mouseY + scrollTransformY}px) rotate(${baseRotations[idx] + scrollRotate}deg) scale(${finalScale})`;

                // Handoff Opacity: Fade out near the end (0.8 -> 0.95 range)
                const cardOpacity = 1 - Math.min(Math.max((scrollProgress - 0.8) / 0.15, 0), 1);

                return (
                  <div key={project.id} className="absolute transition-transform duration-75 ease-linear will-change-transform hidden sm:block" style={{
                    transform,
                    opacity: cardOpacity,
                    width: 'clamp(280px, 80vw, 380px)',
                    zIndex: 4 - idx,
                    transformOrigin: 'center center'
                  }}>
                    {/* Device Frame - Laptop Style */}
                    <div className="bg-foreground rounded-xl overflow-hidden shadow-2xl">
                      {/* Screen bezel */}
                      <div className="bg-foreground p-2 pt-3">
                        {/* Browser bar */}
                        <div className="flex items-center gap-1.5 mb-2 px-2">
                          <div className="w-2 h-2 rounded-full bg-destructive/60" />
                          <div className="w-2 h-2 rounded-full bg-yellow-500/60" />
                          <div className="w-2 h-2 rounded-full bg-success/60" />
                        </div>
                        {/* Screen content */}
                        <div className="relative aspect-[16/10] overflow-hidden rounded-sm">
                          <img src={project.image} alt="Project preview" className="w-full h-full object-cover" loading="eager" />
                        </div>
                      </div>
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