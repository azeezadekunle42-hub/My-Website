import React, { useState, useEffect } from 'react';

const FooterCTASection = () => {
  const [wordIndex, setWordIndex] = useState(0);
  const words = ['create', 'build', 'design'];

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % words.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [words.length]);

  const socialLinks = [
    { icon: 'X', label: 'Twitter', count: '347' },
    { icon: 'in', label: 'LinkedIn' },
    { icon: 'dribbble', label: 'Dribbble' },
    { icon: 'mail', label: 'Email' },
    { icon: 'threads', label: 'Threads' }
  ];

  return (
    <footer className="relative bg-black text-white w-full overflow-hidden">
      {/* Inner Alignment Container */}
      <div className="mx-auto w-[96%] sm:w-[94%] md:w-[92%] lg:w-[88%] max-w-[1600px] border-l border-r border-white/5 relative z-10 px-6 sm:px-10 md:px-12 lg:px-16">

        {/* Main CTA Section */}
        <div className="pt-16 sm:pt-20 md:pt-24">
          {/* Animated Heading */}
          <div className="mb-12 sm:mb-16 md:mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-medium leading-[1.1] tracking-tight" style={{
              fontFamily: 'system-ui, -apple-system, sans-serif'
            }}>
              <span className="text-white">Lets </span>
              <span
                className="inline-block transition-all duration-700 ease-in-out relative text-white"
                style={{
                  filter: 'blur(0px)',
                  animation: 'blurPulse 2s ease-in-out infinite'
                }}
                key={wordIndex}
              >
                {words[wordIndex]}
              </span>
              <br />
              <span className="text-[#666666]">incredible work together.</span>
            </h2>
          </div>

          {/* Contact Info - Three Columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-16 mb-12 sm:mb-16 pb-10 sm:pb-12 border-b border-white/10">
            {/* Email */}
            <div>
              <p className="text-gray-500 text-[10px] sm:text-xs mb-2 uppercase tracking-[0.15em] font-medium">Email</p>
              <a href="mailto:contact@smartdigitalidea.com" className="text-base sm:text-lg font-medium hover:text-gray-300 transition-colors block break-all">
                contact@smartdigitalidea.com
              </a>
            </div>

            {/* Call to Action */}
            <div className="md:border-l md:border-white/10 md:pl-8 lg:pl-16">
              <p className="text-gray-500 text-[10px] sm:text-xs mb-2 uppercase tracking-[0.15em] font-medium">Call Me</p>
              <a href="https://cal.com/smartdigitalidea/call" target="_blank" rel="noopener noreferrer" className="text-base sm:text-lg font-semibold hover:text-gray-300 transition-colors block">
                Book Now
              </a>
            </div>

            {/* Social Links */}
            <div className="md:border-l md:border-white/10 md:pl-8 lg:pl-16">
              <p className="text-gray-500 text-[10px] sm:text-xs mb-3 uppercase tracking-[0.15em] font-medium">Social</p>
              <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
                {socialLinks.map((social, idx) => (
                  <button
                    key={idx}
                    className={`flex items-center justify-center bg-white text-black hover:bg-gray-200 transition-all hover:scale-105 font-medium ${social.icon === 'X' ? 'px-3 py-1.5 rounded-full gap-1.5' : 'w-8 h-8 rounded-full'
                      }`}
                  >
                    {social.icon === 'X' ? (
                      <>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                        </svg>
                        <span className="text-xs font-semibold">{social.count}</span>
                      </>
                    ) : (
                      <>
                        {social.icon === 'in' && (
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                          </svg>
                        )}
                        {social.icon === 'dribbble' && (
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 0C5.375 0 0 5.375 0 12s5.375 12 12 12 12-5.375 12-12S18.625 0 12 0zm8.5 6.5c1.438 1.75 2.312 3.938 2.438 6.313-2.563-.563-4.875-.563-6.875-.25.188-.438.313-.875.5-1.375 2.375-1 4.313-2.625 5.938-4.688zM12 2.063c2.188 0 4.188.75 5.813 2-1.5 1.875-3.25 3.375-5.438 4.313-1.313-2.375-2.75-4.5-4.375-6.313A9.863 9.863 0 0 1 12 2.063zm-6.5 1.375c1.563 1.75 3 3.875 4.313 6.188-2.563.813-5.313 1.188-8.188 1.188-.125 0-.25 0-.375-.063.375-2.938 1.813-5.5 4.25-7.313zM2.063 12v-.5c3.063 0 6-.438 8.75-1.313.313.625.625 1.313.875 2-3.375 1.063-6.125 3.125-8.25 6.125A9.934 9.934 0 0 1 2.063 12zm9.938 9.938c-2.25 0-4.313-.75-6-2 1.938-2.813 4.5-4.75 7.688-5.75.938 2.563 1.625 5.25 2.063 8.063a9.863 9.863 0 0 1-3.75-.313zm5.563-1.313c-.5-2.688-1.188-5.25-2.063-7.688 1.875-.313 3.938-.313 6.25.188a9.896 9.896 0 0 1-4.188 7.5z" />
                          </svg>
                        )}
                        {social.icon === 'mail' && (
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <rect x="2" y="4" width="20" height="16" rx="2" />
                            <path d="M22 7l-10 7L2 7" />
                          </svg>
                        )}
                        {social.icon === 'threads' && (
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 14.5c-.85 2.368-2.758 3.25-5.894 3.25-3.136 0-5.043-.882-5.894-3.25-.425-1.184-.425-2.816 0-4C7.957 8.132 9.864 7.25 13 7.25c3.136 0 5.043.882 5.894 3.25.425 1.184.425 2.816 0 4z" />
                          </svg>
                        )}
                      </>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs sm:text-sm pb-8 sm:pb-10">
            <div className="flex items-center gap-6 flex-wrap">
              <p className="text-gray-500 font-medium">Based in <span className="text-white">West Africa</span></p>
              <a href="#terms" className="text-gray-500 hover:text-white transition-colors">Terms of service</a>
              <a href="#privacy" className="text-gray-500 hover:text-white transition-colors">Privacy Policy</a>
            </div>
            <p className="text-gray-500 font-medium">© 2025 Rasheed Lekan</p>
          </div>
        </div>
      </div>

      {/* Big Name Background - Half-cut at bottom */}
      <div className="pointer-events-none w-full relative z-0 -mt-8">
        <h2 className="text-white font-black text-center whitespace-nowrap select-none tracking-tighter leading-none" style={{
          fontSize: 'clamp(120px, 28vw, 500px)',
          marginBottom: '-0.35em',
          opacity: '1',
          fontWeight: 900
        }}>
          LEKAN
        </h2>
      </div>

      <style>{`
        @keyframes blurPulse {
          0%, 100% { 
            filter: blur(0px);
            opacity: 1;
          }
          50% { 
            filter: blur(1px);
            opacity: 0.95;
          }
        }
      `}</style>
    </footer>
  );
};

export default FooterCTASection;
