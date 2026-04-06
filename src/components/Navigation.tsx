import { useState, useEffect, useRef } from 'react';
import { m, AnimatePresence } from 'framer-motion';

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [displayedLinks, setDisplayedLinks] = useState<string[]>([]);
  const lastScrollY = useRef(0);
  const isAnimating = useRef(false);

  const navLinks = [
    { href: '#work', label: 'Work' },
    { href: '#services', label: 'Services' },
    { href: '#pricing', label: 'Pricing' },
    { href: '#blog', label: 'Blog' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        // Scrolling down - collapse
        if (!isCollapsed && !isAnimating.current) {
          setIsCollapsed(true);
          setDisplayedLinks([]);
        }
      } else if (currentScrollY < lastScrollY.current) {
        // Scrolling up - expand
        if (isCollapsed && !isAnimating.current) {
          setIsCollapsed(false);
        }
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isCollapsed]);

  // Typing effect for nav links
  useEffect(() => {
    if (!isCollapsed && displayedLinks.length < navLinks.length) {
      isAnimating.current = true;
      const timer = setTimeout(() => {
        setDisplayedLinks(prev => [...prev, navLinks[prev.length].label]);
      }, 80);
      return () => clearTimeout(timer);
    } else if (!isCollapsed && displayedLinks.length === navLinks.length) {
      isAnimating.current = false;
    }
  }, [isCollapsed, displayedLinks.length]);

  // Initialize links on mount
  useEffect(() => {
    if (!isCollapsed) {
      setDisplayedLinks(navLinks.map(l => l.label));
    }
  }, []);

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
              <m.div
                layoutId="nav-header"
                className="flex items-center gap-3 flex-shrink-0"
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

              {/* Desktop Navigation */}
              <div
                className={`hidden md:flex items-center gap-8 overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1)] ${isCollapsed ? 'max-w-0 opacity-0' : 'max-w-[600px] opacity-100'
                  }`}
              >
                {navLinks.map((link, index) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => e.stopPropagation()}
                    className={`text-black hover:text-[#6b7280] transition-colors font-semibold text-[14px] whitespace-nowrap ${displayedLinks.includes(link.label) ? 'opacity-100' : 'opacity-0'
                      }`}
                    style={{
                      transitionDelay: `${index * 50}ms`
                    }}
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={(e) => e.stopPropagation()}
                  className={`text-black font-semibold text-[14px] px-4 py-1.5 rounded-full border border-[#D9D9D9] bg-[#FAFAFA] hover:bg-muted transition-all shadow-sm whitespace-nowrap ${displayedLinks.length === navLinks.length ? 'opacity-100' : 'opacity-0'
                    }`}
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
              className="relative w-full max-w-[340px] bg-white/70 backdrop-blur-3xl rounded-[32px] p-6 shadow-2xl border border-white/50 pointer-events-auto z-10"
              transition={{ type: "spring", bounce: 0.25, duration: 0.6 }}
              style={{ willChange: "transform, backdrop-filter, opacity" }}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-8">
                <m.div
                  layoutId="nav-header"
                  className="flex items-center gap-3"
                >
                  <m.img
                    layoutId="nav-avatar"
                    src="https://i.ibb.co/QvPkD3Td/Untitled-design-21.png"
                    alt="Smart Digital Idea"
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <m.span
                    layoutId="nav-name"
                    className="font-bold text-lg text-foreground"
                  >
                    Smart Digital Idea
                  </m.span>
                </m.div>
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="p-2 rounded-full hover:bg-black/5 transition-colors"
                  aria-label="Close menu"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </button>
              </div>

              {/* Links */}
              <m.nav
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ delay: 0.1, duration: 0.2 }}
                className="flex flex-col gap-2"
                style={{ willChange: "transform, opacity" }}
              >
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-xl font-semibold text-foreground py-3 px-4 rounded-xl hover:bg-white/50 transition-all text-left"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                ))}
              </m.nav>

              {/* Footer / CTA */}
              <m.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ delay: 0.2, duration: 0.2 }}
                className="mt-8 pt-6 border-t border-black/5"
                style={{ willChange: "transform, opacity" }}
              >
                <a
                  href="#contact"
                  className="flex items-center justify-center w-full bg-white text-black font-bold py-4 rounded-full shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all text-lg"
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

