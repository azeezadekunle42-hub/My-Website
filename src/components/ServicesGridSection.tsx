import { m } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import AnimatedText from './AnimatedText';

const Card = ({ title, img, tag }: { title: string; img: string; tag: string }) => {
  return (
    <m.div
      className="group relative h-[380px] sm:h-[420px] md:h-[480px] lg:h-[500px] w-full rounded-[24px] overflow-hidden border border-black/5 shadow-sm"
      style={{ willChange: "transform, opacity" }}
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0 bg-black">
        <img 
          src={img} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-85 group-hover:opacity-65"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/20 to-transparent" />
      </div>

      {/* Floating Tag */}
      <div className="absolute top-6 right-6 z-20">
        <div className="bg-white/60 backdrop-blur-md border border-black/5 rounded-full px-3 py-1.5 flex items-center gap-2 shadow-sm">
          <div className="w-1.5 h-1.5 rounded-full bg-[#FF6B36] shadow-[0_0_8px_rgba(255,107,54,0.4)]" />
          <span className="text-[10px] uppercase tracking-widest font-bold text-black/80">{tag}</span>
        </div>
      </div>

      {/* Title Overlay */}
      <div className="absolute bottom-6 left-6 right-6 z-20">
        <div className="bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl p-5 flex items-center justify-between group-hover:bg-black/90 transition-colors duration-300 shadow-2xl">
          <h4 className="text-[20px] sm:text-[22px] font-semibold text-white tracking-tight">{title}</h4>
        </div>
      </div>
    </m.div>
  );
};

const ServicesGridSection = () => {
  return (
    <section id="services" className="relative w-full py-16 md:py-24 bg-white overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[40%] bg-[#FF6B36]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-12 md:px-16 flex flex-col items-center text-center">
        {/* Header Content */}
        <div className="max-w-[calc(100vw-80px)] flex flex-col items-center gap-8 mb-20 sm:mb-24 text-center">
          {/* Heading */}
          <div className="flex flex-col items-center">
            <AnimatedText
              as="h2"
              text="Services Built to Drive"
              className="text-[clamp(1.2rem,6.6vw,1.75rem)] sm:text-[54px] md:text-[68px] font-bold leading-[1.1] tracking-[-0.04em] text-black justify-center"
              mode="word"
            />
            <AnimatedText
              as="h2"
              text="Leads, Sales, and Growth"
              className="text-[clamp(1.2rem,6.6vw,1.75rem)] sm:text-[54px] md:text-[68px] font-bold leading-[1.1] tracking-[-0.04em] text-gray-400 justify-center"
              mode="word"
              delay={0.4}
            />
          </div>

          {/* Description */}
          <AnimatedText
            as="p"
            text="The same systems that run our business are the ones we implement for clients."
            className="text-[16px] sm:text-[18px] text-gray-500 max-w-none font-medium tracking-tight text-center"
            mode="line"
            delay={0.4}
          />
        </div>

        {/* Services Grid */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 lg:gap-8">
            <Card 
              title="Website Development" 
              img="https://d1yei2z3i6k35z.cloudfront.net/2242321/69fdb7c63b0a24.35502237_azeezadekunlewebdesignexpert3.png" 
              tag="Direct Response"
            />
            <Card 
              title="Automation" 
              img="https://d1yei2z3i6k35z.cloudfront.net/2242321/69fdb8555c7a73.48876837_Capture1.PNG" 
              tag="Scalability"
            />
            <Card 
              title="SEO / Ranking" 
              img="https://d1yei2z3i6k35z.cloudfront.net/2242321/69fdbb5ace3d80.10756545_AzeezAdekunlewebsitedesignexpert2.png" 
              tag="Search Authority"
            />
            <Card 
              title="Sales Funnel" 
              img="https://d1yei2z3i6k35z.cloudfront.net/2242321/69fdbc7ca04152.57238097_azeezadekunlesalesfunnelexpert.PNG" 
              tag="Advanced Tech"
            />
        </div>
      </div>
    </section>
  );
};


export default ServicesGridSection;
