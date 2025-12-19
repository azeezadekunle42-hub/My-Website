import { Mail, Linkedin, Twitter, Instagram, Dribbble } from 'lucide-react';

const FooterCTA = () => {
  return (
    <footer className="py-20 px-4 md:px-8 bg-primary text-primary-foreground">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Lets create<br />
              <span className="text-primary-foreground/70">incredible work together.</span>
            </h2>
          </div>
          
          <div className="flex flex-col justify-end">
            <div className="flex flex-wrap gap-6 mb-6">
              <a href="mailto:hello@joseph.design" className="flex items-center gap-2 text-sm hover:opacity-80 transition-opacity">
                <Mail className="w-4 h-4" />
                <span>hello@joseph.design</span>
              </a>
              <a href="#" className="text-sm hover:opacity-80 transition-opacity">
                Book Now
              </a>
            </div>
            
            <div className="flex gap-4">
              <a href="#" className="p-2 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors">
                <Dribbble className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        
        {/* Large Name */}
        <div className="border-t border-primary-foreground/20 pt-12">
          <h1 className="text-[8vw] md:text-[12vw] font-bold leading-none tracking-tighter text-primary-foreground/10">
            JOSEPH
          </h1>
        </div>
      </div>
    </footer>
  );
};

export default FooterCTA;
