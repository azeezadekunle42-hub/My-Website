import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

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
          <motion.div
            key="pill"
            layoutId="navigation-container"
            className={`bg-white/10 backdrop-blur-2xl rounded-full border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.2)] pointer-events-auto ${isCollapsed ? 'px-3 py-2' : 'px-4 py-2'
              }`}
            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
          >
            <div className="flex items-center justify-between gap-3 sm:gap-6">
              <motion.div
                layoutId="nav-header"
                className="flex items-center gap-3"
              >
                <motion.img
                  layoutId="nav-avatar"
                  src="https://i.ibb.co/QvPkD3Td/Untitled-design-21.png"
                  alt="Smart Digital Idea"
                  className="w-9 h-9 rounded-full object-cover"
                />
                <motion.span
                  layoutId="nav-name"
                  className={`font-semibold text-foreground overflow-hidden whitespace-nowrap ${isCollapsed ? 'max-w-[160px]' : 'max-w-[200px]'
                    }`}
                >
                  Smart Digital Idea
                </motion.span>
              </motion.div>

              {/* Desktop Navigation */}
              <div
                className={`hidden md:flex items-center gap-6 overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1)] ${isCollapsed ? 'max-w-0 opacity-0' : 'max-w-[500px] opacity-100'
                  }`}
              >
                {navLinks.map((link, index) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className={`text-foreground hover:text-muted-foreground transition-all font-medium text-sm whitespace-nowrap ${displayedLinks.includes(link.label) ? 'opacity-100' : 'opacity-0'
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
                  className={`text-foreground font-medium text-sm px-4 py-1.5 rounded-full border border-border hover:bg-muted transition-all whitespace-nowrap ${displayedLinks.length === navLinks.length ? 'opacity-100' : 'opacity-0'
                    }`}
                >
                  Contact
                </a>
              </div>

              {/* Menu Trigger (Three Dots) - Visible on Mobile OR when Collapsed on Desktop */}
              <button
                onClick={() => setIsMenuOpen(true)}
                className={`p-2 text-foreground hover:text-muted-foreground transition-all ${isCollapsed ? 'flex' : 'md:hidden'
                  }`}
                aria-label="Open menu"
              >
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-foreground animate-rope-dot-1" />
                  <div className="w-1.5 h-1.5 rounded-full bg-foreground animate-rope-dot-2" />
                  <div className="w-1.5 h-1.5 rounded-full bg-foreground animate-rope-dot-3" />
                </div>
              </button>
            </div>
          </motion.div>
        ) : (
          /* Open Menu State */
          <>
            {/* Backdrop for closing */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/20 backdrop-blur-[2px] pointer-events-auto"
              onClick={() => setIsMenuOpen(false)}
            />

            <motion.div
              key="menu"
              layoutId="navigation-container"
              className="relative w-full max-w-[340px] bg-white/70 backdrop-blur-3xl rounded-[32px] p-6 shadow-2xl border border-white/50 pointer-events-auto z-10"
              transition={{ type: "spring", bounce: 0.25, duration: 0.6 }}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-8">
                <motion.div
                  layoutId="nav-header"
                  className="flex items-center gap-3"
                >
                  <motion.img
                    layoutId="nav-avatar"
                    src="https://i.ibb.co/QvPkD3Td/Untitled-design-21.png"
                    alt="Smart Digital Idea"
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <motion.span
                    layoutId="nav-name"
                    className="font-bold text-lg text-foreground"
                  >
                    Smart Digital Idea
                  </motion.span>
                </motion.div>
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
              <motion.nav
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ delay: 0.1, duration: 0.2 }}
                className="flex flex-col gap-2"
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
              </motion.nav>

              {/* Footer / CTA */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ delay: 0.2, duration: 0.2 }}
                className="mt-8 pt-6 border-t border-black/5"
              >
                <a
                  href="#contact"
                  className="flex items-center justify-center w-full bg-white text-black font-bold py-4 rounded-full shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all text-lg"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Contact
                </a>
              </motion.div>
            </motion.div>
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
