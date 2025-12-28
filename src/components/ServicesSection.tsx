import { Zap, Palette, Puzzle, FileText, Film, Box, Brain } from 'lucide-react';

const ServicesSection = () => {
  const services = [
    { icon: Zap, label: 'Framer Development' },
    { icon: Palette, label: 'Brand Design' },
    { icon: Puzzle, label: 'Web Apps' },
    { icon: FileText, label: 'Landing Pages' },
    { icon: Film, label: 'Motion Graphics' },
    { icon: Box, label: '3D Design' },
    { icon: Brain, label: 'UX / UI Consultation' },
  ];

  const techStack = [
    { label: 'F', title: 'Figma' },
    { label: '⚡', title: 'Framer' },
    { label: 'W', title: 'Webflow' },
    { label: 'R', title: 'React' },
    { label: '3D', title: '3D' },
    { label: 'UI', title: 'UI' },
    { label: 'AI', title: 'AI' },
  ];

  return (
    <section className="relative z-10 w-full py-12 sm:py-16 md:py-20 lg:py-24 xl:py-36 px-4 sm:px-6" style={{ backgroundColor: '#ffffff' }}>
      <div className="mx-auto max-w-full sm:max-w-[90%] md:max-w-[85%] lg:max-w-[80%]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 md:gap-16 lg:gap-24 items-center">
          {/* Left Side */}
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-tight mb-6 sm:mb-8 md:mb-10 text-foreground" style={{
              fontFamily: 'system-ui, -apple-system, sans-serif',
              lineHeight: '1.05'
            }}>
              <span className="text-muted-foreground">Services that</span>
              <br />
              <span className="text-muted-foreground">supercharge your</span>
              <br />
              <span className="text-foreground">business.</span>
            </h2>

            <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4">My tech stack</p>
            
            <div className="flex gap-2 sm:gap-3 flex-wrap">
              {techStack.map((tech, index) => (
                <div 
                  key={index}
                  className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-white flex items-center justify-center text-xs sm:text-sm font-medium text-foreground shadow-[0_6px_18px_rgba(0,0,0,0.12)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.18)] hover:-translate-y-0.5 transition-all duration-200 cursor-default"
                  title={tech.title}
                >
                  {tech.label}
                </div>
              ))}
            </div>
          </div>

          {/* Right Side */}
          <div>
            <ul className="space-y-4 sm:space-y-6">
              {services.map((service, index) => (
                <li key={index} className="flex items-center gap-3 sm:gap-4 text-base sm:text-lg md:text-xl font-medium text-foreground">
                  <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-foreground text-background flex items-center justify-center shadow-[0_8px_18px_rgba(0,0,0,0.25)] hover:shadow-[0_10px_24px_rgba(0,0,0,0.3)] hover:-translate-y-0.5 transition-all duration-200 flex-shrink-0">
                    <service.icon size={16} className="sm:w-[18px] sm:h-[18px]" />
                  </div>
                  {service.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
