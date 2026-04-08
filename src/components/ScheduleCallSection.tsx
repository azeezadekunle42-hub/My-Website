import React from 'react';
import { motion as m } from 'framer-motion';
import { Calendar } from 'lucide-react';

const avatars = [
  'https://framerusercontent.com/images/ARmQOa71EvidN3oYWq9jWzn9OE.jpg',
  'https://framerusercontent.com/images/W7oQ4BScxWhGC5oVOzKGxVGAD4.jpg',
  'https://framerusercontent.com/images/UqrSyX3j0KDY0YY2JZCQuc7Wzzg.jpg',
  'https://framerusercontent.com/images/wFJgmAuVHn37SCJR5MDBtfbFdY.jpg',
  'https://framerusercontent.com/images/K6cUNifhQFa6qEX3kqNwfqMkiY.jpg',
];

const ScheduleCallSection = () => {
  return (
    <section className="w-full py-16 md:py-24 bg-white flex justify-center px-6">
      <m.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        className="w-full max-w-[1080px] bg-white border border-[#DEDEDE] rounded-[24px] p-10 md:p-16 flex flex-col items-center text-center shadow-[0_15px_15px_-3.75px_rgba(0,0,0,0.024),0_4.7px_4.7px_-2.8px_rgba(0,0,0,0.06),0_1.8px_1.8px_-1.8px_rgba(0,0,0,0.07)]"
      >
        {/* Happy Clients */}
        <div className="flex flex-col items-center gap-4 mb-8">
          <div className="flex -space-x-3">
            {avatars.map((url, i) => (
              <div 
                key={i} 
                className="w-8 h-8 rounded-full border-[3px] border-white shadow-sm overflow-hidden bg-gray-100"
              >
                <img src={url} alt="" className="w-full h-full object-cover" decoding="async" loading="lazy" />
              </div>
            ))}
          </div>
          
          <div className="flex flex-col items-center gap-1.5">
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <svg 
                  key={i} 
                  xmlns="http://www.w3.org/2000/svg" 
                  viewBox="0 0 256 256" 
                  className="w-3 h-3 fill-black"
                >
                  <path d="M234.29,114.85l-45,38.83L203,211.75a16.4,16.4,0,0,1-24.5,17.82L128,198.49,77.47,229.57A16.4,16.4,0,0,1,53,211.75l13.76-58.07-45-38.83A16.46,16.46,0,0,1,31.08,86l59-4.76,22.76-55.08a16.36,16.36,0,0,1,30.27,0l22.75,55.08,59,4.76a16.46,16.46,0,0,1,9.37,28.86Z" />
                </svg>
              ))}
            </div>
            <span className="text-[14px] font-semibold text-[#545454] tracking-tight antialiased">
              99+ Happy clients
            </span>
          </div>
        </div>

        {/* Header */}
        <h2 className="text-[32px] md:text-[44px] lg:text-[54px] font-medium leading-[1.05] tracking-[-0.03em] text-black mb-10 max-w-2xl" style={{ fontFamily: '"Switzer", sans-serif' }}>
          <span className="text-gray-400">Like what you see?</span><br />
          Book a free discovery call.
        </h2>

        {/* Button & Logo */}
        <div className="flex flex-col items-center gap-4">
          <a
            href="https://cal.com/smartdigitalidea/call"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center bg-black text-white rounded-full transition-all duration-300 px-8 py-3.5 gap-2 shadow-[inset_0px_2px_4px_0px_rgba(255,255,255,0.4),0px_25px_25px_-3.75px_rgba(0,0,0,0.1125)] hover:bg-zinc-900 border border-black"
          >
            <Calendar className="w-4 h-4 text-white" />
            <span className="font-bold text-sm tracking-tight antialiased">Schedule Now</span>
          </a>
          
          <div className="flex items-center gap-1.5 opacity-40 select-none mt-2">
            <svg viewBox="0 0 24 24" className="w-[14px] h-[14px] fill-current" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
              <path d="M13 7h-2v6l5.25 3.15.75-1.23-4.5-2.67z" />
            </svg>
            <span className="text-[11px] font-extrabold uppercase tracking-widest">Cal.com</span>
          </div>
        </div>
      </m.div>
    </section>
  );
};

export default ScheduleCallSection;
