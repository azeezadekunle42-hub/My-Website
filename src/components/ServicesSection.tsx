import { m, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Zap, Palette, Laptop, FileText, Film, Box, Layout, ArrowUpRight } from 'lucide-react';

const techStack = [
  { name: 'Figma', color: '#F24E1E', path: 'M12 2C9.79 2 8 3.79 8 6s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm-4 8c-2.21 0-4 1.79-4 4s1.79 4 4 4h4V10H8zm8 0v8h4c2.21 0 4-1.79 4-4s-1.79-4-4-4h-4zM8 18c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4v-4H8z' },
  { name: 'Framer', color: '#0055FF', path: 'M4 0h16v8H4V0zm0 8h16l-8 8-8-8z' },
  { name: 'Webflow', color: '#4353FF', path: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5' },
  { name: 'Rive', color: '#272727', path: 'M12 2L2 22h20L12 2zm0 4.5L18.5 19H5.5L12 6.5z' },
  { name: 'Blender', color: '#EA7600', path: 'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z' },
  { name: 'Trello', color: '#0079BF', path: 'M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7V7h2v10zm4-4h-2V7h2v6zm4-2h-2V7h2v4z' },
  { name: 'OpenAI', color: '#10A37F', path: 'M22.583 12.33a.625.625 0 0 1 .536.31.625.625 0 0 1-.035.617c-.12.18-.285.34-.486.471l-1.373.864a.62.62 0 0 1-.61.026.621.621 0 0 1-.353-.51l-.105-1.558a.621.621 0 0 1 .308-.592.621.621 0 0 1 .65.011l1.468.891zM12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z' }
];

const services = [
  { icon: Zap, label: 'Framer Development' },
  { icon: Palette, label: 'Brand Design' },
  { icon: Laptop, label: 'Web Apps' },
  { icon: FileText, label: 'Landing Pages' },
  { icon: Film, label: 'Motion Graphics' },
  { icon: Box, label: '3D Design' },
  { icon: Layout, label: 'UX / UI Consultation' },
];

const ServicesSection = () => {
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);

  return (
    <section id="services" className="relative w-full py-16 md:py-24 bg-white border-t border-[#dedede] z-10 overflow-hidden">
      <div className="max-w-[1080px] mx-auto px-4 sm:px-12 md:px-11 flex flex-col md:flex-row items-start gap-16 md:gap-24 relative">
        
        {/* Left Column: Heading & Techstack */}
        <div className="flex-1 lg:flex-[1.5] flex flex-col gap-16 mt-24">
          <m.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            style={{ willChange: "transform, opacity" }}
          >
            <h2 className="text-[clamp(1.75rem,8.5vw,4rem)] sm:text-[54px] md:text-[64px] font-medium leading-[0.98] tracking-[-0.03em] flex flex-col">
              <span className="text-[#828282]">Services</span>
              <span className="text-black">that supercharge your business.</span>
            </h2>
          </m.div>

          <div className="flex flex-col gap-4">
            <span className="text-[18px] font-medium text-black tracking-[-0.02em]">My tech stack</span>
            <div className="flex flex-wrap gap-2">
              {techStack.map((tech) => (
                <div 
                  key={tech.name}
                  className="relative group cursor-default"
                  onMouseEnter={() => setHoveredTech(tech.name)}
                  onMouseLeave={() => setHoveredTech(null)}
                >
                  <div 
                    className="w-[54px] h-[54px] bg-white rounded-[12px] border border-[#dedede] flex items-center justify-center transition-all duration-300 relative z-20"
                    style={{
                      boxShadow: '0 0.5px 0.5px -0.9px rgba(0,0,0,0.075), 0 1.8px 1.8px -1.8px rgba(0,0,0,0.07), 0 4.7px 4.7px -2.8px rgba(0,0,0,0.06), 0 15px 15px -3.7px rgba(0,0,0,0.024)'
                    }}
                  >
                    <svg 
                      viewBox="0 0 24 24" 
                      className="w-6 h-6 fill-black opacity-100 group-hover:scale-110 transition-transform duration-300"
                    >
                      <path d={tech.path} />
                    </svg>
                  </div>
                  
                  {/* Tooltip */}
                  <AnimatePresence>
                    {hoveredTech === tech.name && (
                      <m.div 
                        initial={{ opacity: 0, y: 10, x: "-50%", scale: 0.9 }}
                        animate={{ opacity: 1, y: -42, x: "-50%", scale: 1 }}
                        exit={{ opacity: 0, y: 10, x: "-50%", scale: 0.9 }}
                        className="absolute left-1/2 -top-2 px-3 py-1.5 bg-black text-white text-[12px] font-semibold rounded-full whitespace-nowrap z-30 pointer-events-none shadow-xl"
                        style={{ willChange: "transform, opacity" }}
                      >
                        {tech.name}
                      </m.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Services List */}
        <div className="flex-1 flex flex-col gap-7 md:pt-4">
          {services.map((service, index) => (
            <m.div 
              key={index}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              className="flex items-center gap-4 group cursor-default"
              style={{ willChange: "transform, opacity" }}
            >
              <div 
                className="w-11 h-11 rounded-[24px] bg-black border border-black flex items-center justify-center text-white transition-all duration-300 group-hover:scale-105"
                style={{
                  boxShadow: `
                    inset 0px 2.5px 4px 1.5px rgba(255, 255, 255, 0.4),
                    0px 4px 6px -1px rgba(0, 0, 0, 0.3),
                    0px 10px 15px -3px rgba(0, 0, 0, 0.4),
                    0px 0px 0px 1px rgb(130, 130, 130)
                  `
                }}
              >
                <service.icon size={20} className="stroke-[2.5px]" />
              </div>
              <span className="text-[20px] sm:text-[22px] font-medium text-black tracking-[-0.03em] group-hover:translate-x-1 transition-transform duration-300 flex items-center gap-3">
                {service.label}
                {service.label === '3D Design' && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#828282]" />
                )}
              </span>
            </m.div>
          ))}
        </div>

      </div>

    </section>
  );
};


export default ServicesSection;


