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
    <section className="relative bg-background py-10 sm:py-16 overflow-hidden z-10 border-y border-gray-100">
      <div className="w-full px-8 sm:px-12 md:px-16 lg:px-20">
        <div className="flex flex-col sm:flex-row items-center gap-8 sm:gap-12">
          {/* Static Client Section - Side Aligned on Desktop */}
          <div className="flex items-center gap-2 sm:gap-4 shrink-0 z-20 bg-background pr-4">
            <div className="flex -space-x-2 sm:-space-x-3">
              {[1, 2, 3, 4, 5].map(i => (
                <div
                  key={i}
                  className="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 rounded-full bg-gray-200 border-2 border-background"
                  style={{
                    backgroundImage: `url(https://i.pravatar.cc/100?img=${i + 15})`,
                    backgroundSize: 'cover'
                  }}
                />
              ))}
            </div>
            <div className="flex flex-col ml-1">
              <div className="flex items-center gap-0.5 mb-0.5" >
                {[1, 2, 3, 4, 5].map(i => (
                  <Star key={i} className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-gray-900 text-gray-900" />
                ))}
              </div>
              <span className="text-[11px] sm:text-xs font-bold text-gray-900 whitespace-nowrap">99+ Happy clients</span>
            </div>
          </div>

          {/* Sliding Logos Section */}
          <div className="relative overflow-hidden flex-1 w-full">
            {/* Left Blur Gradient */}
            <div className="absolute left-0 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-r from-background via-background/40 to-transparent z-10 pointer-events-none" />

            {/* Right Blur Gradient */}
            <div className="absolute right-0 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-l from-background via-background/40 to-transparent z-10 pointer-events-none" />

            {/* Scrolling Content */}
            <div className="flex items-center gap-12 sm:gap-16 animate-slide py-1 sm:py-2" style={{ width: 'max-content' }}>
              {logos.concat(logos).map((logo, idx) => (
                <div key={`logo-${idx}`} className="flex items-center justify-center min-w-[120px] sm:min-w-[150px]">
                  <div className="text-lg sm:text-xl md:text-2xl font-bold text-gray-950/40 hover:text-gray-950 transition-all duration-300 whitespace-nowrap cursor-default">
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