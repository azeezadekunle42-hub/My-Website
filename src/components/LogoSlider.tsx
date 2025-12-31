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
    <section className="relative bg-background py-8 sm:py-12 overflow-hidden z-10 border-t border-gray-100">
      <div className="w-full px-8 sm:px-12 md:px-16 lg:px-20">
        <div className="flex flex-col gap-10 sm:gap-12">
          {/* Static Client Section - Top Aligned */}
          <div className="flex items-center gap-2 sm:gap-4 shrink-0 z-20">
            <div className="flex -space-x-2 sm:-space-x-3">
              {[1, 2, 3, 4, 5].map(i => (
                <div
                  key={i}
                  className="w-7 h-7 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full bg-gray-200 border-2 border-background"
                  style={{
                    backgroundImage: `url(https://i.pravatar.cc/100?img=${i + 15})`,
                    backgroundSize: 'cover'
                  }}
                />
              ))}
            </div>
            <div className="flex flex-col ml-1">
              <div className="flex items-center gap-0.5 mb-0.5">
                {[1, 2, 3, 4, 5].map(i => (
                  <Star key={i} className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-gray-900 text-gray-900" />
                ))}
              </div>
              <span className="text-[11px] sm:text-sm font-bold text-gray-900 whitespace-nowrap">99+ Happy clients</span>
            </div>
          </div>

          {/* Sliding Logos Section */}
          <div className="relative overflow-hidden w-full">
            {/* Left Blur Gradient */}
            <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-48 bg-gradient-to-r from-background via-background/80 to-transparent z-10 pointer-events-none" />

            {/* Right Blur Gradient */}
            <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-48 bg-gradient-to-l from-background via-background/80 to-transparent z-10 pointer-events-none" />

            {/* Scrolling Content */}
            <div className="flex items-center gap-12 sm:gap-20 md:gap-24 animate-slide py-4 sm:py-6" style={{ width: 'max-content' }}>
              {logos.concat(logos).map((logo, idx) => (
                <div key={`logo-${idx}`} className="flex items-center justify-center min-w-[160px] sm:min-w-[220px]">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900/10 hover:text-gray-900/30 transition-all duration-500 whitespace-nowrap cursor-default hover:scale-105 transform">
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