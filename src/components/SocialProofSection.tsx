import { Star } from 'lucide-react';

const SocialProofSection = () => {
  return (
    <section className="relative bg-card py-16 px-6 border-y border-border z-10">
      <div className="mx-auto max-w-[80%]">
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
          {/* Avatars */}
          <div className="flex items-center">
            <div className="flex -space-x-3">
              {[
                'from-gradient-blue to-gradient-purple',
                'from-gradient-purple to-gradient-pink',
                'from-gradient-pink to-gradient-orange',
                'from-gradient-blue to-gradient-pink',
                'from-gradient-purple to-gradient-orange',
              ].map((gradient, i) => (
                <div 
                  key={i} 
                  className={`w-12 h-12 rounded-full bg-gradient-to-br ${gradient} border-3 border-card shadow-md`}
                  style={{ borderWidth: '3px' }}
                />
              ))}
            </div>
          </div>

          {/* Rating and Text */}
          <div className="text-center md:text-left">
            <div className="flex gap-1 mb-2 justify-center md:justify-start">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="w-5 h-5 fill-foreground text-foreground" />
              ))}
            </div>
            <p className="text-xl font-bold text-foreground">99+ Happy clients</p>
            <p className="text-muted-foreground text-sm mt-1">Trusted by industry leaders worldwide</p>
          </div>

          {/* Stats */}
          <div className="flex gap-12 mt-4 md:mt-0">
            <div className="text-center">
              <p className="text-3xl font-bold text-foreground">150+</p>
              <p className="text-sm text-muted-foreground">Projects</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-foreground">8+</p>
              <p className="text-sm text-muted-foreground">Years</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-foreground">100%</p>
              <p className="text-sm text-muted-foreground">Satisfaction</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProofSection;
