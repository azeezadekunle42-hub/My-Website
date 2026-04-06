import { useState, useRef } from 'react';
import { m, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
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
    image: 'https://d1yei2z3i6k35z.cloudfront.net/2480677/69d3f83f2e01d2.36860382_4.png'
  },
  {
    id: 2,
    title: 'Quantum',
    category: '3D / Motion Graphics',
    image: 'https://d1yei2z3i6k35z.cloudfront.net/2480677/69d3f832e2d262.93279731_1.png'
  },
  {
    id: 3,
    title: 'Orbital',
    category: 'Web App',
    image: 'https://d1yei2z3i6k35z.cloudfront.net/2480677/69d3f8373695b8.58111062_2.png'
  },
  {
    id: 4,
    title: 'Infinity',
    category: 'Branding',
    image: 'https://d1yei2z3i6k35z.cloudfront.net/2480677/69d3f83b2581a8.93607099_3.png'
  }
];

const ProjectCard = ({
  project,
  index,
}: {
  project: Project;
  index: number;
}) => {
  const [isHovering, setIsHovering] = useState(false);
  
  // Use MotionValues for high-performance cursor tracking (bypass React renders)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  // Smooth springs for the cursor follow effect
  const springX = useSpring(mouseX, { stiffness: 200, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 200, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <m.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="relative aspect-[16/10] overflow-hidden rounded-[24px] group cursor-none"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      style={{ willChange: "transform, opacity" }}
    >
      <div className="relative w-full h-full overflow-hidden rounded-[24px] border border-white/10 shadow-xl bg-foreground">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          loading="lazy"
          style={{ willChange: "transform" }}
        />

        <AnimatePresence>
          {isHovering && (
            <m.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="pointer-events-none z-50 flex items-center justify-center absolute"
              style={{
                left: springX,
                top: springY,
                transform: 'translate(-50%, -50%)',
                willChange: "left, top, transform"
              }}
            >
              <div className="bg-black/80 backdrop-blur-md px-5 py-2.5 rounded-full shadow-lg flex items-center gap-2 text-white font-medium text-sm whitespace-nowrap">
                <ArrowUpRight size={14} strokeWidth={2.5} />
                <span>View Project</span>
              </div>
            </m.div>
          )}
        </AnimatePresence>

        <div className="project-overlay bg-black/40 absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <div className="absolute top-6 left-6 z-10 transition-transform duration-500 transform -translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100">
          <span className="bg-foreground/90 backdrop-blur-sm text-background text-sm px-4 py-2 rounded-full font-medium shadow-sm">
            {project.category}
          </span>
        </div>

        <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-3 sm:gap-0 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0 z-10">
          <h3 className="text-white text-xl sm:text-2xl md:text-3xl font-bold drop-shadow-md">
            {project.title}
          </h3>
        </div>
      </div>
    </m.div>
  );
};

const ProjectsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative bg-card py-16 md:py-24 z-10"
    >
      <div className="w-full px-4 sm:px-12 md:px-16 lg:px-20">
        <m.div
          className="mb-8 sm:mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          style={{ willChange: "transform, opacity" }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-semibold leading-[1.1] tracking-tight text-[#16181D] relative">
            Latest Projects
          </h2>
        </m.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-8 mb-12">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </div>

        <m.div
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          style={{ willChange: "opacity" }}
        >
          <button className="group inline-flex items-center gap-2 text-lg font-semibold text-foreground hover:text-muted-foreground hover:gap-4 transition-all">
            <span>View all my projects</span>
            <ArrowUpRight
              size={20}
              className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
            />
          </button>
        </m.div>
      </div>
    </section>
  );
};

export default ProjectsSection;


