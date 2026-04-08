import React, { useState } from 'react';
import { motion as m, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight, ArrowLeft } from 'lucide-react';
import Navigation from '../components/Navigation';
import FooterCTASection from '../components/FooterCTASection';
import ScheduleCallSection from '../components/ScheduleCallSection';
import AnimatedText from '../components/AnimatedText';

const projects = [
  {
    id: 1,
    title: 'Axiom',
    category: 'Ecommerce Site',
    tags: ['Webflow', 'UI/UX', 'Design'],
    image: 'https://d1yei2z3i6k35z.cloudfront.net/2480677/69d3f83f2e01d2.36860382_4.png',
  },
  {
    id: 2,
    title: 'Quantum',
    category: '3D / Motion Graphics',
    tags: ['Framer', 'Animation', 'Branding'],
    image: 'https://d1yei2z3i6k35z.cloudfront.net/2480677/69d3f832e2d262.93279731_1.png',
  },
  {
    id: 3,
    title: 'Orbital',
    category: 'Web App',
    tags: ['React', 'Product Design', 'Dev'],
    image: 'https://d1yei2z3i6k35z.cloudfront.net/2480677/69d3f8373695b8.58111062_2.png',
  },
  {
    id: 4,
    title: 'Infinity',
    category: 'Branding',
    tags: ['Identity', 'Print', 'Strategy'],
    image: 'https://d1yei2z3i6k35z.cloudfront.net/2480677/69d3f83b2581a8.93607099_3.png',
  },
];

const words = ['My', 'most', 'recent', 'work'];

const avatars = [
  'https://framerusercontent.com/images/ARmQOa71EvidN3oYWq9jWzn9OE.jpg',
  'https://framerusercontent.com/images/W7oQ4BScxWhGC5oVOzKGxVGAD4.jpg',
  'https://framerusercontent.com/images/UqrSyX3j0KDY0YY2JZCQuc7Wzzg.jpg',
  'https://framerusercontent.com/images/wFJgmAuVHn37SCJR5MDBtfbFdY.jpg',
  'https://framerusercontent.com/images/K6cUNifhQFa6qEX3kqNwfqMkiY.jpg',
];

const ProjectCard = ({ project, index }: { project: typeof projects[0]; index: number }) => {
  const [isHovering, setIsHovering] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 200, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 200, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <m.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.23, 1, 0.32, 1] }}
      className="relative group cursor-none"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {/* Image */}
      <div className="relative w-full aspect-[16/10] overflow-hidden rounded-[20px] border border-black/8 bg-[#f5f5f5]">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-500 rounded-[20px]" />

        {/* Floating cursor button */}
        <m.div
          className="absolute pointer-events-none z-10"
          style={{ left: springX, top: springY, x: '-50%', y: '-50%' }}
        >
          <m.div
            initial={{ scale: 0, opacity: 0 }}
            animate={isHovering ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="w-16 h-16 bg-black rounded-full flex items-center justify-center shadow-2xl"
          >
            <ArrowUpRight className="w-6 h-6 text-white" strokeWidth={2} />
          </m.div>
        </m.div>

        {/* Tags */}
        <div className="absolute bottom-4 left-4 flex gap-2 flex-wrap">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-semibold px-3 py-1 rounded-full backdrop-blur-md"
              style={{ backgroundColor: 'rgba(0,0,0,0.08)', color: 'rgba(0,0,0,0.7)' }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Card footer */}
      <div className="mt-4 flex items-center justify-between">
        <div>
          <h3 className="text-black font-semibold text-[18px] tracking-tight leading-tight">{project.title}</h3>
          <p className="text-black/40 text-[13px] mt-0.5">{project.category}</p>
        </div>
        <div className="w-9 h-9 rounded-full border border-black/10 flex items-center justify-center group-hover:bg-black/5 transition-colors">
          <ArrowUpRight className="w-4 h-4 text-black/40 group-hover:text-black transition-colors" strokeWidth={2} />
        </div>
      </div>
    </m.div>
  );
};

const Portfolio = () => {
  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <Navigation />

      {/* Hero Section */}
      <section className="w-full flex flex-col items-center pt-36 pb-16 px-6">
        <div className="w-full max-w-[1080px] px-0 md:px-11 flex flex-col gap-8 items-center">
          {/* Back button */}
          <m.a
            href="/"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="self-start flex items-center gap-2 text-black/40 hover:text-black/70 transition-colors text-sm font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Back home
          </m.a>

          {/* Heading */}
          <div className="w-full max-w-[580px] self-center text-center flex flex-col gap-6">
            <AnimatedText
              as="h1"
              text="My most recent work"
              className="font-medium leading-[0.95] tracking-[-0.03em] justify-center"
              style={{ fontSize: 'clamp(44px, 8vw, 72px)', color: 'rgb(0,0,0)' }}
              mode="word"
            />

            {/* Subtitle */}
            <m.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6, ease: [0.23, 1, 0.32, 1] }}
              className="text-center font-medium tracking-[-0.02em] leading-[140%] text-black/50"
              style={{ fontSize: 'clamp(15px, 2.5vw, 18px)' }}
            >
              No fluff, just hard-hitting design projects.
            </m.p>
          </div>
        </div>
      </section>

      {/* Section Divider */}
      <div className="w-full border-t border-[#DEDEDE]" />

      {/* Projects Grid */}
      <section className="w-full max-w-[1080px] mx-auto px-6 md:px-11 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </section>

      {/* Section Divider */}
      <div className="w-full border-t border-[#DEDEDE]" />

      <ScheduleCallSection />

      <FooterCTASection />
    </div>
  );
};

export default Portfolio;
