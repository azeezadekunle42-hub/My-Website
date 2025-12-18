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

// Stack configs for hero state
const stackConfigs = [
  { x: 50, y: -20, rotate: -8, scale: 0.94 },
  { x: 25, y: -10, rotate: 5, scale: 0.97 },
  { x: 8, y: -3, rotate: -2, scale: 0.99 },
  { x: 0, y: 0, rotate: 0, scale: 1 },
];

// Grid positions (2x2) relative to center
const gridConfigs = [
  { x: -260, y: -160 },
  { x: 20, y: -160 },
  { x: -260, y: 40 },
  { x: 20, y: 40 },
];

const ScrollMorphSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const heroBlur = useTransform(scrollYProgress, [0, 0.15], [0, 10]);
  const headerOpacity = useTransform(scrollYProgress, [0.12, 0.25], [0, 1]);
  const headerY = useTransform(scrollYProgress, [0.12, 0.25], [30, 0]);

  return (
    <section ref={containerRef} className="relative min-h-[250vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Hero Content */}
        <motion.div 
          className="absolute left-[10%] top-32 z-20 max-w-[500px]"
          style={{ 
            opacity: heroOpacity,
            filter: useTransform(heroBlur, (v) => `blur(${v}px)`)
          }}
        >
          <div className="inline-flex items-center gap-2 bg-card rounded-full px-4 py-2 mb-8 border border-border shadow-sm">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
            <span className="text-sm font-medium text-foreground">Available for Feb'25</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl mb-6 leading-[1.1] tracking-tight">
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

        {/* Section Header */}
        <motion.div 
          className="absolute left-[10%] top-32 z-10"
          style={{ opacity: headerOpacity, y: headerY }}
        >
          <h2 className="text-5xl lg:text-7xl font-semibold leading-[1.1] tracking-tight text-foreground">
            Latest Projects
          </h2>
          <p className="text-muted-foreground text-xl mt-4 max-w-2xl">
            A curated selection of my recent work.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="absolute inset-0">
          {projects.map((project, index) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              index={index} 
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>

        {/* View All Button */}
        <motion.div 
          className="absolute bottom-16 left-1/2 -translate-x-1/2 z-30"
          style={{ opacity: useTransform(scrollYProgress, [0.6, 0.75], [0, 1]) }}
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
  const stack = stackConfigs[index];
  const grid = gridConfigs[index];
  
  const delay = index * 0.025;
  const animStart = 0.1 + delay;
  const animEnd = 0.4 + delay;

  // Hero position (right side of screen)
  const heroX = 250 + stack.x;
  const heroY = stack.y;
  
  // Transforms
  const x = useTransform(scrollYProgress, [0, animStart, animEnd], [heroX, heroX, grid.x]);
  const y = useTransform(scrollYProgress, [0, animStart, animEnd], [heroY, heroY, grid.y]);
  const rotate = useTransform(scrollYProgress, [0, animStart, animEnd], [stack.rotate, stack.rotate, 0]);
  const scale = useTransform(scrollYProgress, [0, animStart, animEnd], [stack.scale, stack.scale, 1]);
  const width = useTransform(scrollYProgress, [0, animStart, animEnd], [300, 300, 260]);
  
  // Frame visibility
  const frameOpacity = useTransform(scrollYProgress, [animStart, animEnd * 0.8], [1, 0]);
  const framePadding = useTransform(scrollYProgress, [animStart, animEnd * 0.8], [6, 0]);
  
  // Overlay
  const overlayOpacity = useTransform(scrollYProgress, [0.45, 0.6], [0, 1]);

  return (
    <motion.div
      className="absolute left-1/2 top-1/2 will-change-transform"
      style={{
        x,
        y,
        rotate,
        scale,
        width,
        zIndex: index + 1,
        translateX: '-50%',
        translateY: '-50%',
      }}
    >
      <motion.div 
        className="group relative rounded-xl overflow-hidden cursor-pointer"
        style={{
          backgroundColor: 'hsl(var(--foreground))',
          padding: framePadding,
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.35)',
        }}
        whileHover={{ 
          y: -6, 
          boxShadow: "0 30px 60px -12px rgba(0, 0, 0, 0.4)",
          transition: { duration: 0.2 }
        }}
      >
        {/* Device dots */}
        <motion.div 
          className="flex items-center gap-1.5 pb-1.5 px-1"
          style={{ opacity: frameOpacity }}
        >
          <div className="w-2 h-2 rounded-full bg-red-400/80" />
          <div className="w-2 h-2 rounded-full bg-yellow-400/80" />
          <div className="w-2 h-2 rounded-full bg-green-400/80" />
        </motion.div>

        {/* Image */}
        <div className="relative aspect-[16/10] overflow-hidden rounded-sm">
          <img 
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          
          {/* Overlay */}
          <motion.div 
            className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
            style={{ opacity: overlayOpacity }}
          />
          
          {/* Category */}
          <motion.div 
            className="absolute top-3 left-3"
            style={{ opacity: overlayOpacity }}
          >
            <span className="bg-white/90 backdrop-blur-sm text-black text-xs px-3 py-1.5 rounded-full font-medium">
              {project.category}
            </span>
          </motion.div>

          {/* Title */}
          <motion.div 
            className="absolute bottom-3 left-3 right-3 flex items-end justify-between"
            style={{ opacity: overlayOpacity }}
          >
            <h3 className="text-white text-lg font-bold">{project.title}</h3>
            <button className="flex items-center gap-1 bg-white text-black px-3 py-1.5 rounded-full text-xs font-semibold hover:bg-white/90 transition-colors">
              <span>View</span>
              <ArrowUpRight size={12} />
            </button>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ScrollMorphSection;
