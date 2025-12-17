const logos = [
  'Logoipsum University',
  'NexaTech',
  'Logoipsum Foundation',
  'Logoipsum Academy',
  'Quantum Labs',
  'Digital Ventures',
  'Logoipsum Institute',
  'TechCorp'
];

const LogoSlider = () => {
  return (
    <section className="relative bg-background py-16 px-6 border-t border-border overflow-hidden z-10">
      <div className="mx-auto max-w-[80%]">
        <p className="text-center text-muted-foreground text-sm font-medium mb-8 uppercase tracking-wider">
          Trusted by leading brands
        </p>
        
        <div className="relative overflow-hidden">
          {/* Left Blur Gradient */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          
          {/* Right Blur Gradient */}
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
          
          {/* Scrolling Logos */}
          <div className="flex items-center gap-16 animate-slide py-2" style={{ width: 'max-content' }}>
            {/* First set */}
            {logos.map((logo, idx) => (
              <div key={`logo-1-${idx}`} className="flex items-center justify-center min-w-[200px]">
                <div className="text-xl font-semibold text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap cursor-default">
                  {logo}
                </div>
              </div>
            ))}
            {/* Duplicate set for seamless loop */}
            {logos.map((logo, idx) => (
              <div key={`logo-2-${idx}`} className="flex items-center justify-center min-w-[200px]">
                <div className="text-xl font-semibold text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap cursor-default">
                  {logo}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LogoSlider;
