import { useState } from 'react';

const mockups = [
  {
    title: 'BOOK <br /> FUNNEL',
    description: 'Establish your authority with a premium book funnel designed to turn readers into high-ticket clients and build your legacy.',
    image: 'https://www.conversionstudio.co/hosted/images/63/e0a1e314654ba4b0ef87b85a7aaea7/1.png',
    id: 'img-22164',
    titleData: 'mockup1'
  },
  {
    title: 'SALES <br /> FUNNEL',
    description: 'Convert visitors into loyal customers with high-converting sales funnels strategically built for lead generation and maximum ROI.',
    image: 'https://www.conversionstudio.co/hosted/images/dd/b01453cdc74865b1d26036a14776aa/2.png',
    id: 'img-26917',
    titleData: 'mockup2'
  },
  {
    title: 'WEBSITE <br /> DESIGN',
    description: 'Transform your brand with a bespoke, high-end website design that reflects your excellence and positions you as a category leader.',
    image: 'https://d1yei2z3i6k35z.cloudfront.net/2242321/69fdb7c63b0a24.35502237_azeezadekunlewebdesignexpert3.png',
    id: 'tmp_image-21059',
    titleData: 'mockup3'
  }
];

const ExpertiseSection = () => {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  return (
    <section className="expertise-section bg-[#F1F4F8] py-[40px] px-5 overflow-x-hidden">
      <div className="containerInner mx-auto max-w-[1380px]">
        {/* Header Row */}
        <div className="row flex flex-col items-center text-center mb-10 w-full md:w-[60%] mx-auto">
          <div className="col-md-12">
            <div className="mb-8">
              <img 
                src="https://www.conversionstudio.co/hosted/images/46/1ad1f52b534eb6b9ce9d4c54887e72/Group-770977.svg" 
                className="w-[200px] md:w-[250px] max-w-full mx-auto" 
                alt="Logo" 
              />
            </div>
            <h1 className="text-[32px] md:text-[56px] font-medium leading-[1.05] text-black mb-6 font-sans">
              Your expertise deserves better than <span className="italic">forgettable.</span>
            </h1>
            <p className="mb-6 tracking-tight">
              Your expertise is premium. But the generic template you're using makes you look forgettable and cheap. It's embarrassing when your online presence doesn't reflect the quality of your work, costing you trust and sales before a visitor even scrolls. <br /><br />
              The antidote is a bespoke funnel, strategically designed to position you as the authority you are. See how we've helped other experts escape the template trap and own their category.
            </p>
          </div>
        </div>

        {/* Websites Row */}
        <div className="row flex flex-wrap -mx-[15px] pt-10 pb-5 overflow-hidden">
          {mockups.map((mockup, idx) => (
            <div 
              key={idx} 
              className="col-md-4 w-full md:w-1/3 px-[15px] mb-12 md:mb-0"
              onMouseEnter={() => setActiveIdx(idx)}
              onMouseLeave={() => setActiveIdx(null)}
              onClick={() => setActiveIdx(activeIdx === idx ? null : idx)}
            >
              <div className="col-inner">
                {/* Mockup Frame */}
                <div 
                  className={`elImageWrapper relative h-[400px] md:h-[612px] rounded-[10px] bg-cover bg-no-repeat bg-top cursor-pointer overflow-hidden mb-6 ${activeIdx === idx ? 'scrolling' : ''}`}
                  style={{ 
                    backgroundImage: `url(${mockup.image})`,
                    transitionDuration: activeIdx === idx ? '15s' : '5s',
                    willChange: 'background-position'
                  }}
                >
                </div>

                {/* Heading and Button Row - Perfectly Centered Vertically */}
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div 
                    className="project-title text-[18px] md:text-[20px] font-bold tracking-[2.5px] text-black uppercase leading-[1.2]" 
                    style={{ fontFamily: '"Outfit", sans-serif' }}
                    dangerouslySetInnerHTML={{ __html: mockup.title }}
                  />
                  
                  <div className="flex-shrink-0 inline-flex items-center gap-2 bg-[#EAE1C8] text-black text-[12px] md:text-[13px] font-bold py-[8px] md:py-[10px] px-[12px] md:px-[15px] rounded-full cursor-default pointer-events-none" style={{ fontFamily: '"Outfit", sans-serif' }}>
                    <span>Hover to Scroll</span>
                    <i className="fas fa-arrow-circle-right text-[15px] md:text-[16px] -rotate-90"></i>
                  </div>
                </div>

                {/* Description */}
                <div className="text-left">
                  <div className="project-desc text-[15px] md:text-[16px] leading-[1.6] text-[#666] font-normal" style={{ fontFamily: '"Outfit", sans-serif' }}>
                    {mockup.description}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .expertise-section {
          background-color: #ffffff;
          padding-top: 100px !important;
          border-bottom: 1px solid #E5E7EB;
        }

        .expertise-section .containerInner {
          background: transparent;
        }

        .elImageWrapper {
          background-position: top center;
          transition-property: background-position;
          transition-timing-function: ease-in-out;
          border: 1px solid #E5E7EB;
        }

        .elImageWrapper.scrolling {
          background-position: bottom center !important;
        }

        .expertise-section h1 { color: #000000 !important; }
        .expertise-section h2 { color: #000000 !important; }
        .expertise-section .project-title { color: #000000 !important; }
        .expertise-section .project-desc { color: #666666 !important; }

        @media (max-width: 991px) {
          .expertise-section {
            padding-top: 80px !important;
          }
          .elImageWrapper {
            height: 420px !important;
          }
        }
      `}} />
    </section>
  );
};

export default ExpertiseSection;
