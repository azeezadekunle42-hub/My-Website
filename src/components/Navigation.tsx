import { useState, useEffect, useRef } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const lastScrollY = useRef(0);
  const isAnimating = useRef(false);

  const navLinks = [
    { href: '#work', label: 'Work' },
    { href: '#services', label: 'Services' },
    { href: '#pricing', label: 'Pricing' },
    { href: '/template', label: 'Shop', hasHover: true },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        // Scrolling down - collapse
        if (!isCollapsed) {
          setIsCollapsed(true);
        }
      } else if (currentScrollY < lastScrollY.current) {
        // Scrolling up - expand
        if (isCollapsed) {
          setIsCollapsed(false);
        }
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isCollapsed]);



  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full flex justify-center px-4 md:px-0 pointer-events-none">
      <AnimatePresence mode="wait">
        {!isMenuOpen ? (
          <m.div
            key="pill"
            layoutId="navigation-container"
            onClick={() => {
              if (window.matchMedia('(min-width: 768px)').matches) {
                if (isCollapsed) setIsCollapsed(false);
              } else {
                setIsMenuOpen(true);
              }
            }}
            className={`bg-white/50 backdrop-blur-[5px] rounded-[32px] border border-[#D9D9D9] shadow-sm pointer-events-auto transition-all ${isCollapsed ? 'px-3 py-2 cursor-pointer' : 'px-3 py-3 md:cursor-default cursor-pointer'
              }`}
            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
            style={{ willChange: "transform, backdrop-filter" }}
          >
            <div className={`flex items-center gap-4 sm:gap-8 px-1 ${isCollapsed ? 'justify-start' : 'justify-between'
              }`}>
              <a href="/">
                <m.div
                  layoutId="nav-header"
                  className="flex items-center gap-3 flex-shrink-0 cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-full overflow-hidden border border-black/5 shadow-inner flex-shrink-0 aspect-square relative">
                    <m.img
                      layoutId="nav-avatar"
                      src="https://i.ibb.co/QvPkD3Td/Untitled-design-21.png"
                      alt="Smart Digital Idea"
                      className="absolute inset-0 w-full h-full object-cover rounded-full"
                      style={{ translateZ: 0 }}
                    />
                  </div>
                  <m.span
                    layoutId="nav-name"
                    className="font-semibold text-black overflow-hidden whitespace-nowrap text-[14px] tracking-tight max-w-[200px] opacity-100 ml-1"
                  >
                    Smart Digital Idea
                  </m.span>
                </m.div>
              </a>

              {/* Desktop Navigation */}
              <div
                className={`hidden md:flex items-center gap-8 overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1)] ${isCollapsed ? 'max-w-0 opacity-0' : 'max-w-[600px] opacity-100'
                  }`}
              >
                {navLinks.map((link, index) => (
                  <div key={link.href} className="relative group flex items-center">
                    <a
                      href={link.href}
                      onClick={(e) => e.stopPropagation()}
                      className={`text-black hover:text-[#6b7280] transition-all duration-300 font-semibold text-[14px] whitespace-nowrap flex items-center gap-1.5 ${!isCollapsed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[10px]'
                      }`}
                      style={{
                        transitionDelay: `${index * 50}ms`
                      }}
                    >
                      {link.label}
                      {link.hasHover && <ShoppingBag className="w-4 h-4 text-[#828282] group-hover:text-black transition-colors" />}
                    </a>
                    
                    {/* Shop Hover Card Wrapper */}
                    {link.hasHover && (
                      <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-300 z-50">
                        {/* Custom Card Styling based on user's Framer example */}
                        <div className="w-[230px] h-[250px] bg-[#f0f0f0] rounded-[10px] p-2 pb-[13px] flex flex-col items-center gap-3 shadow-[0px_20px_60px_10px_rgba(181,181,181,0.2)] relative">
                          {/* Image Box */}
                          <div className="w-full flex-1 relative rounded-[6px] overflow-hidden">
                            <img src="https://framerusercontent.com/images/VcKthoYagMSPVG0qdjqtHd6ohVM.gif" alt="gif" className="w-full h-full object-cover" />
                          </div>
                          {/* Center Icon Absolute overlap */}
                          <div className="absolute left-1/2 top-[55%] -translate-x-1/2 -translate-y-1/2 bg-white rounded-full p-1.5 shadow-md z-10 w-9 h-9 flex items-center justify-center">
                            <ShoppingBag className="w-5 h-5 text-black" strokeWidth={1.5} />
                          </div>
                          {/* Text Area */}
                          <div className="flex flex-col items-center mt-auto whitespace-pre">
                            <p className="font-bold text-[20px] leading-[25px] tracking-[-0.5px] text-[#292929]" style={{ fontFamily: "'Inter', sans-serif" }}>Kim Jong Un</p>
                            <p className="font-bold text-[20px] leading-[25px] tracking-[-0.5px] text-[#2d2d2d]" style={{ fontFamily: "'Inter', sans-serif" }}>Shop Coming Soon</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
                <a
                  href="#contact"
                  onClick={(e) => e.stopPropagation()}
                  className={`text-black font-semibold text-[14px] px-4 py-1.5 rounded-full border border-[#D9D9D9] bg-[#FAFAFA] hover:bg-muted transition-all duration-300 shadow-sm whitespace-nowrap ${!isCollapsed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[10px]'
                    }`}
                  style={{ transitionDelay: `${navLinks.length * 50}ms` }}
                >
                  Contact
                </a>
              </div>

              {/* Menu Trigger (Three Dots) - Visible on Mobile OR when Collapsed on Desktop */}
              <div
                className={`p-2 transition-all ${isCollapsed ? 'flex' : 'md:hidden'
                  }`}
              >
                <div className="flex items-center gap-1">
                  <div className="w-[6px] h-[6px] rounded-full bg-[#828282] animate-rope-dot-1" />
                  <div className="w-[6px] h-[6px] rounded-full bg-[#393939] animate-rope-dot-2" />
                  <div className="w-[6px] h-[6px] rounded-full bg-[#828282] animate-rope-dot-3" />
                </div>
              </div>
            </div>
          </m.div>
        ) : (
          /* Open Menu State */
          <>
            <m.div
              key="menu"
              layoutId="navigation-container"
              className="relative w-full max-w-[340px] bg-[rgb(43,43,43)] rounded-[32px] p-4 shadow-2xl border border-[rgb(222,222,222)]/20 pointer-events-auto z-10"
              transition={{ type: "spring", bounce: 0.25, duration: 0.6 }}
              style={{ 
                willChange: "transform, backdrop-filter, opacity",
                fontSize: '12px',
                fontFamily: 'sans-serif'
              }}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-4 px-2">
                <m.div
                   layoutId="nav-header"
                   className="flex items-center gap-2"
                >
                  <m.img
                    layoutId="nav-avatar"
                    src="https://i.ibb.co/QvPkD3Td/Untitled-design-21.png"
                    alt="Smart Digital Idea"
                    className="w-10 h-10 rounded-full object-cover border border-white/10"
                  />
                  <m.span
                    layoutId="nav-name"
                    className="font-bold text-[14px] text-white tracking-tight"
                  >
                    Smart Digital Idea
                  </m.span>
                </m.div>
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="relative w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors"
                  aria-label="Close menu"
                >
                  <div className="absolute w-4 h-[2px] bg-white rounded-full rotate-45 transform" />
                  <div className="absolute w-4 h-[2px] bg-white rounded-full -rotate-45 transform" />
                </button>
              </div>

              <m.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: 0.1, duration: 0.3 }}
                className="bg-[rgb(250,250,250)] rounded-[24px] p-2 flex flex-col gap-1 border border-[rgb(222,222,222)] shadow-[0_0.5px_0.5px_-0.9px_rgba(0,0,0,0.08),0_1.8px_1.8px_-1.8px_rgba(0,0,0,0.07),0_4.8px_4.8px_-2.8px_rgba(0,0,0,0.06),0_15px_15px_-3.7px_rgba(0,0,0,0.02)]"
                style={{ willChange: "transform, opacity" }}
              >
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-[14px] font-bold text-black py-3 px-4 rounded-[16px] hover:bg-black/5 transition-all text-left flex items-center justify-between group"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                    <div className="opacity-0 group-hover:opacity-30 transition-opacity">
                       <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                          <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                       </svg>
                    </div>
                  </a>
                ))}
              </m.div>

              <m.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ delay: 0.2, duration: 0.2 }}
                className="mt-4 pt-4 border-t border-white/5"
                style={{ willChange: "transform, opacity" }}
              >
                <a
                  href="#contact"
                  className="flex items-center justify-center w-full bg-white text-black font-bold py-3.5 rounded-[24px] shadow-lg hover:shadow-xl transition-all text-[14px] uppercase tracking-wider"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Contact
                </a>
              </m.div>
            </m.div>
          </>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes rope-dot-1 {
          0%, 100% { transform: translateY(0px); }
          25% { transform: translateY(-4px); }
          50% { transform: translateY(0px); }
          75% { transform: translateY(4px); }
        }
        @keyframes rope-dot-2 {
          0%, 100% { transform: translateY(0px); }
          25% { transform: translateY(4px); }
          50% { transform: translateY(0px); }
          75% { transform: translateY(-4px); }
        }
        @keyframes rope-dot-3 {
          0%, 100% { transform: translateY(0px); }
          25% { transform: translateY(-4px); }
          50% { transform: translateY(0px); }
          75% { transform: translateY(4px); }
        }
        .animate-rope-dot-1 {
          animation: rope-dot-1 1.2s ease-in-out infinite;
        }
        .animate-rope-dot-2 {
          animation: rope-dot-2 1.2s ease-in-out infinite;
          animation-delay: 0.2s;
        }
        .animate-rope-dot-3 {
          animation: rope-dot-3 1.2s ease-in-out infinite;
          animation-delay: 0.4s;
        }
      `}</style>
    </nav>
  );
};

export default Navigation;

