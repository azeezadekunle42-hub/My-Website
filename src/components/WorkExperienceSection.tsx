import { m } from 'framer-motion';
import AnimatedText from './AnimatedText';

const reviews = [
  "https://d1yei2z3i6k35z.cloudfront.net/2480677/69d7801a90c0e1.46404049_Screenshot2026-04-09at11.08.43AM.png",
  "https://d1yei2z3i6k35z.cloudfront.net/2480677/69d7805bbc5ee1.20252924_Screenshot2026-04-09at11.11.33AM.png",
  "https://d1yei2z3i6k35z.cloudfront.net/2480677/69d7884bca5bb1.63828552_Screenshot2026-04-09at12.05.12PM.png",
  "https://d1yei2z3i6k35z.cloudfront.net/2480677/69d78874c9aba5.92893904_Screenshot2026-04-09at12.05.49PM.png",
  "https://d1yei2z3i6k35z.cloudfront.net/2480677/69d78834648d14.11224005_Screenshot2026-04-09at12.04.53PM.png",
  "https://d1yei2z3i6k35z.cloudfront.net/2480677/69d780503c32e8.29088237_Screenshot2026-04-09at11.10.56AM.png",
  "https://d1yei2z3i6k35z.cloudfront.net/2480677/69d780449fe238.45039356_Screenshot2026-04-09at11.10.17AM.png",
  "https://d1yei2z3i6k35z.cloudfront.net/2480677/69d7800f2cedf5.50501611_Screenshot2026-04-09at11.08.27AM.png"
];

const WorkExperienceSection = () => {
  return (
    <section className="w-full py-16 md:py-24 bg-white border-b border-[#E5E7EB]">
      <div className="w-full px-4 sm:px-12 md:px-16 lg:px-20 mx-auto">
        <div className="mb-12 md:mb-16">
          <AnimatedText
            as="h2"
            text="What It’s Like Working With Us"
            className="text-[clamp(1.75rem,8.5vw,4rem)] sm:text-[54px] md:text-[64px] font-medium leading-[0.98] tracking-[-0.03em] mb-4 text-black"
            style={{ fontFamily: '"Switzer", sans-serif' }}
            mode="word"
          />
          <AnimatedText
            as="p"
            text="Hear from those who experienced The Real work with us."
            className="text-[clamp(1rem,4vw,1.25rem)] text-[#828282] max-w-2xl"
            mode="line"
            delay={0.4}
          />
        </div>

        {/* Videos Container */}
        <div className="flex flex-col md:flex-row gap-4 md:gap-6 mb-16 md:mb-24 h-auto md:h-[400px] lg:h-[500px]">
          {/* Main Video (Landscape) - 70% */}
          <m.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-full md:w-[70%] h-[300px] md:h-full rounded-[24px] overflow-hidden border border-[#DEDEDE] shadow-xl bg-black"
          >
            <iframe
              src="https://www.youtube.com/embed/TP8hBhAJqdM"
              title="Work Experience Video 1"
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </m.div>

          {/* Side Video (Portrait/Short) - 30% */}
          <m.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="w-full md:w-[30%] h-[500px] md:h-full rounded-[24px] overflow-hidden border border-[#DEDEDE] shadow-xl bg-black"
          >
            <iframe
              src="https://www.youtube.com/embed/XvMPLquVQmw"
              title="Work Experience Short"
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </m.div>
        </div>

        {/* Upwork Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
          {reviews.map((img, idx) => (
            <m.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-[32px] border border-[#E5E7EB] shadow-[0px_10px_30px_-10px_rgba(0,0,0,0.05)] p-6 md:p-8 flex flex-col gap-6 group hover:shadow-xl transition-all duration-500"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-[#F5F5F7] pb-4">
                <div className="flex items-center gap-3">
                  <img 
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Upwork-logo.svg/1280px-Upwork-logo.svg.png" 
                    className="h-[18px] md:h-[22px] object-contain" 
                    alt="Upwork"
                  />
                  <div className="hidden sm:flex items-center gap-2 text-[#A1A1AA] text-[11px] font-medium uppercase tracking-wider">
                    <span className="w-1 h-1 rounded-full bg-[#DEDEDE]" />
                    <span>Website Design</span>
                    <span className="w-1 h-1 rounded-full bg-[#DEDEDE]" />
                    <span>Sales Funnel</span>
                    <span className="w-1 h-1 rounded-full bg-[#DEDEDE]" />
                    <span>Strategy</span>
                  </div>
                </div>
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <svg key={i} className="w-3.5 h-3.5 fill-black" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
              </div>

              {/* Middle Image (The Review Screenshot) */}
              <div className="flex flex-col items-center justify-center flex-1 py-4">
                <div className="relative w-full rounded-xl overflow-hidden shadow-sm border border-[#F0F0F0] bg-white group-hover:shadow-md transition-shadow">
                  <img
                    src={img}
                    alt={`Upwork Review ${idx + 1}`}
                    className="w-full h-auto object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>

              {/* Text Under It */}
              <div className="flex flex-col gap-1 text-center border-t border-[#F5F5F7] pt-4">
                <p className="text-[13px] font-bold text-black uppercase tracking-tight" style={{ fontFamily: '"Outfit", sans-serif' }}>
                  Verifed 5.0 Star Project
                </p>
                <p className="text-[12px] text-[#71717A] font-medium">
                  Successful Collaboration on Upwork
                </p>
              </div>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkExperienceSection;
