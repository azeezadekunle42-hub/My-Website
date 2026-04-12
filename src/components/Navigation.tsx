import { useState, useEffect, useRef } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Home, LayoutGrid, MessageCircle, Mail, CalendarDays, MonitorSmartphone, LayoutTemplate } from 'lucide-react';

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState('/');
  const [mobileScrolled, setMobileScrolled] = useState(false);
  const [mobileVisible, setMobileVisible] = useState(true);
  const lastScrollY = useRef(0);
  const isAnimating = useRef(false);

  const navLinks = [
    { href: '/work', label: 'Work' },
    { href: '/#services', label: 'Services', hasHover: true },
    { href: '/template', label: 'Shop', hasHover: true },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Collapse mobile menu on scroll
      if (Math.abs(currentScrollY - lastScrollY.current) > 10) {
        setIsMenuOpen(false);
      }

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

  // Mobile nav: moves from top to bottom on scroll, hides near footer
  useEffect(() => {
    const handleMobileScroll = () => {
      const currentScrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const nearFooter = currentScrollY + windowHeight >= documentHeight - 120;

      if (nearFooter) {
        setMobileVisible(false);
        setIsMenuOpen(false); // Also close menu when near footer
      } else {
        setMobileVisible(true);
      }

      if (currentScrollY > 80) {
        setMobileScrolled(true);
      } else {
        setMobileScrolled(false);
      }
    };

    window.addEventListener('scroll', handleMobileScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleMobileScroll);
  }, []);



  return (
    <>
      {/* Desktop Navigation (Hidden on Mobile) */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full hidden md:flex justify-center px-4 md:px-0 pointer-events-none">
          <m.div
            key="pill"
            layoutId="navigation-container"
            onClick={() => {
              if (isCollapsed) setIsCollapsed(false);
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
                    className="font-semibold text-black overflow-hidden whitespace-nowrap text-[14px] tracking-tight opacity-100 ml-1 flex items-center"
                  >
                    Smart Digital Idea
                  </m.span>
                </m.div>
              </a>

              {/* Desktop Links Container */}
              <div className="flex items-center overflow-hidden">
                <div
                  className={`hidden md:flex items-center overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1)] ${isCollapsed ? 'max-w-0 opacity-0 gap-0' : 'max-w-[600px] opacity-100 gap-8'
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
                        {link.label === 'Shop' && <ShoppingBag className="w-4 h-4 text-[#828282] group-hover:text-black transition-colors" />}
                      </a>
                      
                      {/* Hover Card Wrapper */}
                      {link.hasHover && (
                        <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-300 z-50">
                          <div className={`w-[230px] rounded-[10px] p-2 flex flex-col items-center gap-3 shadow-[0px_20px_60px_10px_rgba(181,181,181,0.2)] relative ${link.label === 'Services' ? 'bg-black text-white px-4 py-5' : 'bg-[#f0f0f0] h-[250px]'}`}>
                            {link.label === 'Shop' ? (
                              <>
                                <div className="w-full flex-1 relative rounded-[6px] overflow-hidden">
                                  <img src="https://framerusercontent.com/images/VcKthoYagMSPVG0qdjqtHd6ohVM.gif" alt="gif" className="w-full h-full object-cover" loading="lazy" decoding="async" />
                                </div>
                                <div className="absolute left-1/2 top-[55%] -translate-x-1/2 -translate-y-1/2 bg-white rounded-full p-1.5 shadow-md z-10 w-9 h-9 flex items-center justify-center">
                                  <ShoppingBag className="w-5 h-5 text-black" strokeWidth={1.5} />
                                </div>
                                <div className="flex flex-col items-center mt-auto whitespace-pre">
                                  <p className="font-bold text-[20px] leading-[25px] tracking-[-0.5px] text-[#292929]" style={{ fontFamily: "'Inter', sans-serif" }}>Kim Jong Un</p>
                                  <p className="font-bold text-[20px] leading-[25px] tracking-[-0.5px] text-[#2d2d2d]" style={{ fontFamily: "'Inter', sans-serif" }}>Shop Coming Soon</p>
                                </div>
                              </>
                            ) : (
                              <div className="flex flex-col gap-3 text-center">
                                <p className="text-[15px] font-medium leading-relaxed tracking-tight" style={{ fontFamily: "'Inter', sans-serif" }}>
                                  The same systems that run our business are the ones we implement for clients.
                                </p>
                                <div className="w-full h-px bg-white/10 mt-1" />
                                <p className="text-[11px] font-bold uppercase tracking-widest text-[#828282]">Proven Frameworks</p>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                  <a
                    href="/contact"
                    onClick={(e) => e.stopPropagation()}
                    className={`text-black font-semibold text-[14px] px-4 py-1.5 rounded-full border border-[#D9D9D9] bg-[#FAFAFA] hover:bg-muted transition-all duration-300 shadow-sm whitespace-nowrap ${!isCollapsed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[10px]'
                      }`}
                    style={{ transitionDelay: `${navLinks.length * 50}ms` }}
                  >
                    Contact
                  </a>
                </div>

                {/* Collapsed Dot Indicator */}
                <AnimatePresence>
                  {isCollapsed && (
                    <m.div
                      initial={{ opacity: 0, width: 0, scale: 0.5 }}
                      animate={{ opacity: 1, width: 'auto', scale: 1 }}
                      exit={{ opacity: 0, width: 0, scale: 0.5 }}
                      transition={{ duration: 0.4 }}
                      className="hidden md:flex items-center gap-[4px] ml-1 pr-1 overflow-visible w-[24px] h-[24px]"
                    >
                      <m.div 
                        animate={{ y: [0, -3, 0] }} 
                        transition={{ repeat: Infinity, duration: 0.8, ease: "easeInOut", delay: 0 }} 
                        className="w-[6px] h-[6px] rounded-full bg-[#828282]" 
                      />
                      <m.div 
                        animate={{ y: [0, -3, 0] }} 
                        transition={{ repeat: Infinity, duration: 0.8, ease: "easeInOut", delay: 0.2 }} 
                        className="w-[6px] h-[6px] rounded-full bg-[#141414]" 
                      />
                      <m.div 
                        animate={{ y: [0, -3, 0] }} 
                        transition={{ repeat: Infinity, duration: 0.8, ease: "easeInOut", delay: 0.4 }} 
                        className="w-[6px] h-[6px] rounded-full bg-[#828282]" 
                      />
                    </m.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </m.div>
      </nav>


      <m.nav
        initial={{ y: -100, x: 0, opacity: 0 }}
        animate={{ 
          y: 0, 
          x: 0, 
          opacity: mobileVisible ? 1 : 0,
        }}
        transition={{ 
          type: "spring",
          stiffness: 260,
          damping: 20,
          delay: 0.5
        }}
        className="md:hidden fixed top-6 right-6 z-50 pointer-events-auto flex flex-col items-end gap-3"
      >
        <AnimatePresence mode="wait">
          {!isMenuOpen ? (
            /* Hamburger Toggle */
            <m.button
              key="hamburger"
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 90 }}
              aria-label="Toggle Menu"
              onClick={() => setIsMenuOpen(true)}
              className="w-12 h-12 bg-black rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,0.3)] border border-white/10"
            >
              <div className="flex flex-col gap-[3.5px] w-5 items-end">
                <div className="w-5 h-[2px] bg-white rounded-full" />
                <div className="w-2.5 h-[2px] bg-white rounded-full" />
                <div className="w-4 h-[2px] bg-white rounded-full" />
              </div>
            </m.button>
          ) : (
            /* Full Menu Container */
            <m.div
              key="menu"
              initial={{ scale: 0.8, opacity: 0, y: -20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: -20 }}
              className="w-[90vw] max-w-[340px] bg-white/50 backdrop-blur-[20px] rounded-[32px] border border-[#DEDEDE] shadow-[0_20px_50px_rgba(0,0,0,0.1)] p-4 flex items-center justify-between"
            >
              {/* Home */}
              <a 
                href="/" 
                aria-label="Home"
                onClick={() => { setActiveTab('/'); setIsMenuOpen(false); }} 
                className={`relative flex items-center justify-center transition-all ${activeTab === '/' ? 'text-black' : 'text-gray-500 hover:text-black'}`}
              >
                {activeTab === '/' && (
                  <div className="absolute w-[180%] h-[150%] bg-black/10 rounded-[12px] -z-10" />
                )}
                <Home fill={activeTab === '/' ? "currentColor" : "none"} strokeWidth={activeTab === '/' ? 2.5 : 2} className="w-6 h-6" />
              </a>

              {/* Portfolio */}
              <a 
                href="/work" 
                aria-label="Work Portfolio"
                onClick={() => { setActiveTab('/work'); setIsMenuOpen(false); }} 
                className={`relative flex items-center justify-center transition-all ${activeTab === '/work' ? 'text-black' : 'text-gray-500 hover:text-black'}`}
              >
                {activeTab === '/work' && (
                  <div className="absolute w-[180%] h-[150%] bg-black/10 rounded-[12px] -z-10" />
                )}
                <MonitorSmartphone className="w-6 h-6" strokeWidth={activeTab === '/work' ? 2.5 : 2} />
              </a>

              {/* Shop */}
              <a 
                href="/template" 
                aria-label="Shop Templates"
                onClick={() => { setActiveTab('/template'); setIsMenuOpen(false); }} 
                className={`relative flex items-center justify-center transition-all ${activeTab === '/template' ? 'text-black' : 'text-gray-500 hover:text-black'}`}
              >
                {activeTab === '/template' && (
                  <div className="absolute w-[180%] h-[150%] bg-black/10 rounded-[12px] -z-10" />
                )}
                <LayoutTemplate className="w-6 h-6" strokeWidth={activeTab === '/template' ? 2.5 : 2} />
              </a>

              {/* Contact */}
              <a 
                href="/contact" 
                aria-label="Contact Me"
                onClick={() => { setActiveTab('/contact'); setIsMenuOpen(false); }} 
                className={`relative flex items-center justify-center transition-all ${activeTab === '/contact' ? 'text-black' : 'text-gray-500 hover:text-black'}`}
              >
                {activeTab === '/contact' && (
                  <div className="absolute w-[180%] h-[150%] bg-black/10 rounded-[12px] -z-10" />
                )}
                <MessageCircle className="w-6 h-6" strokeWidth={activeTab === '/contact' ? 2.5 : 2} />
              </a>

              {/* Close / Profile */}
              <button 
                aria-label="Close Menu"
                onClick={() => setIsMenuOpen(false)} 
                className="relative flex items-center justify-center transition-all"
              >
                <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0 border-2 border-black/10">
                  <img src="https://i.ibb.co/QvPkD3Td/Untitled-design-21.png" alt="Profile" className="w-full h-full object-cover" width="28" height="28" decoding="async" />
                </div>
              </button>
            </m.div>
          )}
        </AnimatePresence>
      </m.nav>
    </>
  );
};

export default Navigation;

