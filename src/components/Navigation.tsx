import { useState, useEffect, useRef } from 'react';
import { Menu } from 'lucide-react';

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
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
      <div 
        className={`bg-white/10 backdrop-blur-2xl rounded-full border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.2)] transition-all duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1)] ${
          isCollapsed ? 'px-3 py-2' : 'px-4 py-2'
        }`}
      >
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <img 
              src="https://i.ibb.co/QvPkD3Td/Untitled-design-21.png" 
              alt="Smart Digital Idea" 
              className="w-9 h-9 rounded-full object-cover"
            />
            <span 
              className={`font-semibold text-foreground transition-all duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] overflow-hidden whitespace-nowrap ${
                isCollapsed ? 'max-w-[160px]' : 'max-w-[200px]'
              }`}
            >
              Smart Digital Idea
            </span>
          </div>
          
          {/* Desktop Navigation with typing effect */}
          <div 
            className={`hidden md:flex items-center gap-6 overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1)] ${
              isCollapsed ? 'max-w-0 opacity-0' : 'max-w-[500px] opacity-100'
            }`}
          >
            {navLinks.map((link, index) => (
              <a 
                key={link.href}
                href={link.href} 
                className={`text-foreground hover:text-muted-foreground transition-all font-medium text-sm whitespace-nowrap ${
                  displayedLinks.includes(link.label) ? 'opacity-100' : 'opacity-0'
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
              className={`text-foreground font-medium text-sm px-4 py-1.5 rounded-full border border-border hover:bg-muted transition-all whitespace-nowrap ${
                displayedLinks.length === navLinks.length ? 'opacity-100' : 'opacity-0'
              }`}
            >
              Contact
            </a>
          </div>

          {/* Three dots menu (visible when collapsed on desktop) */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`p-2 text-muted-foreground hover:text-foreground transition-all ${
              isCollapsed ? 'md:flex hidden' : 'md:hidden'
            }`}
            aria-label="Toggle menu"
          >
            <div className="flex items-center gap-1.5">
              <div className={`w-1.5 h-1.5 rounded-full bg-foreground ${isCollapsed ? 'animate-rope-dot-1' : ''}`} />
              <div className={`w-1.5 h-1.5 rounded-full bg-foreground ${isCollapsed ? 'animate-rope-dot-2' : ''}`} />
              <div className={`w-1.5 h-1.5 rounded-full bg-foreground ${isCollapsed ? 'animate-rope-dot-3' : ''}`} />
            </div>
          </button>

          {/* Mobile menu button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-foreground"
            aria-label="Toggle menu"
          >
            <Menu size={20} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-card border border-border rounded-2xl shadow-xl animate-fade-in min-w-[200px]">
          <div className="flex flex-col p-4 gap-3">
            {navLinks.map((link) => (
              <a 
                key={link.href}
                href={link.href} 
                className="text-foreground hover:text-muted-foreground transition-colors font-medium py-2 text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a 
              href="#contact" 
              className="text-foreground font-medium py-2 text-center border-t border-border pt-3"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </a>
          </div>
        </div>
      )}
      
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
