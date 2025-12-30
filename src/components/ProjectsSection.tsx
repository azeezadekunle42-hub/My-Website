import { ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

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

const ProjectCard = ({ project }: { project: Project }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 0 }} // Remove y offset to avoid shifting during swap
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.99 }} // Only show when almost entirely in view
      transition={{ duration: 0.05 }} // Near-instant swap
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
              <div className="bg-white/10 backdrop-blur-xl border border-white/20 px-6 py-3 rounded-full shadow-[0_20px_40px_rgba(0,0,0,0.4)] flex items-center gap-3 text-white font-bold text-sm tracking-tight whitespace-nowrap mix-blend-plus-lighter">
                <span>View Project</span>
                <div className="flex items-center justify-center bg-white/10 rounded-full w-5 h-5">
                  <ArrowUpRight size={12} strokeWidth={3} />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="project-overlay opacity-0 group-hover:opacity-10 transition-opacity duration-500" />

        <div className="absolute top-6 left-6">
          <span className="bg-foreground/90 backdrop-blur-sm text-background text-sm px-4 py-2 rounded-full font-medium">
            {project.category}
          </span>
        </div>

        <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-3 sm:gap-0 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
          <h3 className="text-card text-xl sm:text-2xl md:text-3xl font-bold">{project.title}</h3>
        </div>
      </div>
    </motion.div>
  );
};

const ProjectsSection = () => {
  return (
    <section id="work" className="relative bg-card py-16 sm:py-20 md:py-24 lg:py-28 z-10">
      <div className="w-full px-8 sm:px-12 md:px-16 lg:px-20">
        <div className="mb-8 sm:mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-semibold leading-[1.1] tracking-tight text-foreground relative">
            Latest <span className="text-muted-foreground mix-blend-difference">Projects</span>
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg md:text-xl mt-3 sm:mt-4 max-w-full sm:max-w-2xl">
            A curated selection of my recent work, showcasing creative solutions across various industries.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="text-center mt-16">
          <button className="group inline-flex items-center gap-2 text-lg font-semibold text-foreground hover:text-muted-foreground hover:gap-4 transition-all">
            <span>View all my projects</span>
            <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
