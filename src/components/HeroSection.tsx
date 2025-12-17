import { useState, useEffect } from 'react';

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Axiom',
    category: 'Ecommerce Site',
    image: 'https://framerusercontent.com/images/oTsVXvmDN1kciGuDCMd1tX8nw.jpg'
  },
  {
    id: 2,
    title: 'Quantum',
    category: '3D / Motion Graphics',
    image: 'https://framerusercontent.com/images/uXaGkwFh6iWdgkKkKyumuHjtaqs.jpg'
  },
  {
    id: 3,
    title: 'Orbital',
    category: 'Web App',
    image: 'https://framerusercontent.com/images/ML47oNgBeID0LRhJSC1Hm2rc.jpg'
  },
  {
    id: 4,
    title: 'Infinity',
    category: 'Branding',
    image: 'https://framerusercontent.com/images/Uw6398ll6kGi7RkIvGfPB98ktq0.jpg'
  }
];

const HeroSection = () => {
  const [scrollY, setScrollY] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const heroHeight = 800;
  const scrollProgress = Math.min(Math.max(scrollY / heroHeight, 0), 1);
  
  const mouseParallaxX = (mousePosition.x - (typeof window !== 'undefined' ? window.innerWidth : 1000) / 2) * 0.02;
  const mouseParallaxY = (mousePosition.y - (typeof window !== 'undefined' ? window.innerHeight : 800) / 2) * 0.02;

  const getCardTransform = (index: number) => {
    const scrollX = scrollProgress * (index % 2 === 0 ? -500 : 500);
    const scrollYOffset = scrollProgress * 900;
    const rotate = scrollProgress * (index % 2 === 0 ? -25 : 25);
    const scale = 1 - scrollProgress * 0.4;
    
    const parallaxInfluence = Math.max(0, 1 - scrollProgress * 2);
    const mouseX = mouseParallaxX * (index + 1) * 0.5 * parallaxInfluence;
    const mouseY = mouseParallaxY * (index + 1) * 0.5 * parallaxInfluence;
    
    return {
      transform: `translate(${scrollX + mouseX}px, ${scrollYOffset + mouseY}px) rotate(${rotate}deg) scale(${scale})`,
      opacity: 1 - scrollProgress * 0.6
    };
  };

  const heroOpacity = Math.max(1 - scrollProgress * 1.5, 0);
  const heroBlur = scrollProgress * 8;

  return (
    <section className="relative min-h-screen pt-32 pb-40 px-6">
      <div className="mx-auto max-w-[80%]">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-12">
          {/* Left Content */}
          <div 
            className="lg:w-1/2 relative z-10 transition-all duration-300" 
            style={{ 
              opacity: heroOpacity,
              filter: `blur(${heroBlur}px)`
            }}
          >
            <div className="inline-flex items-center gap-2 bg-card rounded-full px-4 py-2 mb-8 border border-border shadow-sm">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
              <span className="text-sm font-medium text-foreground">Available for Feb'25</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-medium mb-6 leading-[1.1] tracking-tight">
              <span className="text-muted-foreground">Design that</span>
              <br />
              <span className="text-foreground font-semibold">delivers results.</span>
            </h1>

            <p className="text-xl text-muted-foreground mb-8 max-w-xl leading-relaxed">
              <span className="font-semibold text-foreground">Strategic design that drives growth, not just looks good.</span>
              {' '}I create everything your brand needs to attract customers and turn them into sales.
            </p>

            <button className="group flex items-center gap-3 bg-primary text-primary-foreground px-6 py-4 rounded-full hover:opacity-90 transition-all shadow-lg hover:shadow-xl hover:scale-105">
              <img 
                src="https://framerusercontent.com/images/pKKKvDTDIMbGXt4SKNGc5PEgrkU.jpg" 
                alt="" 
                className="w-6 h-6 rounded-full"
              />
              <span className="font-semibold">Book a call with me</span>
            </button>
          </div>

          {/* Right - Stacked Project Cards */}
          <div className="lg:w-1/2 relative flex items-center justify-center min-h-[600px]">
            <div className="relative w-full h-full flex items-center justify-center">
              {projects.map((project, idx) => {
                const cardStyle = getCardTransform(idx);
                const stackOffset = idx * 8;
                
                return (
                  <div
                    key={project.id}
                    className="absolute transition-all duration-500 ease-out will-change-transform"
                    style={{
                      ...cardStyle,
                      width: '340px',
                      zIndex: 4 - idx,
                      transformOrigin: 'center center',
                      left: '50%',
                      top: '50%',
                      marginLeft: `${stackOffset - 170}px`,
                      marginTop: `${stackOffset - 200}px`
                    }}
                  >
                    <div className="bg-card rounded-2xl overflow-hidden shadow-2xl border border-border hover:shadow-3xl transition-shadow duration-300">
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <img 
                          src={project.image} 
                          alt={project.title}
                          className="w-full h-full object-cover"
                          loading="eager"
                        />
                        <div className="absolute top-4 left-4">
                          <span className="bg-foreground/90 backdrop-blur-sm text-background text-xs px-3 py-1.5 rounded-full font-medium">
                            {project.category}
                          </span>
                        </div>
                        <div className="absolute bottom-4 left-4">
                          <h3 className="text-card text-xl font-bold drop-shadow-lg">{project.title}</h3>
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
