import React, { useState, useEffect } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import './TestimonialSection.css';

const tabsData = [
  {
    isBlack: false,
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Upwork-logo.svg/3840px-Upwork-logo.svg.png',
    categories: ['ClickFunnels', 'Sales Funnel', 'Website Design'],
    starIcon: 'https://cdn.prod.website-files.com/67449b182ce17a6b86b1d726/6996cc48de09c411d38c0fa9_Frame%202087326486.svg',
    text: '"⚠️⚠️ attention everybody⚠️⚠️ Rasheed is probably one of the best freelancer I EVER worked with⚡⚡💯💯 I am not being dramatic once again this is my second amazing review I have to give to this guy!!! He is truly an expert when it comes to clickfunnels he helped me out a guide me we even did a zoom call!!! He walk me through the process and boy I am so grateful he\'s in my life he\'s helping me out and I\'m going to 100% work with him again if I need any help on clickfunnels!!!💯💯"',
    clientName: 'Raheen',
    clientInfo: 'Verified Upwork Client',
    results: [
      { title: '5.0', text: null, isStar: true },
      { title: '2nd', text: 'Repeat hire' },
      { title: '100%', text: 'Job success' }
    ],
    project: null,
    navIcon: 'https://cdn.prod.website-files.com/67449b182ce17a6b86b1d726/699827c4746bbdc2b4eb2340_Mask%20group%20(2).svg'
  },
  {
    isBlack: true,
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Upwork-logo.svg/3840px-Upwork-logo.svg.png',
    categories: ['Groovekart', 'E-commerce', 'Website Design'],
    starIcon: 'https://cdn.prod.website-files.com/67449b182ce17a6b86b1d726/6996cc48de09c411d38c0fa9_Frame%202087326486.svg',
    text: '"Rasheed was a pleasure to work with. He built out our Groovekart site quickly and to spec. We will be back to use him again!"',
    clientName: 'Steven Sims',
    clientInfo: 'Verified Upwork Client',
    results: [
      { title: '5.0', text: null, isStar: true },
      { title: 'Fast', text: 'Delivery speed' },
      { title: '100%', text: 'Job success' }
    ],
    project: null,
    navIcon: 'https://cdn.prod.website-files.com/67449b182ce17a6b86b1d726/699830d2cecc16276f9148fb_Group%202087325261.svg'
  },
  {
    isBlack: false,
    logo: 'https://d1yei2z3i6k35z.cloudfront.net/2480677/69da7651dfa5c7.87932243_603459ac924304141037f63c_google-review-removebg-preview.png',
    categories: ['Website Design', 'App Design', 'Branding'],
    starIcon: 'https://cdn.prod.website-files.com/67449b182ce17a6b86b1d726/6996cc48de09c411d38c0fa9_Frame%202087326486.svg',
    text: '"The team was very solution-oriented, proactive, engaged, and came up with intelligent workarounds for our specific requirements."',
    clientName: 'Brynjar Glimsdal',
    clientInfo: 'Product Manager E-Mobility, Circle K',
    results: [
      { title: '5.0', text: 'Rating', isStar: true },
      { title: '60%', text: 'Reduction in time to market' },
      { title: '38+', text: 'Number of brands' }
    ],
    project: null,
    navIcon: 'https://cdn.prod.website-files.com/67449b182ce17a6b86b1d726/699830adce7164e7db656296_Mask%20group%20(3).svg'
  },
  {
    isBlack: true,
    logo: 'https://d1yei2z3i6k35z.cloudfront.net/2480677/69da7651dfa5c7.87932243_603459ac924304141037f63c_google-review-removebg-preview.png',
    categories: ['Website Design', 'App Design', 'Branding'],
    starIcon: 'https://cdn.prod.website-files.com/67449b182ce17a6b86b1d726/6996cc48de09c411d38c0fa9_Frame%202087326486.svg',
    text: '"They were extremely easy to work with."',
    clientName: 'Alexander Levit',
    clientInfo: null,
    results: [
      { title: '5.0', text: null, isStar: true },
      { title: '60%', text: 'Reduction in time to market' },
      { title: '38+', text: 'Number of brands' }
    ],
    project: null,
    navIcon: 'https://cdn.prod.website-files.com/67449b182ce17a6b86b1d726/699830adcf7665bdd0de47fd_Group%202087325262.svg'
  },
  {
    isBlack: false,
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Upwork-logo.svg/3840px-Upwork-logo.svg.png',
    categories: ['Website Design', 'Funnel', 'Branding'],
    starIcon: 'https://cdn.prod.website-files.com/67449b182ce17a6b86b1d726/6996cc48de09c411d38c0fa9_Frame%202087326486.svg',
    text: '"Awesome to work with. Communication was great and the job was done to perfection. 5 stars"',
    clientName: 'Justin Wright',
    clientInfo: 'Verified Upwork Client',
    results: [
      { title: '5.0', text: null, isStar: true },
      { title: 'Perfect', text: 'Job completion' },
      { title: '100%', text: 'Job success' }
    ],
    project: null,
    navIcon: 'https://cdn.prod.website-files.com/67449b182ce17a6b86b1d726/699830add8dae04e23aa0742_Mask%20group%20(4).svg'
  },
  {
    isBlack: true,
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Upwork-logo.svg/3840px-Upwork-logo.svg.png',
    categories: ['Website Design', 'Branding', 'Strategy'],
    starIcon: 'https://cdn.prod.website-files.com/67449b182ce17a6b86b1d726/6996cc48de09c411d38c0fa9_Frame%202087326486.svg',
    text: '"Absolutely one of the best people I have worked with in the outsourcing world. Rasheed was fast and efficient and beat my deadline by numerous days. I will rehire him again."',
    clientName: 'Brinley Barton',
    clientInfo: 'Verified Upwork Client',
    results: [
      { title: '5.0', text: null, isStar: true },
      { title: 'Days', text: 'Ahead of deadline' },
      { title: '100%', text: 'Job success' }
    ],
    project: null,
    navIcon: 'https://cdn.prod.website-files.com/67449b182ce17a6b86b1d726/699830ad357af7c68557c20f_Layer_1.svg'
  },
  {
    isBlack: false,
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Upwork-logo.svg/3840px-Upwork-logo.svg.png',
    categories: ['Website Design', 'Funnel', 'Strategy'],
    starIcon: 'https://cdn.prod.website-files.com/67449b182ce17a6b86b1d726/6996cc48de09c411d38c0fa9_Frame%202087326486.svg',
    text: '"Rasheed works really hard to make you happy!! He is very quick to respond and his turnaround time is great too!! I will continue to hire Rasheed for many more projects."',
    clientName: 'Barb Cristina',
    clientInfo: 'Verified Upwork Client',
    results: [
      { title: '5.0', text: null, isStar: true },
      { title: 'Fast', text: 'Response time' },
      { title: '100%', text: 'Job success' }
    ],
    project: null,
    navIcon: 'https://cdn.prod.website-files.com/67449b182ce17a6b86b1d726/699830adadfd9845374b5403_Mask%20group%20(5).svg'
  },
  {
    isBlack: true,
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Upwork-logo.svg/3840px-Upwork-logo.svg.png',
    categories: ['Website Design', 'Branding', 'Strategy'],
    starIcon: 'https://cdn.prod.website-files.com/67449b182ce17a6b86b1d726/6996cc48de09c411d38c0fa9_Frame%202087326486.svg',
    text: '"Rasheed is amazing to work with, attentive and with genuine focus towards exceeding expectations. Talented and clever in his trade. Highly recommend."',
    clientName: 'Ed Scott',
    clientInfo: 'Verified Upwork Client',
    results: [
      { title: '5.0', text: null, isStar: true },
      { title: 'Top', text: 'Rated freelancer' },
      { title: '100%', text: 'Job success' }
    ],
    project: null,
    navIcon: 'https://cdn.prod.website-files.com/67449b182ce17a6b86b1d726/699bc8763daa3c06f8f18dbf_Frame%20(18).svg'
  }
];

const TestimonialSection = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [progress, setProgress] = useState(0);
  const DURATION = 4000;
  
  useEffect(() => {
    let startTime = performance.now();
    let rafId: number;

    const frame = (now: number) => {
      const elapsed = now - startTime;
      const pct = Math.min(100, (elapsed / DURATION) * 100);
      setProgress(pct);
      
      if (pct < 100) {
        rafId = requestAnimationFrame(frame);
      } else {
         setActiveTab(prev => (prev + 1) % tabsData.length);
      }
    };
    
    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, [activeTab]);

  return (
    <section className="w-full bg-transparent py-10 sm:py-[80px] px-3 sm:px-6 font-sans">
      <div className="max-w-[1200px] mx-auto flex flex-col gap-10 sm:gap-[92px]">
      
        {/* Heading */}
        <div className="flex flex-col items-center sm:items-start md:items-center text-center">
          <h2 className="text-[clamp(1.6rem,6.6vw,2rem)] sm:text-[54px] md:text-[68px] font-bold leading-[1.1] tracking-[-0.04em] text-black m-0">
            Real results. Real stories.
          </h2>
          <h2 className="text-[clamp(1.6rem,6.6vw,2rem)] sm:text-[54px] md:text-[68px] font-bold leading-[1.1] tracking-[-0.04em] text-gray-400 m-0">
            See why clients trust <span className="font-ivyoradisplay text-black ml-1 sm:ml-2">Smart Digital Idea.</span>
          </h2>
        </div>

        {/* Tabs Wrapper */}
        <div className="w-full max-w-[1080px] mx-auto relative pt-[90px]">
          
          {/* Fixed-height container prevents layout shift between slides */}
          <div className="relative overflow-visible" style={{ minHeight: 'clamp(420px, 60vw, 580px)' }}>
            <AnimatePresence mode="wait">
              <m.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="relative flex justify-center items-center w-full"
              >
                {/* Background Cards */}
                <div className="absolute top-[-90px] w-[90%] h-[400px] bg-[#f1f1f1] rounded-[16px] z-[2] shadow-[0_-4px_20px_rgba(0,0,0,0.03)] border border-black/5"></div>
                <div className={`absolute top-[-68px] w-[95%] h-[400px] rounded-[16px] z-[2] shadow-[0_-4px_25px_rgba(0,0,0,0.05)] border border-black/5 transition-colors duration-300 ${tabsData[activeTab].isBlack ? 'bg-[#e6e6e6]' : 'bg-[#010101]'}`}></div>

                {/* Main Card */}
                <div className={`relative z-[3] flex flex-col gap-3 sm:gap-6 w-full rounded-[16px] h-[420px] sm:h-[560px] p-[16px_8px_8px] sm:p-[24px_12px_12px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.08)] border border-black/5 transition-colors duration-300 ${
                  tabsData[activeTab].isBlack ? 'bg-[#010101]' : 'bg-[#f1f1f1]'
                }`}>
                  
                  {/* Top Bar */}
                  <div className="flex justify-between items-center px-4">
                    <div className="flex flex-wrap items-center gap-6">
                      <img src={tabsData[activeTab].logo} alt="Logo" className="h-[32px] sm:h-[47px] w-auto object-contain" loading="lazy" decoding="async" />
                      <div className="flex flex-wrap items-center gap-3">
                        {tabsData[activeTab].categories.map((cat, i) => (
                          <React.Fragment key={i}>
                            <div className={`text-[13px] md:text-[16px] font-normal ${tabsData[activeTab].isBlack ? 'text-white/70' : 'text-black/55'}`}>
                              {cat}
                            </div>
                            {i < tabsData[activeTab].categories.length - 1 && (
                              <div className={`w-[5px] h-[5px] rounded-full shrink-0 ${tabsData[activeTab].isBlack ? 'bg-white' : 'bg-[#797979]'}`}></div>
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                    <img 
                      src={tabsData[activeTab].starIcon} 
                      alt="Stars" 
                      className={`w-[96px] h-[20px] hidden md:block shrink-0 ${tabsData[activeTab].isBlack ? 'invert' : ''}`}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  {/* Bottom Content */}
                  <div className={`flex flex-col gap-3 sm:gap-6 rounded-[12px] flex-1 overflow-y-auto p-[12px] sm:p-[24px] md:p-[24px_40px] shadow-sm transition-colors duration-300 ${
                    tabsData[activeTab].isBlack ? 'bg-[#181818]' : 'bg-white'
                  }`}>
                    
                    {/* Text */}
                    <div className={`text-[15px] sm:text-[clamp(20px,3vw,32px)] leading-[1.4] transition-colors line-clamp-5 sm:line-clamp-none ${tabsData[activeTab].isBlack ? 'text-white' : 'text-black'}`}>
                      {tabsData[activeTab].text}
                    </div>

                    {/* Client Info */}
                    <div className="flex flex-wrap items-center gap-[12px]">
                      <div className={`text-[15px] sm:text-[18px] font-medium transition-colors ${tabsData[activeTab].isBlack ? 'text-white' : 'text-black'}`}>
                        {tabsData[activeTab].clientName}
                      </div>
                      {tabsData[activeTab].clientInfo && (
                         <div className={`text-[16px] font-normal transition-colors ${tabsData[activeTab].isBlack ? 'text-white/60' : 'text-black/55'}`}>
                           {tabsData[activeTab].clientInfo}
                         </div>
                      )}
                    </div>

                    {/* Project/Results Grid */}
                    <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mt-auto w-full">
                      
                      <div className="flex flex-wrap items-end gap-6 md:gap-[42px]">
                        {tabsData[activeTab].results.map((res, i) => (
                          <div key={i} className="flex flex-col gap-1 md:gap-2.5">
                            <div className={`font-ivyoradisplay text-[24px] sm:text-[32px] md:text-[40px] font-medium leading-[0.9] transition-colors ${tabsData[activeTab].isBlack ? 'text-white' : 'text-black'}`}>
                              {res.title}
                            </div>
                            {res.text && (
                              <div className={`text-[14px] leading-[1.28] transition-colors ${tabsData[activeTab].isBlack ? 'text-white/60' : 'text-black/54'}`}>
                                {res.text}
                              </div>
                            )}
                            {res.isStar && (
                               <img src="https://cdn.prod.website-files.com/67449b182ce17a6b86b1d726/69a7f6d239eb830aa7907708_Frame%202147241076.svg" alt="Rating" className="w-[127px] h-[23px] mt-2" loading="lazy" decoding="async" />
                            )}
                          </div>
                        ))}
                      </div>

                      {/* Project Card */}
                      {tabsData[activeTab].project && (
                         <div className="flex items-center gap-4 bg-[#f7f7f7] rounded-[12px] p-2.5 w-full max-w-[365px] shrink-0 border border-black/5 shadow-sm">
                            <div className="w-[118px] shrink-0">
                               <img src={tabsData[activeTab].project.img} alt="Project" className="w-full rounded-[8px] block shadow-sm" loading="lazy" decoding="async" />
                            </div>
                            <div className="flex flex-col">
                               <h3 className="text-[#636363] text-[18px] md:text-[20px] font-normal tracking-[-0.2px] m-0 mb-1 opacity-80">
                                 {tabsData[activeTab].project.title}
                               </h3>
                               <div className="text-[14px] md:text-[16px] font-normal tracking-[-0.16px] text-black">
                                 {tabsData[activeTab].project.text}
                               </div>
                            </div>
                         </div>
                      )}

                    </div>

                  </div>
                </div>
              </m.div>
            </AnimatePresence>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-[3px] bg-[#e0e0e0] rounded-[2px] overflow-hidden mt-12 mb-4">
            <div 
              className="h-full bg-[#010101] rounded-[2px] transition-all duration-[50ms] ease-linear"
              style={{ width: `${progress}%` }}
            ></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;

