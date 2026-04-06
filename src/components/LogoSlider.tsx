import { m } from 'framer-motion';

const avatars = [
  'https://framerusercontent.com/images/ARmQOa71EvidN3oYWq9jWzn9OE.jpg',
  'https://framerusercontent.com/images/W7oQ4BScxWhGC5oVOzKGxVGAD4.jpg',
  'https://framerusercontent.com/images/UqrSyX3j0KDY0YY2JZCQuc7Wzzg.jpg',
  'https://framerusercontent.com/images/wFJgmAuVHn37SCJR5MDBtfbFdY.jpg',
  'https://framerusercontent.com/images/K6cUNifhQFa6qEX3kqNwfqMkiY.jpg?scale-down-to=512'
];

const logos = [
  'Digital Ventures',
  'Logoipsum',
  'Logoipsum',
  'Logoipsum University',
  'NexaTech',
  'Quantum Labs'
];

const LogoSlider = () => {
  return (
    <section className="w-full border-y border-[#dedede] py-8 bg-white overflow-hidden">
      <div className="max-w-[1240px] mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center gap-12">
        
        {/* Happy Clients Section */}
        <div className="flex items-center gap-4 shrink-0">
          <div className="flex -space-x-3">
            {avatars.map((url, i) => (
              <div 
                key={i} 
                className="w-10 h-10 rounded-full border-[3px] border-white shadow-sm overflow-hidden bg-gray-100"
              >
                <img src={url} alt={`Client ${i}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
          
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <svg 
                  key={i} 
                  xmlns="http://www.w3.org/2000/svg" 
                  viewBox="0 0 256 256" 
                  className="w-3.5 h-3.5 fill-black"
                >
                  <path d="M234.29,114.85l-45,38.83L203,211.75a16.4,16.4,0,0,1-24.5,17.82L128,198.49,77.47,229.57A16.4,16.4,0,0,1,53,211.75l13.76-58.07-45-38.83A16.46,16.46,0,0,1,31.08,86l59-4.76,22.76-55.08a16.36,16.36,0,0,1,30.27,0l22.75,55.08,59,4.76a16.46,16.46,0,0,1,9.37,28.86Z" />
                </svg>
              ))}
            </div>
            <span className="text-[14px] font-semibold text-[#545454] tracking-tight">
              99+ Happy clients
            </span>
          </div>
        </div>

        {/* Ticker Section */}
        <div className="relative flex-1 w-full overflow-hidden">
          {/* Gradient Masks */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10" />
          
          <m.div 
            className="flex items-center gap-16 whitespace-nowrap"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ 
              duration: 20, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            style={{ willChange: "transform" }}
          >
            {[...logos, ...logos].map((logo, i) => (
              <span 
                key={i} 
                className="text-[20px] font-bold text-[#111111]/40 tracking-tight"
                style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}
              >
                {logo}
              </span>
            ))}
          </m.div>
        </div>
      </div>
    </section>
  );
};

export default LogoSlider;