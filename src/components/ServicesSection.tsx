import { Monitor, Layout, Globe, FileText, Video, Palette } from 'lucide-react';

const services = [
  { icon: Monitor, label: 'Framer Development' },
  { icon: Layout, label: 'Brand Design' },
  { icon: Globe, label: 'Web Apps' },
  { icon: FileText, label: 'Landing Pages' },
  { icon: Video, label: 'Motion Graphics' },
  { icon: Palette, label: '3D Design' },
];

const ServicesSection = () => {
  return (
    <section className="py-20 px-4 md:px-8 bg-secondary/50">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div>
            <p className="text-sm text-muted-foreground mb-2">Services</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight mb-6">
              Services that<br />
              <span className="text-foreground">supercharge your<br />business.</span>
            </h2>
            <p className="text-muted-foreground text-sm mb-4">Top 1% of talent</p>
            <div className="flex gap-2">
              <span className="text-2xl">★★★★★</span>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-3">
            {services.map((service, index) => (
              <div 
                key={index}
                className="flex items-center gap-2 bg-card border border-border rounded-full px-4 py-2.5 text-sm font-medium text-foreground hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer"
              >
                <service.icon className="w-4 h-4" />
                <span>{service.label}</span>
              </div>
            ))}
            <div className="flex items-center gap-2 bg-primary text-primary-foreground rounded-full px-4 py-2.5 text-sm font-medium">
              <Palette className="w-4 h-4" />
              <span>UI/UX Consultation</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
