import { m } from 'framer-motion';
import AnimatedText from './AnimatedText';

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
        <div className="flex flex-col md:flex-row gap-4 md:gap-6 h-auto md:h-[400px] lg:h-[500px]">
          {/* Main Video (Landscape) - 70% */}
          <m.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-full md:w-[70%] h-[300px] md:h-full rounded-[24px] overflow-hidden border border-[#DEDEDE] shadow-xl bg-black"
          >
            <iframe
              src="https://www.youtube.com/embed/_aQhj3cnzPc"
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
              src="https://www.youtube.com/embed/1SavEl_qSD0"
              title="Work Experience Short"
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </m.div>
        </div>
      </div>
    </section>
  );
};

export default WorkExperienceSection;
