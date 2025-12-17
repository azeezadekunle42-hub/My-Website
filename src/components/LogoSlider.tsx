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
    <section className="relative bg-background py-8 px-6 border-t border-border overflow-hidden z-10">
      <div className="mx-auto max-w-[80%]">
        <div className="relative overflow-hidden">
          {/* Left Blur Gradient */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          
          {/* Right Blur Gradient */}
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
          
          {/* Scrolling Content */}
          <div className="flex items-center gap-16 animate-slide py-2" style={{ width: 'max-content' }}>
            {/* First set with avatars */}
            <div className="flex items-center gap-4 min-w-fit">
              <div className="flex -space-x-2">
                {[1,2,3,4,5].map(i => (
                  <div 
                    key={i} 
                    className="w-8 h-8 rounded-full bg-gradient-to-br from-muted-foreground/30 to-muted-foreground/50 border-2 border-background"
                    style={{
                      backgroundImage: `url(https://i.pravatar.cc/40?img=${i + 10})`,
                      backgroundSize: 'cover'
                    }}
                  />
                ))}
              </div>
              <div className="flex items-center gap-1">
                {[1,2,3,4,5].map(i => (
                  <Star key={i} className="w-3.5 h-3.5 fill-foreground text-foreground" />
                ))}
              </div>
              <span className="text-xs font-medium text-muted-foreground whitespace-nowrap">99+ Happy clients</span>
            </div>

            {/* Logos */}
            {logos.map((logo, idx) => (
              <div key={`logo-1-${idx}`} className="flex items-center justify-center min-w-[150px]">
                <div className="text-lg font-semibold text-muted-foreground/50 hover:text-muted-foreground transition-colors whitespace-nowrap cursor-default">
                  {logo}
                </div>
              </div>
            ))}
            
            {/* Duplicate set for seamless loop */}
            <div className="flex items-center gap-4 min-w-fit">
              <div className="flex -space-x-2">
                {[1,2,3,4,5].map(i => (
                  <div 
                    key={i} 
                    className="w-8 h-8 rounded-full bg-gradient-to-br from-muted-foreground/30 to-muted-foreground/50 border-2 border-background"
                    style={{
                      backgroundImage: `url(https://i.pravatar.cc/40?img=${i + 10})`,
                      backgroundSize: 'cover'
                    }}
                  />
                ))}
              </div>
              <div className="flex items-center gap-1">
                {[1,2,3,4,5].map(i => (
                  <Star key={i} className="w-3.5 h-3.5 fill-foreground text-foreground" />
                ))}
              </div>
              <span className="text-xs font-medium text-muted-foreground whitespace-nowrap">99+ Happy clients</span>
            </div>

            {logos.map((logo, idx) => (
              <div key={`logo-2-${idx}`} className="flex items-center justify-center min-w-[150px]">
                <div className="text-lg font-semibold text-muted-foreground/50 hover:text-muted-foreground transition-colors whitespace-nowrap cursor-default">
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