import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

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

// Stack positions (hero state - right side, overlapping cards)
const stackPositions = [
  { x: 80, y: 40, rotate: -10, scale: 0.92 },
  { x: 40, y: 20, rotate: 6, scale: 0.96 },
  { x: 20, y: 10, rotate: -3, scale: 0.98 },
  { x: 0, y: 0, rotate: 0, scale: 1 },
];

const ScrollMorphSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Hero content opacity
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const heroBlur = useTransform(scrollYProgress, [0, 0.3], [0, 8]);
  
  // Section header opacity
  const headerOpacity = useTransform(scrollYProgress, [0.25, 0.4], [0, 1]);
  const headerY = useTransform(scrollYProgress, [0.25, 0.4], [40, 0]);

  return (
    <section ref={containerRef} className="relative min-h-[300vh]">
      {/* Sticky container */}
      <div className="sticky top-0 min-h-screen overflow-hidden">
        {/* Hero Content - Left Side */}
        <motion.div 
          className="absolute left-[10%] top-28 z-20 max-w-[500px] pt-8"
          style={{ 
            opacity: heroOpacity,
            filter: useTransform(heroBlur, (v) => `blur(${v}px)`)
          }}
        >
          <div className="inline-flex items-center gap-2 bg-card rounded-full px-4 py-2 mb-8 border border-border shadow-sm">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
            <span className="text-sm font-medium text-foreground">Available for Feb'25</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl mb-6 leading-[1.1] tracking-tight" style={{
            fontFamily: 'system-ui, -apple-system, sans-serif'
          }}>
            <span className="text-muted-foreground font-normal">Design that</span>
            <br />
            <span className="text-foreground font-semibold">delivers results.</span>
          </h1>

          <p className="text-lg text-muted-foreground mb-10 max-w-[420px] leading-relaxed">
            <span className="font-semibold text-foreground">Strategic design that drives growth, not just looks good.</span>
            {' '}I create everything your brand needs to attract customers and turn them into sales.
          </p>

          <button className="group relative flex items-center gap-2 bg-primary text-primary-foreground pl-3 pr-5 py-2.5 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:pr-6 hover:gap-3">
            <img src="https://framerusercontent.com/images/pKKKvDTDIMbGXt4SKNGc5PEgrkU.jpg" alt="" className="w-7 h-7 rounded-full" />
            <span className="text-primary-foreground text-lg font-normal opacity-0 group-hover:opacity-100 transition-opacity duration-300 -ml-1 group-hover:ml-0">+</span>
            <span className="bg-card text-foreground text-xs font-semibold px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100">You</span>
            <span className="font-semibold text-sm whitespace-nowrap">Book a call with me</span>
          </button>
        </motion.div>

        {/* Section Header - Fades in during transition */}
        <motion.div 
          className="absolute left-[10%] top-28 z-10"
          style={{ opacity: headerOpacity, y: headerY }}
        >
          <h2 className="text-5xl lg:text-7xl font-semibold leading-[1.1] tracking-tight text-foreground">
            Latest Projects
          </h2>
          <p className="text-muted-foreground text-xl mt-4 max-w-2xl">
            A curated selection of my recent work, showcasing creative solutions across various industries.
          </p>
        </motion.div>

        {/* Animated Cards */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="relative w-full max-w-[80%] mx-auto">
            {projects.map((project, index) => (
              <ProjectCard 
                key={project.id} 
                project={project} 
                index={index} 
                scrollYProgress={scrollYProgress}
              />
            ))}
          </div>
        </div>

        {/* View All Button - appears at end */}
        <motion.div 
          className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30"
          style={{ 
            opacity: useTransform(scrollYProgress, [0.7, 0.85], [0, 1])
          }}
        >
          <button className="group inline-flex items-center gap-2 text-lg font-semibold text-foreground hover:text-muted-foreground hover:gap-4 transition-all">
            <span>View all my projects</span>
            <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

interface ProjectCardProps {
  project: Project;
  index: number;
  scrollYProgress: ReturnType<typeof useScroll>['scrollYProgress'];
}

const ProjectCard = ({ project, index, scrollYProgress }: ProjectCardProps) => {
  // Grid positions (2x2) - centered
  const gridPositions = [
    { x: -280, y: -180 },  // Top-left
    { x: 280, y: -180 },   // Top-right
    { x: -280, y: 220 },   // Bottom-left
    { x: 280, y: 220 },    // Bottom-right
  ];

  const stack = stackPositions[index];
  const grid = gridPositions[index];
  
  // Starting position (hero - right side)
  const heroX = 300 + stack.x;
  const heroY = -50 + stack.y;
  
  // Animation transforms with individual timing
  const startProgress = 0.15 + (index * 0.03);
  const endProgress = 0.5 + (index * 0.03);
  
  const x = useTransform(
    scrollYProgress, 
    [0, startProgress, endProgress, 1], 
    [heroX, heroX, grid.x, grid.x]
  );
  
  const y = useTransform(
    scrollYProgress, 
    [0, startProgress, endProgress, 1], 
    [heroY, heroY, grid.y, grid.y]
  );
  
  const rotate = useTransform(
    scrollYProgress, 
    [0, startProgress, endProgress, 1], 
    [stack.rotate, stack.rotate, 0, 0]
  );
  
  const scale = useTransform(
    scrollYProgress, 
    [0, startProgress, endProgress, 1], 
    [stack.scale, stack.scale, 1, 1]
  );

  // Card width transition
  const width = useTransform(
    scrollYProgress,
    [0, startProgress, endProgress, 1],
    [340, 340, 480, 480]
  );

  // Overlay opacity for metadata
  const overlayOpacity = useTransform(scrollYProgress, [0.55, 0.7], [0, 1]);
  
  // Z-index based on stack order (reversed for hero state)
  const zIndex = useTransform(
    scrollYProgress,
    [0, 0.3],
    [index + 1, 10]
  );

  return (
    <motion.div
      className="absolute left-1/2 top-1/2 pointer-events-auto"
      style={{
        x,
        y,
        rotate,
        scale,
        width,
        zIndex,
        translateX: '-50%',
        translateY: '-50%',
      }}
    >
      <motion.div 
        className="group relative bg-secondary rounded-2xl overflow-hidden cursor-pointer shadow-2xl"
        whileHover={{ 
          y: -8, 
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
          transition: { duration: 0.3 }
        }}
      >
        {/* Image */}
        <div className="relative aspect-[16/10] overflow-hidden bg-foreground p-2 pt-0 rounded-xl">
          {/* Device Frame dots - visible in hero state */}
          <motion.div 
            className="flex items-center gap-1.5 py-2 px-2"
            style={{
              opacity: useTransform(scrollYProgress, [0.2, 0.4], [1, 0]),
            }}
          >
            <div className="w-2 h-2 rounded-full bg-destructive/60" />
            <div className="w-2 h-2 rounded-full bg-yellow-500/60" />
            <div className="w-2 h-2 rounded-full bg-success/60" />
          </motion.div>
          
          <img 
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            loading="eager"
          />
          
          {/* Gradient overlay */}
          <motion.div 
            className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
            style={{ opacity: overlayOpacity }}
          />
          
          {/* Category badge */}
          <motion.div 
            className="absolute top-6 left-6"
            style={{ opacity: overlayOpacity }}
          >
            <span className="bg-foreground/90 backdrop-blur-sm text-background text-sm px-4 py-2 rounded-full font-medium">
              {project.category}
            </span>
          </motion.div>

          {/* Title and button on hover */}
          <motion.div 
            className="absolute bottom-6 left-6 right-6 flex items-end justify-between opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0"
            style={{ opacity: useTransform(scrollYProgress, [0.5, 0.65], [0, 1]) }}
          >
            <h3 className="text-card text-3xl font-bold">{project.title}</h3>
            <button className="flex items-center gap-2 bg-card text-card-foreground px-5 py-2.5 rounded-full font-semibold hover:bg-secondary transition-colors shadow-lg">
              <span>View Project</span>
              <ArrowUpRight size={16} />
            </button>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ScrollMorphSection;
