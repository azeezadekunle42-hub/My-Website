import { useState, useEffect, useRef } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Home, LayoutGrid, MessageCircle, Mail, CalendarDays, MonitorSmartphone, LayoutTemplate, Sparkle, X, LogIn } from 'lucide-react';

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState('/');
  const [mobileScrolled, setMobileScrolled] = useState(false);
  const [mobileVisible, setMobileVisible] = useState(true);
  const lastScrollY = useRef(0);
  const isAnimating = useRef(false);
  const [showMobileShop, setShowMobileShop] = useState(false);

  const navLinks = [
    { href: '/work', label: 'Work' },
    { href: '/#services', label: 'Services' },
    { href: '#', label: 'Shop', hasHover: true },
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
                      src="/logo.png"
                      alt="Azeez Adekunle"
                      className="absolute inset-0 w-full h-full object-cover rounded-full"
                      style={{ translateZ: 0 }}
                    />
                  </div>
                  <m.span
                    layoutId="nav-name"
                    className="font-semibold text-black overflow-hidden whitespace-nowrap text-[14px] tracking-tight opacity-100 ml-1 flex items-center"
                  >
                    Azeez Adekunle
                  </m.span>
                </m.div>
              </a>

              {/* Desktop Links Container */}
              <div className="flex items-center">
                <div
                  className={`hidden md:flex items-center transition-all duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1)] ${isCollapsed ? 'max-w-0 opacity-0 gap-0' : 'max-w-[600px] opacity-100 gap-8'
                    }`}
                >
                  {navLinks.map((link, index) => (
                    <div key={link.label} className="relative group flex items-center">
                      <a
                        href={link.href}
                        onClick={(e) => e.stopPropagation()}
                        className={`text-black hover:text-[#6b7280] transition-all duration-300 font-semibold text-[14px] whitespace-nowrap flex items-center gap-1.5 ${!isCollapsed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[10px]'
                        }`}
                        style={{
                          transitionDelay: `${index * 50}ms`
                        }}
                      >
                        {link.label === 'Shop' && <Sparkle className="w-3 h-3 text-[#ff6b00] fill-[#ff6b00]" />}
                        {link.label}
                      </a>
                      
                      {/* Hover Card Wrapper */}
                      {link.hasHover && (
                        <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-300 z-50">
                          <div className={`w-[230px] rounded-[24px] p-2 flex flex-col items-center gap-3 shadow-[0_20px_50px_rgba(0,0,0,0.1)] relative border border-[#E5E7EB] ${link.label === 'Shop' ? 'bg-white' : 'bg-black text-white px-4 py-5'}`}>
                            {/* Arrow Pointer */}
                            <div className={`absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 border-l border-t ${link.label === 'Shop' ? 'bg-white border-[#E5E7EB]' : 'bg-black border-white/10'}`} />
                            
                            {link.label === 'Shop' ? (
                              <>
                                <div className="w-full flex-1 relative rounded-[12px] overflow-hidden">
                                  <img src="https://framerusercontent.com/images/VcKthoYagMSPVG0qdjqtHd6ohVM.gif" alt="gif" className="w-full h-full object-cover" loading="lazy" decoding="async" />
                                </div>
                                <div className="flex flex-col items-center pb-2 text-center">
                                  <p className="font-bold text-[18px] leading-tight text-[#292929]" style={{ fontFamily: "'Inter', sans-serif" }}>Kim Jong Un</p>
                                  <p className="font-bold text-[18px] leading-tight text-[#2d2d2d]" style={{ fontFamily: "'Inter', sans-serif" }}>Shop Coming Soon</p>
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
                  <a
                    href="#"
                    onClick={(e) => e.stopPropagation()}
                    className={`text-black/40 hover:text-black transition-all duration-300 ${!isCollapsed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[10px]'}`}
                    style={{ transitionDelay: `${(navLinks.length + 1) * 50}ms` }}
                  >
                    <LogIn className="w-5 h-5" />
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


      {/* Mobile Navigation Interface */}
      <div className="md:hidden">
        {/* Mobile Hamburger Toggle (Always visible if not near footer) */}
        {!isMenuOpen && (
          <m.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ 
              y: 0, 
              opacity: mobileVisible ? 1 : 0,
            }}
            transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.5 }}
            className="fixed top-6 right-6 z-50 pointer-events-auto"
          >
            <m.button
              aria-label="Open Menu"
              onClick={() => setIsMenuOpen(true)}
              className="w-12 h-12 bg-black rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,0.3)] border border-white/10"
            >
              <div className="flex flex-col gap-[4px] w-5 items-end">
                <div className="w-5 h-[2px] bg-white rounded-full" />
                <div className="w-2.5 h-[2px] bg-white rounded-full" />
                <div className="w-4 h-[2px] bg-white rounded-full" />
              </div>
            </m.button>
          </m.nav>
        )}

        {/* Mobile Menu Modal */}
        <AnimatePresence>
          {isMenuOpen && (
            <>
              {/* Backdrop Overlay */}
              <m.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsMenuOpen(false)}
                className="fixed inset-0 bg-black/40 backdrop-blur-[8px] z-[100]"
              />

              {/* Floating Menu Card */}
              <div className="fixed inset-0 flex items-start justify-center z-[101] pointer-events-none p-6 pt-16">
                <m.div
                  initial={{ scale: 0.9, opacity: 0, y: -20, filter: 'blur(10px)' }}
                  animate={{ scale: 1, opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ scale: 0.9, opacity: 0, y: -20, filter: 'blur(10px)' }}
                  transition={{ type: "spring", bounce: 0.3, duration: 0.6 }}
                  className={`w-full max-w-[310px] rounded-[32px] border shadow-[0_30px_60px_-15px_rgba(0,0,0,0.2)] flex flex-col overflow-hidden pointer-events-auto ${showMobileShop ? 'bg-white border-[#E5E7EB]' : 'bg-white/80 backdrop-blur-[25px] border-white/40'}`}
                >
                  {/* Header Section */}
                  <div className="flex items-center justify-between p-6 pb-2">
                    <a 
                      href="/" 
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center gap-3 active:opacity-70 transition-opacity"
                    >
                      <div className="w-9 h-9 rounded-full overflow-hidden border border-black/5 shadow-sm">
                        <img 
                          src="/logo.png" 
                          alt="Azeez Adekunle" 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <span className="font-bold text-black text-[15px] tracking-tight">Azeez Adekunle</span>
                    </a>
                    <button 
                      onClick={() => {
                        if (showMobileShop) setShowMobileShop(false);
                        else setIsMenuOpen(false);
                      }}
                      className="w-8 h-8 flex items-center justify-center text-black hover:text-black/60 transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <AnimatePresence mode="wait">
                    {!showMobileShop ? (
                      <m.div 
                        key="links"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="flex flex-col flex-1"
                      >
                        {/* Navigation Links */}
                        <div className="flex flex-col px-6 py-1">
                          {[
                            { label: 'Work', href: '/work' },
                            { label: 'Services', href: '/#services' },
                            { label: 'Contact', href: '/contact' },
                            { label: 'Login', href: '#' },
                          ].map((link, idx) => (
                            <m.a
                              key={link.label}
                              href={link.href}
                              initial={{ x: -10, opacity: 0 }}
                              animate={{ x: 0, opacity: 1 }}
                              transition={{ delay: 0.05 + (idx * 0.04) }}
                              onClick={() => {
                                setIsMenuOpen(false);
                              }}
                              className="py-4 text-[18px] font-bold text-black border-b border-black/5 last:border-0 hover:text-black/60 transition-colors flex items-center justify-between"
                            >
                              {link.label}
                              {link.label === 'Login' && <LogIn className="w-5 h-5 text-black/20" />}
                            </m.a>
                          ))}
                        </div>

                        {/* Shop CTA */}
                        <div className="p-6 pt-2 pb-8">
                          <m.button
                            initial={{ y: 10, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            onClick={() => setShowMobileShop(true)}
                            className="w-full h-18 bg-[#ff4d00] rounded-[24px] flex items-center justify-center font-bold text-white text-[18px] shadow-[0_20px_40px_-10px_rgba(255,77,0,0.35)] active:scale-[0.98] transition-all gap-2.5"
                          >
                            <Sparkle className="w-5 h-5 fill-white" /> Shop
                          </m.button>
                        </div>
                      </m.div>
                    ) : (
                      <m.div 
                        key="shop-preview"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="flex flex-col p-6 gap-5"
                      >
                        <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden relative bg-black/5">
                          <img 
                            src="https://framerusercontent.com/images/VcKthoYagMSPVG0qdjqtHd6ohVM.gif" 
                            alt="Coming Soon" 
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="text-center space-y-1">
                          <p className="font-bold text-[22px] text-black">Kim Jong Un</p>
                          <p className="font-bold text-[18px] text-black/40">Shop Coming Soon</p>
                        </div>
                        <button 
                          onClick={() => setShowMobileShop(false)}
                          className="w-full py-4 text-black font-bold text-[14px] uppercase tracking-widest bg-black/5 rounded-xl hover:bg-black/10 transition-colors"
                        >
                          Back to Menu
                        </button>
                      </m.div>
                    )}
                  </AnimatePresence>
                </m.div>
              </div>
            </>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default Navigation;

