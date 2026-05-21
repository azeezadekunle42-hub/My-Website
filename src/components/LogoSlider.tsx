import { m } from 'framer-motion';

const avatars = [
  'https://framerusercontent.com/images/ARmQOa71EvidN3oYWq9jWzn9OE.jpg',
  'https://framerusercontent.com/images/W7oQ4BScxWhGC5oVOzKGxVGAD4.jpg',
  'https://framerusercontent.com/images/UqrSyX3j0KDY0YY2JZCQuc7Wzzg.jpg',
  'https://framerusercontent.com/images/wFJgmAuVHn37SCJR5MDBtfbFdY.jpg',
  'https://framerusercontent.com/images/K6cUNifhQFa6qEX3kqNwfqMkiY.jpg?scale-down-to=512'
];

const logos = [
  'https://d1yei2z3i6k35z.cloudfront.net/2480677/69d4ed7596ebe1.74834980_OdunayoAjayi.png',
  'https://d1yei2z3i6k35z.cloudfront.net/2480677/69d4ed81389b98.98349659_OdunayoAjayi2.png',
  'https://d1yei2z3i6k35z.cloudfront.net/2480677/69d4eff3889b10.64959079_OdunayoAjayi7.png',
  'https://d1yei2z3i6k35z.cloudfront.net/2242321/69f873e3f2a4b8.98476596_NewLogo2.jpg',
  'https://d1yei2z3i6k35z.cloudfront.net/2242321/69f87390059a52.50427701_72535468_2369869759932002_2182106766647492608_n.jpg',
  'https://d1yei2z3i6k35z.cloudfront.net/2242321/69f873f65f8407.66941728_Capture.PNG',
  'https://d1yei2z3i6k35z.cloudfront.net/2480677/69d4ed8c6e4de0.93344874_OdunayoAjayi4.png',
  'https://d1yei2z3i6k35z.cloudfront.net/2480677/69d4efe502ee08.62125173_OdunayoAjayi8.png',
  'https://d1yei2z3i6k35z.cloudfront.net/2480677/69d4ed97643b83.27809996_OdunayoAjayi6.png',
  'https://d1yei2z3i6k35z.cloudfront.net/2480677/69d4ed7bbe1d07.98169165_OdunayoAjayi1.png'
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
                <img 
                  src={url} 
                  alt={`Client ${i}`} 
                  className="w-full h-full object-cover" 
                  loading="lazy"
                  decoding="async"
                />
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
              750+ Happy clients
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
            {[...logos, ...logos].map((logoUrl, i) => (
              <img 
                key={i} 
                src={logoUrl}
                alt="Client Logo"
                loading="lazy"
                decoding="async"
                className={`h-10 md:h-12 object-contain transition-all duration-300 ${
                  logoUrl.includes('OdunayoAjayi7.png') || logoUrl.includes('NewLogo2.jpg') || logoUrl.includes('n.jpg') || logoUrl.includes('Capture.PNG')
                    ? 'opacity-60 hover:opacity-100 filter grayscale hover:grayscale-0'
                    : 'opacity-60 filter grayscale brightness-0 hover:grayscale-0 hover:brightness-100 hover:opacity-100'
                }`}
              />
            ))}
          </m.div>
        </div>
      </div>
    </section>
  );
};

export default LogoSlider;