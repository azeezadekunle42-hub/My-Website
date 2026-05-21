import { m, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Zap, Palette, Laptop, FileText, Film, Box, Layout, ArrowUpRight, MapPin, Cpu, Share2, Mail, Target } from 'lucide-react';

const techStack = [
  { name: 'Gohighlevel', image: 'https://d1yei2z3i6k35z.cloudfront.net/thumb_150/69d3edd1171e15.34700345_1.png' },
  { name: 'Antigravity', image: 'https://d1yei2z3i6k35z.cloudfront.net/thumb_150/69d3eddcdca105.52811750_2.png' },
  { name: 'ChatGPT', image: 'https://d1yei2z3i6k35z.cloudfront.net/thumb_150/69d3ede2a9d863.71907008_3.png' },
  { name: 'Systeme.io', image: 'https://d1yei2z3i6k35z.cloudfront.net/2242321/69fb345c09e592.88550966_azeezadekunleSysteme.ioexpert.svg' },
  { name: 'Github', image: 'https://d1yei2z3i6k35z.cloudfront.net/thumb_150/69d3ededaaded9.43494729_5.png' },
  { name: 'Canva', image: 'https://d1yei2z3i6k35z.cloudfront.net/thumb_150/69d3edf1a69da9.15503438_6.png' },
  { name: 'Kajabi', image: 'https://d1yei2z3i6k35z.cloudfront.net/thumb_150/69d3edf5d602d3.11330669_7.png' }
];

const services = [
  { icon: Target, label: 'Website & Sales Funnels' },
  { icon: MapPin, label: 'GMB Optimization' },
  { icon: Cpu, label: 'Ai Web Apps' },
  { icon: FileText, label: 'Landing Pages' },
  { icon: Share2, label: 'Meta & TikTok Ads' },
  { icon: Box, label: '3D Design' },
  { icon: Mail, label: 'Professional Email' },
];

const ServicesSection = () => {
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);

  return (
    <section className="relative w-full py-16 md:py-24 bg-white border-t border-[#dedede] z-10 overflow-hidden">
      <div className="max-w-[1080px] mx-auto px-4 sm:px-12 md:px-11 flex flex-col md:flex-row items-start gap-16 md:gap-24 relative">
        
        {/* Left Column: Heading & Techstack */}
        <div className="flex-1 lg:flex-[1.5] flex flex-col gap-16 md:mt-24 mt-0">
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
                    <img 
                      src={tech.image} 
                      alt={tech.name}
                      className="w-8 h-8 object-contain opacity-100 group-hover:scale-110 transition-transform duration-300"
                      loading="lazy"
                      decoding="async"
                    />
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


