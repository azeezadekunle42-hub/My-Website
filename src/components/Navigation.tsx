import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: '#work', label: 'Work' },
    { href: '#services', label: 'Services' },
    { href: '#pricing', label: 'Pricing' },
    { href: '#blog', label: 'Blog' },
  ];

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
      <div className="bg-card/95 backdrop-blur-md rounded-full px-4 py-2 border border-border shadow-lg">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <img 
              src="https://framerusercontent.com/images/pKKKvDTDIMbGXt4SKNGc5PEgrkU.jpg" 
              alt="Joseph Alexander" 
              className="w-9 h-9 rounded-full object-cover"
            />
            <span className="font-semibold text-foreground">Joseph Alexander</span>
          </div>
          
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a 
                key={link.href}
                href={link.href} 
                className="text-foreground hover:text-muted-foreground transition-colors font-medium text-sm"
              >
                {link.label}
              </a>
            ))}
            <a 
              href="#contact" 
              className="text-foreground font-medium text-sm px-4 py-1.5 rounded-full border border-border hover:bg-muted transition-colors"
            >
              Contact
            </a>
          </div>

          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-foreground"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-card border border-border rounded-2xl shadow-xl animate-fade-in min-w-[200px]">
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
    </nav>
  );
};

export default Navigation;