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
    <section className="w-full py-24 lg:py-36 px-6 bg-background">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left Side */}
          <div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-medium leading-tight mb-10 text-foreground" style={{
              fontFamily: 'system-ui, -apple-system, sans-serif',
              lineHeight: '1.05'
            }}>
              <span className="text-muted-foreground">Services that</span>
              <br />
              <span className="text-muted-foreground">supercharge your</span>
              <br />
              <span className="text-foreground">business.</span>
            </h2>

            <p className="text-sm text-muted-foreground mb-4">My tech stack</p>
            
            <div className="flex gap-3 flex-wrap">
              {techStack.map((tech, index) => (
                <div 
                  key={index}
                  className="w-11 h-11 rounded-xl bg-card shadow-lg flex items-center justify-center text-sm font-medium text-foreground border border-border"
                  title={tech.title}
                >
                  {tech.label}
                </div>
              ))}
            </div>
          </div>

          {/* Right Side */}
          <div>
            <ul className="space-y-6">
              {services.map((service, index) => (
                <li key={index} className="flex items-center gap-4 text-lg md:text-xl font-medium text-foreground">
                  <div className="w-11 h-11 rounded-full bg-foreground text-background flex items-center justify-center shadow-lg">
                    <service.icon size={18} />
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
