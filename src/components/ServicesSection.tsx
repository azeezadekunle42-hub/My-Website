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
    { name: 'WordPress', icon: 'wordpress' },
    { name: 'Wix', icon: 'wix' },
    { name: 'Shopify', icon: 'shopify' },
    { name: 'Webflow', icon: 'webflow' },
    { name: 'Framer', icon: 'framer' },
    { name: 'Squarespace', icon: 'squarespace' },
    { name: 'React', icon: 'react' },
  ];

  const renderIcon = (iconName: string) => {
    const iconSize = 20;
    switch (iconName) {
      case 'wordpress':
        return (
          <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="currentColor">
            <path d="M21.469 6.825c.84 1.537.84 3.587 0 5.124-.84 1.537-2.305 2.469-3.969 2.469-1.664 0-3.129-.932-3.969-2.469-.84-1.537-.84-3.587 0-5.124.84-1.537 2.305-2.469 3.969-2.469 1.664 0 3.129.932 3.969 2.469zm-3.813 1.536c-.28 0-.533.093-.747.28-.214.187-.347.44-.4.747-.053.307-.027.613.08.92.107.307.28.56.52.76.24.2.533.32.853.36.32.04.653 0 .96-.12.307-.12.56-.32.747-.6.187-.28.28-.6.28-.96 0-.36-.093-.68-.28-.96-.187-.28-.44-.48-.747-.6-.307-.12-.64-.16-.96-.12-.32.04-.613.16-.853.36-.24.2-.413.453-.52.76-.107.307-.133.613-.08.92.053.307.186.56.4.747.214.187.467.28.747.28zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2.15 5.78l-1.75 4.9c-.1.28-.05.6.13.84.18.24.48.38.8.38h.35l1.75-4.9c.1-.28.05-.6-.13-.84-.18-.24-.48-.38-.8-.38h-.35zm4.3 0l-1.75 4.9c-.1.28-.05.6.13.84.18.24.48.38.8.38h.35l1.75-4.9c.1-.28.05-.6-.13-.84-.18-.24-.48-.38-.8-.38h-.35z"/>
          </svg>
        );
      case 'wix':
        return (
          <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
        );
      case 'shopify':
        return (
          <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="currentColor">
            <path d="M15.637 17.027c-.23-.133-.546-.2-.947-.2-.403 0-.717.067-.947.2-.23.133-.345.333-.345.6 0 .267.115.467.345.6.23.133.544.2.947.2.401 0 .717-.067.947-.2.23-.133.345-.333.345-.6 0-.267-.115-.467-.345-.6zm-4.69-1.733c-.23-.133-.544-.2-.947-.2-.403 0-.717.067-.947.2-.23.133-.345.333-.345.6 0 .267.115.467.345.6.23.133.544.2.947.2.403 0 .717-.067.947-.2.23-.133.345-.333.345-.6 0-.267-.115-.467-.345-.6zM20.52 4.4L5.733 1.067c-.267-.067-.533 0-.8.2L2.4 2.667c-.267.133-.4.4-.4.733v13.333c0 .4.267.733.667.867l14.8 3.333c.133 0 .267.067.4.067.133 0 .267 0 .4-.067l2.533-1.4c.267-.133.4-.4.4-.733V5.267c0-.4-.267-.733-.667-.867zM19.2 18.4L5.2 15.2V5.6l14 3.2v9.6z"/>
          </svg>
        );
      case 'webflow':
        return (
          <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.802 8.56s-1.946 6.103-2.105 6.607c-.159.504-.37 1.205-1.196 1.205-.746 0-1.205-.39-1.843-1.205-.638-.815-1.305-1.946-1.305-1.946s.638-.39 1.305-.815c.667-.425 1.205-.638 1.205-.638.39-.39.39-1.205 0-1.595-.39-.39-1.205-.39-1.595 0-.39.39-1.205 1.205-1.595 1.595-.39.39-.815.638-1.205.815-.39.177-.815.39-1.205.638 0 0 .638-1.595 1.205-2.42.567-.825 1.205-1.205 1.595-1.595.39-.39 1.205-.39 1.595 0 .39.39.39 1.205 0 1.595-.39.39-1.205 1.205-1.595 1.595-.39.39-.815.638-1.205.815-.39.177-.815.39-1.205.638 0 0 .638-1.595 1.205-2.42.567-.825 1.205-1.205 1.595-1.595.39-.39 1.205-.39 1.595 0 .39.39.39 1.205 0 1.595-.39.39-1.205 1.205-1.595 1.595-.39.39-.815.638-1.205.815-.39.177-.815.39-1.205.638 0 0 .638-1.595 1.205-2.42.567-.825 1.205-1.205 1.595-1.595.39-.39 1.205-.39 1.595 0 .39.39.39 1.205 0 1.595z"/>
          </svg>
        );
      case 'framer':
        return (
          <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="currentColor">
            <path d="M4 0h16v8H4V0zm0 8h16l-8 8-8-8z"/>
          </svg>
        );
      case 'squarespace':
        return (
          <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="currentColor">
            <path d="M7.98 19.635L4.357 16.01l3.623-3.623 3.623 3.623-3.623 3.623zm4.04 0L8.397 16.01l3.623-3.623L15.643 16.01l-3.623 3.623zm4.04 0l-3.623-3.623 3.623-3.623 3.623 3.623-3.623 3.623zM7.98 15.643L4.357 12.02l3.623-3.623 3.623 3.623-3.623 3.623zm4.04 0L8.397 12.02l3.623-3.623L15.643 12.02l-3.623 3.623zm4.04 0l-3.623-3.623 3.623-3.623 3.623 3.623-3.623 3.623zM7.98 11.651L4.357 8.028l3.623-3.623 3.623 3.623-3.623 3.623zm4.04 0L8.397 8.028l3.623-3.623L15.643 8.028l-3.623 3.623zm4.04 0l-3.623-3.623 3.623-3.623 3.623 3.623-3.623 3.623z"/>
          </svg>
        );
      case 'react':
        return (
          <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="currentColor">
            <circle cx="12" cy="12" r="2" fill="currentColor"/>
            <ellipse cx="12" cy="12" rx="11" ry="4.2" fill="none" stroke="currentColor" strokeWidth="1"/>
            <ellipse cx="12" cy="12" rx="11" ry="4.2" fill="none" stroke="currentColor" strokeWidth="1" transform="rotate(60 12 12)"/>
            <ellipse cx="12" cy="12" rx="11" ry="4.2" fill="none" stroke="currentColor" strokeWidth="1" transform="rotate(-60 12 12)"/>
          </svg>
        );
      default:
        return null;
    }
  };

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
                  className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-white flex items-center justify-center text-foreground shadow-[0_6px_18px_rgba(0,0,0,0.12)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.18)] hover:-translate-y-0.5 transition-all duration-200 cursor-default"
                  title={tech.name}
                >
                  {renderIcon(tech.icon)}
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
