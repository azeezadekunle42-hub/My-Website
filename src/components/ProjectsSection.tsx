import { ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { useState, useRef } from 'react';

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

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  // Track when this card enters the viewport
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "start 0.8"]
  });

  // Card reveals after hero animation completes
  const cardOpacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const cardY = useTransform(scrollYProgress, [0, 1], [60, 0]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.div
      ref={cardRef}
      style={{
        opacity: cardOpacity,
        y: cardY
      }}
      className="group relative bg-secondary rounded-2xl overflow-hidden cursor-none"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 shadow-2xl bg-foreground">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          loading="lazy"
        />

        {/* Floating Mouse-Following Button */}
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
                transform: 'translate(-50%, -50%)',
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

        {/* Category badge - hidden until card is visible */}
        <motion.div 
          className="absolute top-6 left-6"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 + index * 0.1 }}
        >
          <span className="bg-foreground/90 backdrop-blur-sm text-background text-sm px-4 py-2 rounded-full font-medium">
            {project.category}
          </span>
        </motion.div>

        {/* Title - revealed on hover with slide up */}
        <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-3 sm:gap-0 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
          <h3 className="text-card text-xl sm:text-2xl md:text-3xl font-bold">{project.title}</h3>
        </div>
      </div>
    </motion.div>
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
            <ProjectCard key={project.id} project={project} index={index} />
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
            <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
