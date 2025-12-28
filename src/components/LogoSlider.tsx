import { Star } from 'lucide-react';

const logos = [
  'Logoipsum',
  'Logoipsum',
  'Logoipsum University',
  'NexaTech',
  'Quantum Labs',
  'Digital Ventures',
];

const LogoSlider = () => {
  return (
    <section className="relative bg-background py-6 sm:py-8 px-4 sm:px-6 border-t border-border overflow-hidden z-10">
      <div className="mx-auto max-w-full sm:max-w-[90%] md:max-w-[85%] lg:max-w-[80%]">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 md:gap-8">
          {/* Static Client Section - Left Side */}
          <div className="flex items-center gap-2 sm:gap-3 md:gap-4 shrink-0 z-20 bg-background pr-2 sm:pr-4">
            <div className="flex -space-x-1.5 sm:-space-x-2">
              {[1,2,3,4,5].map(i => (
                <div 
                  key={i} 
                  className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 rounded-full bg-gradient-to-br from-muted-foreground/30 to-muted-foreground/50 border-2 border-background"
                  style={{
                    backgroundImage: `url(https://i.pravatar.cc/40?img=${i + 10})`,
                    backgroundSize: 'cover'
                  }}
                />
              ))}
            </div>
            <div className="flex items-center gap-0.5 sm:gap-1">
              {[1,2,3,4,5].map(i => (
                <Star key={i} className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-foreground text-foreground" />
              ))}
            </div>
            <span className="text-[10px] sm:text-xs font-medium text-muted-foreground whitespace-nowrap">99+ Happy clients</span>
          </div>

          {/* Sliding Logos Section */}
          <div className="relative overflow-hidden flex-1 w-full sm:w-auto">
            {/* Right Blur Gradient */}
            <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
            
            {/* Scrolling Content */}
            <div className="flex items-center gap-8 sm:gap-12 md:gap-16 animate-slide py-2" style={{ width: 'max-content' }}>
              {logos.map((logo, idx) => (
                <div key={`logo-1-${idx}`} className="flex items-center justify-center min-w-[120px] sm:min-w-[150px]">
                  <div className="text-sm sm:text-base md:text-lg font-semibold text-muted-foreground/50 hover:text-muted-foreground transition-colors whitespace-nowrap cursor-default">
                    {logo}
                  </div>
                </div>
              ))}
              
              {logos.map((logo, idx) => (
                <div key={`logo-2-${idx}`} className="flex items-center justify-center min-w-[120px] sm:min-w-[150px]">
                  <div className="text-sm sm:text-base md:text-lg font-semibold text-muted-foreground/50 hover:text-muted-foreground transition-colors whitespace-nowrap cursor-default">
                    {logo}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LogoSlider;