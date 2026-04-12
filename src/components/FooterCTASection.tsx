import { useState, useEffect } from 'react';
import { motion as m, AnimatePresence } from 'framer-motion';
import AnimatedText from './AnimatedText';

const cyclingWords = ['design', 'build', 'create'];

const socialLinks = [
  {
    label: 'TikTok',
    href: 'https://www.tiktok.com/@smartdigitalidea',
    icon: (
      <div className="flex items-center gap-1.5 px-2">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-[14px] h-[14px] fill-black flex-shrink-0">
          <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.9-.32-1.9-.23-2.71.32-.86.62-1.33 1.66-1.3 2.72.01 1.05.7 2.05 1.67 2.48.96.44 2.12.35 2.99-.24.77-.55 1.22-1.48 1.23-2.43-.02-3.89-.04-7.78-.04-11.67z" />
        </svg>
        <span className="text-[10px] font-bold text-black whitespace-nowrap">2k+</span>
      </div>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/smartdigitalidea',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" className="w-[14px] h-[14px] fill-black flex-shrink-0">
        <path d="M216,24H40A16,16,0,0,0,24,40V216a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V40A16,16,0,0,0,216,24ZM96,176a8,8,0,0,1-16,0V112a8,8,0,0,1,16,0ZM88,96a12,12,0,1,1,12-12A12,12,0,0,1,88,96Zm96,80a8,8,0,0,1-16,0V140a20,20,0,0,0-40,0v36a8,8,0,0,1-16,0V112a8,8,0,0,1,15.79-1.78A36,36,0,0,1,184,140Z" />
      </svg>
    ),
  },
  {
    label: 'Dribbble',
    href: 'https://dribbble.com/smartdigitalidea',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" className="w-[14px] h-[14px] fill-black flex-shrink-0">
        <path d="M93.27,36.86a4,4,0,0,1,.82-7.19,103.94,103.94,0,0,1,88.66,9.95,4,4,0,0,1,1,5.87,153.32,153.32,0,0,1-41.89,37A169.43,169.43,0,0,0,93.27,36.86ZM127.58,90a153,153,0,0,0-56-46.91,3.94,3.94,0,0,0-4,.33,104.41,104.41,0,0,0-38.34,52,4,4,0,0,0,3,5.16A152.34,152.34,0,0,0,64,104,151,151,0,0,0,127.58,90Zm103.8,26.69A103.81,103.81,0,0,0,202.19,55.2a4,4,0,0,0-6,.34,169.15,169.15,0,0,1-45.69,40.4,167.73,167.73,0,0,1,13.55,29.9A167.64,167.64,0,0,1,208,120,169.35,169.35,0,0,1,227,121.07,4,4,0,0,0,231.38,116.72Zm-62.91,24.5a167.7,167.7,0,0,1,4.45,38.47,168,168,0,0,1-4.11,36.85A4,4,0,0,0,174.5,221a104.25,104.25,0,0,0,56.57-79.25,4,4,0,0,0-3.49-4.49,152.44,152.44,0,0,0-59.11,4Zm-19.64-10.45a151.76,151.76,0,0,0-12.39-27.21A167,167,0,0,1,64,120a168.4,168.4,0,0,1-34.88-3.65,4,4,0,0,0-4.81,3.56q-.31,4-.32,8.09a103.72,103.72,0,0,0,33,75.91,4,4,0,0,0,6.15-.92A169,169,0,0,1,148.83,130.77ZM75.69,213.25a4,4,0,0,0,1.52,5.48,103.88,103.88,0,0,0,68.85,11.69,3.93,3.93,0,0,0,3.06-2.65,152.6,152.6,0,0,0,7.8-48.08,151.3,151.3,0,0,0-3.74-33.46A152.94,152.94,0,0,0,75.69,213.25Z" />
      </svg>
    ),
  },
  {
    label: 'Behance',
    href: 'https://www.behance.net/smartdigitalidea',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" className="w-[14px] h-[14px] fill-black flex-shrink-0">
        <path d="M92,120H64V96H92a12,12,0,0,1,0,24Zm4,16H64v32H96a16,16,0,0,0,0-32Zm80-16a24,24,0,0,0-22.62,16h45.24A24,24,0,0,0,176,120Zm64-64V200a16,16,0,0,1-16,16H32a16,16,0,0,1-16-16V56A16,16,0,0,1,32,40H224A16,16,0,0,1,240,56ZM144,88a8,8,0,0,0,8,8h48a8,8,0,0,0,0-16H152A8,8,0,0,0,144,88Zm-16,64a32,32,0,0,0-14.13-26.53A28,28,0,0,0,92,80H56a8,8,0,0,0-8,8v88a8,8,0,0,0,8,8H96A32,32,0,0,0,128,152Zm88-8a40,40,0,1,0-13.54,30,8,8,0,0,0-10.59-12,24,24,0,0,1-38.49-10H208A8,8,0,0,0,216,144Z" />
      </svg>
    ),
  },
  {
    label: 'Threads',
    href: 'https://www.threads.net/@smartdigitalidea',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" className="w-[14px] h-[14px] fill-black flex-shrink-0">
        <path d="M138.62,128a53.54,53.54,0,0,1,13.1,1.63c-.57,8.21-3.34,15-8.11,19.61A23.89,23.89,0,0,1,127,156c-11.87,0-15-7.58-15-12.07C112,133,125.8,128,138.62,128ZM224,128c0,65.12-35.89,104-96,104S32,193.12,32,128,67.89,24,128,24,224,62.88,224,128ZM72,128c0-43.07,18.32-64,56-64,26.34,0,43,10.08,50.81,30.83a8,8,0,0,0,15-5.66C180.9,55.14,150.9,48,128,48c-26.1,0-45.52,8.7-57.72,25.86C60.8,87.19,56,105.4,56,128s4.8,40.81,14.28,54.14C82.48,199.3,101.9,208,128,208c24.45,0,39.82-8.8,48.41-16.18,10.76-9.25,17.19-21.89,17.19-33.82,0-14.3-6.59-26.79-18.56-35.17a54.16,54.16,0,0,0-7.77-4.5c-2.09-14.65-10-25.75-22.34-31.07C130.43,81,112,83.93,101.21,94.19a8,8,0,0,0,11,11.62c5.43-5.14,16.79-8,26.4-3.85a20.05,20.05,0,0,1,10.77,10.92,68.89,68.89,0,0,0-10.76-.85C113.53,112,96,125.15,96,143.93c0,16.27,13,28.07,31,28.07a40,40,0,0,0,27.75-11.29c4.7-4.59,10.11-12.2,12.17-24A25.55,25.55,0,0,1,177.6,158c0,13.71-15.76,34-49.6,34C90.32,192,72,171.07,72,128Z" />
      </svg>
    ),
  },
];

const FooterCTASection = () => {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % cyclingWords.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer
      className="relative w-full overflow-hidden border-t border-[#DEDEDE]"
      style={{ backgroundColor: 'rgb(0,0,0)' }}
    >
      {/* Main inner container */}
      <div className="relative z-10 mx-auto w-full max-w-[1080px] px-6 md:px-11 pt-24 pb-0 flex flex-col gap-16">

        {/* ── TOP SECTION ── */}
        <div className="flex flex-col gap-12 pb-6 border-b border-[#828282]">

          {/* Animated heading */}
          <div className="w-full">
            {/* "Lets design" row */}
            <div className="flex items-baseline gap-3 flex-wrap">
              <AnimatedText
                as="p"
                text="Lets"
                className="font-medium tracking-[-0.03em] leading-[95%] text-white"
                style={{ fontSize: 'clamp(48px, 7vw, 72px)' }}
                mode="word"
              />
              {/* Cycling word */}
              <div className="relative overflow-hidden" style={{ height: 'clamp(60px, 9vw, 92px)' }}>
                <AnimatePresence mode="wait">
                  <m.p
                    key={cyclingWords[wordIndex]}
                    initial={{ opacity: 0, filter: 'blur(8px)', y: 10 }}
                    animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                    exit={{ opacity: 0, filter: 'blur(8px)', y: -10 }}
                    transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                    className="font-medium tracking-[-0.03em] leading-[95%] text-white whitespace-nowrap will-change-transform"
                    style={{ fontSize: 'clamp(48px, 7vw, 72px)' }}
                  >
                    {cyclingWords[wordIndex]}
                  </m.p>
                </AnimatePresence>
              </div>
            </div>
            {/* "incredible work together." */}
            <AnimatedText
              as="p"
              text="incredible work together."
              className="font-medium tracking-[-0.03em] leading-[95%] mt-1 whitespace-nowrap"
              style={{ fontSize: 'clamp(28px, 7vw, 72px)', color: 'rgb(130,130,130)' }}
              mode="word"
              delay={0.4}
            />
          </div>

          {/* Info columns: Email | Call Me | Social */}
          <div className="flex flex-wrap gap-10 justify-between">
            {/* Email */}
            <div className="flex flex-col gap-2">
              <p className="text-[14px] font-semibold text-[#828282] leading-none">Email</p>
              <a
                href="mailto:contact@smartdigitalidea.com"
                className="text-[18px] font-medium tracking-[-0.02em] leading-[140%] text-white hover:text-[#828282] transition-colors no-underline"
              >
                contact@smartdigitalidea.com
              </a>
            </div>

            {/* Call Me */}
            <div className="flex flex-col gap-2">
              <p className="text-[14px] font-semibold text-[#828282] leading-none">Call Me</p>
              <a
                href="https://cal.com/smartdigitalidea/call"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[18px] font-medium tracking-[-0.02em] leading-[140%] text-white hover:text-[#828282] transition-colors no-underline"
              >
                Book Now
              </a>
            </div>

            {/* Social */}
            <div className="flex flex-col gap-4">
              <p className="text-[14px] font-semibold text-[#828282] leading-none">Social</p>
              <div className="flex items-center gap-1.5 flex-wrap">
                {socialLinks.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex items-center justify-center min-w-[32px] w-auto h-8 rounded-[24px] bg-white hover:bg-white/80 transition-colors"
                    style={{ backdropFilter: 'blur(10px)' }}
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── BOTTOM BAR ── */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 pb-8">
          {/* Left: location + legal links */}
          <div className="flex flex-wrap items-center gap-6">
            <p className="text-[12px] font-semibold text-white leading-none whitespace-nowrap">
              Based in West Africa
            </p>
            <div className="flex items-center gap-3">
              <a href="/terms" className="text-[12px] font-semibold text-white hover:text-[#828282] transition-colors no-underline whitespace-nowrap">
                Terms of service
              </a>
              <a href="/privacy-policy" className="text-[12px] font-semibold text-white hover:text-[#828282] transition-colors no-underline whitespace-nowrap">
                Privacy Policy
              </a>
            </div>
          </div>

          {/* Right: copyright */}
          <p className="text-[12px] font-semibold whitespace-nowrap" style={{ color: 'rgb(184,184,184)' }}>
            © 2026 Smart Digital Idea
          </p>
        </div>
      </div>

      {/* ── LARGE WATERMARK TEXT ── */}
      <div
        className="relative z-0 mx-auto w-full max-w-[1080px] px-6 md:px-11 pointer-events-none select-none"
        aria-hidden="true"
        style={{ marginTop: '0px', marginBottom: '-60px' }}
      >
        <div 
          className="flex justify-between items-center w-full font-black tracking-tighter md:tracking-tight leading-none text-white whitespace-nowrap opacity-100"
          style={{
            fontSize: 'clamp(100px, 25vw, 380px)',
          }}
        >
          <span>L</span>
          <span>E</span>
          <span>K</span>
          <span>A</span>
          <span>N</span>
        </div>
      </div>

      {/* Bottom mobile nav spacer */}
      <div className="h-10 md:h-0" />
    </footer>
  );
};

export default FooterCTASection;
