import { useState, useRef, useEffect, useLayoutEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';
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

// Rotations to match reference hero stack
const ROTATIONS = [
  -3,  // Ecommerce (front-left, slight tilt)
  5,   // 3D / Motion (front-right, slight tilt)
  -12, // Web App (back-left, more tilt)
  14   // Branding (back-right, most tilt)
];

// z-index in hero stack: higher = in front
// Cards 0 & 1 are FRONT, cards 2 & 3 are BACK
const HERO_Z_INDEX = [30, 20, 10, 5];

const HERO_OFFSETS = [
  // 0 - Ecommerce: front-left card — push it up to stay within hero
  { x: -28, y: -80 },
  // 1 - 3D / Motion: front-right card — push it up to stay within hero
  { x: 28, y: -76 },
  // 2 - Web App: back-left, peeks above/behind Ecommerce
  { x: -55, y: -110 },
  // 3 - Branding: back-right, peeks above/behind 3D card
  { x: 72, y: -112 }
];

const ProjectCard = ({
  project,
  index,
  initialRotation,
  heroOffset,
  heroZIndex
}: {
  project: Project;
  index: number;
  initialRotation: number;
  heroOffset: { x: number; y: number };
  heroZIndex: number;
}) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: globalScroll } = useScroll({
    target: containerRef,
    offset: ['-200% end', 'start end']
  });

  useLayoutEffect(() => {
    // Compute hero offset once after layout is ready so
    // cards don't "jump" when images/fonts finish loading.
    const calculateOffset = () => {
      const placeholder = document.querySelector('.projectPlaceholder');
      const container = containerRef.current;

      if (!placeholder || !container) return;

      const pRect = placeholder.getBoundingClientRect();
      const cRect = container.getBoundingClientRect();

      const homeX = cRect.left + cRect.width / 2;
      const homeY = cRect.top + cRect.height / 2;

      const placeholderX = pRect.left + pRect.width / 2;
      const placeholderY = pRect.top + pRect.height / 2;

      setOffset({
        x: placeholderX - homeX + heroOffset.x,
        y: placeholderY - homeY + heroOffset.y
      });
    };

    // Use rAF so we read positions after initial paint.
    const frame = requestAnimationFrame(calculateOffset);

    return () => cancelAnimationFrame(frame);
  }, [heroOffset]);

  // Softer spring + eased mapping for smoother motion
  const cardTravelProgress = useSpring(globalScroll, {
    stiffness: 55,
    damping: 26,
    mass: 0.9,
    restDelta: 0.001
  });

  // Start fully in the hero stack (1) and travel back to the grid (0)
  const travelProgress = useTransform(cardTravelProgress, [0, 1], [1, 0]);

  const translateX = useTransform(travelProgress, (p) => p * offset.x);
  const translateY = useTransform(travelProgress, (p) => p * offset.y);
  const scale = useTransform(travelProgress, [0, 1], [1, 0.78]);
  const rotate = useTransform(travelProgress, [0, 1], [0, initialRotation]);
  const opacity = useTransform(travelProgress, [0, 1], [1, 0.9]);
  // Reveal details only once card has reached grid position
  const detailsOpacity = useTransform(travelProgress, [0, 0.25, 1], [1, 0, 0]);

  // z-index: transitions from grid z (10) to hero z when in hero stack
  const zIndexMotion = useTransform(travelProgress, [0, 1], [10, heroZIndex]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  return (
    <div ref={containerRef} className="relative aspect-[16/10]">
      <motion.div
        ref={cardRef}
        style={{
          x: translateX,
          y: translateY,
          scale,
          rotate,
          opacity,
          perspective: 1200,
          zIndex: isHovering ? 50 : heroZIndex,
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%'
        }}
        className="group project-container bg-secondary rounded-2xl overflow-hidden cursor-none"
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        <div className="relative w-full h-full overflow-hidden rounded-2xl border border-white/10 shadow-2xl bg-foreground">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            loading="lazy"
          />

          <AnimatePresence>
            {isHovering && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="fixed pointer-events-none z-50 flex items-center justify-center"
                style={{
                  left: mousePos.x,
                  top: mousePos.y,
                  position: 'absolute',
                  transform: 'translate(-50%, -50%)'
                }}
              >
                <div className="bg-black/80 backdrop-blur-md px-5 py-2.5 rounded-full shadow-lg flex items-center gap-2 text-white font-medium text-sm whitespace-nowrap">
                  <ArrowUpRight size={14} strokeWidth={2.5} />
                  <span>View Project</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="project-overlay opacity-0 group-hover:opacity-10 transition-opacity duration-500" />

          <motion.div
            className="absolute top-6 left-6"
            style={{ opacity: detailsOpacity }}
          >
            <span className="bg-foreground/90 backdrop-blur-sm text-background text-sm px-4 py-2 rounded-full font-medium">
              {project.category}
            </span>
          </motion.div>

          <motion.div
            className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-3 sm:gap-0 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0"
            style={{ opacity: detailsOpacity }}
          >
            <h3 className="text-card text-xl sm:text-2xl md:text-3xl font-bold">
              {project.title}
            </h3>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

const ProjectsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative bg-card py-16 sm:py-20 md:py-24 lg:py-28 z-10"
    >
      <div className="w-full px-8 sm:px-12 md:px-16 lg:px-20">
        <motion.div
          className="mb-8 sm:mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-semibold leading-[1.1] tracking-tight text-[#16181D] relative">
            Latest Projects
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              initialRotation={ROTATIONS[index % ROTATIONS.length]}
              heroOffset={HERO_OFFSETS[index % HERO_OFFSETS.length]}
              heroZIndex={HERO_Z_INDEX[index % HERO_Z_INDEX.length]}
            />
          ))}
        </div>

        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <button className="group inline-flex items-center gap-2 text-lg font-semibold text-foreground hover:text-muted-foreground hover:gap-4 transition-all">
            <span>View all my projects</span>
            <ArrowUpRight
              size={20}
              className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
            />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;

