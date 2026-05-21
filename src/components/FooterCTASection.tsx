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
      </div>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/smartdigitalidea',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-[14px] h-[14px] fill-black flex-shrink-0">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/smartdigitalidea',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-[14px] h-[14px] fill-black flex-shrink-0">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/2348132997015',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-[14px] h-[14px] fill-black flex-shrink-0">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/@smartdigitalidea',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-[14px] h-[14px] fill-black flex-shrink-0">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    label: 'Email',
    href: 'mailto:Skydigital4u@gmail.com',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-[14px] h-[14px] fill-black flex-shrink-0">
        <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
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
                href="mailto:Skydigital4u@gmail.com"
                className="text-[18px] font-medium tracking-[-0.02em] leading-[140%] text-white hover:text-[#828282] transition-colors no-underline"
              >
                Skydigital4u@gmail.com
              </a>
            </div>

            {/* Call Me */}
            <div className="flex flex-col gap-2">
              <p className="text-[14px] font-semibold text-[#828282] leading-none">Chat Me</p>
              <a
                href="/contact"
                className="text-[18px] font-medium tracking-[-0.02em] leading-[140%] text-white hover:text-[#828282] transition-colors no-underline"
              >
                Book Now
              </a>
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
            © {new Date().getFullYear()} Azeez Adekunle
          </p>
        </div>
      </div>

      {/* ── LARGE WATERMARK TEXT ── */}
      <div
        className="relative z-0 w-full pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
        style={{ marginTop: '0px', marginBottom: '-40px' }}
      >
        <div 
          className="flex justify-center items-center w-full font-black tracking-[-0.05em] leading-[0.8] text-white whitespace-nowrap opacity-100"
          style={{
            fontSize: 'clamp(100px, 28vw, 500px)',
          }}
        >
          {/* Centering wrapper with precise spacing */}
          <span className="inline-block transform-cpu pt-10">KUNLE</span>
        </div>
      </div>

      {/* Bottom mobile nav spacer */}
      <div className="h-10 md:h-0" />
    </footer>
  );
};

export default FooterCTASection;
