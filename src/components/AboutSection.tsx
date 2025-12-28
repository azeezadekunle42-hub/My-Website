import React, { useState } from 'react';

const AboutSection = () => {
  const [showAllWork, setShowAllWork] = useState(false);

  const workHistory = [
    {
      company: 'Nexus Technology',
      role: 'Full-Stack Designer',
      period: '2012-2024'
    },
    {
      company: 'Digital Ventures',
      role: 'Senior UI/UX Designer',
      period: '2010-2012'
    },
    {
      company: 'Creative Labs',
      role: 'Product Designer',
      period: '2008-2010'
    }
  ];

  const socialLinks = [
    { icon: '𝕏', label: 'Twitter', count: '347' },
    { icon: '💼', label: 'LinkedIn' },
    { icon: '🌐', label: 'Dribbble' },
    { icon: '📷', label: 'Instagram' },
    { icon: '⚡', label: 'Threads' }
  ];

  return (
    <section className="relative bg-white py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6">
      {/* Background Grid */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="about-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(156, 163, 175, 0.3)" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#about-grid)" />
        </svg>
      </div>

      <div className="mx-auto relative z-10 max-w-full sm:max-w-[90%] md:max-w-[85%] lg:max-w-[80%]">
        {/* Heading */}
        <div className="mb-8 sm:mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium" style={{ 
            fontFamily: 'system-ui, -apple-system, sans-serif',
            lineHeight: '1.1',
            letterSpacing: '-0.02em'
          }}>
            <span className="text-gray-400">Designing experiences</span>
            <br />
            <span className="text-black font-semibold">that solve real problems.</span>
          </h2>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 md:gap-16">
          {/* Left Column - Image and Info */}
          <div>
            {/* Profile Image with Social Links */}
            <div className="relative mb-4 sm:mb-6 group">
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden aspect-[3/4] max-w-full sm:max-w-md shadow-2xl">
                <img 
                  src="https://framerusercontent.com/images/pKKKvDTDIMbGXt4SKNGc5PEgrkU.jpg" 
                  alt="Joseph Alexander" 
                  className="w-full h-full object-cover"
                />
                
                {/* Social Links Overlay */}
                <div className="absolute bottom-3 sm:bottom-6 left-3 sm:left-6 right-3 sm:right-6 flex items-center gap-2 sm:gap-3 flex-wrap">
                  {socialLinks.map((social, idx) => (
                    <button
                      key={idx}
                      className="flex items-center gap-1.5 sm:gap-2 bg-black/80 backdrop-blur-sm text-white px-2.5 sm:px-4 py-1.5 sm:py-2.5 rounded-full hover:bg-black transition-all shadow-lg hover:scale-105 text-xs sm:text-sm"
                    >
                      <span>{social.icon}</span>
                      {social.count && <span className="text-xs font-medium">{social.count}</span>}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Name and Title */}
            <div className="mb-6 sm:mb-8">
              <h3 className="text-2xl sm:text-3xl font-semibold mb-1">Joseph Alexander</h3>
              <p className="text-base sm:text-lg text-gray-600">Full-stack Designer</p>
            </div>

            {/* Work History */}
            <div className="max-w-full sm:max-w-md">
              <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">My work history</h4>
              <div className="relative pb-2">
                <div className="space-y-2 sm:space-y-3 relative z-30">
                  {workHistory.slice(0, showAllWork ? workHistory.length : 1).map((job, idx) => (
                    <div 
                      key={idx}
                      className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-5 border border-gray-200 hover:shadow-lg transition-all shadow-md relative"
                    >
                      <div className="flex items-start justify-between gap-3 sm:gap-4">
                        <div className="flex-1 min-w-0">
                          <h5 className="font-semibold text-base sm:text-lg mb-1">{job.company}</h5>
                          <p className="text-gray-600 text-xs sm:text-sm">{job.role}</p>
                        </div>
                        <span className="text-xs sm:text-sm text-gray-500 font-medium whitespace-nowrap flex-shrink-0">{job.period}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Stacked cards peek effect - shows 2 cards behind */}
                {!showAllWork && workHistory.length > 1 && (
                  <>
                    {/* Second card peek */}
                    <div 
                      className="absolute left-2 right-2 h-4 bg-white rounded-t-2xl border-t border-x border-gray-200 shadow-sm pointer-events-none z-20"
                      style={{ bottom: '6px' }}
                    ></div>
                    {/* Third card peek */}
                    <div 
                      className="absolute left-4 right-4 h-4 bg-white rounded-t-2xl border-t border-x border-gray-200 shadow-sm pointer-events-none z-10"
                      style={{ bottom: '2px' }}
                    ></div>
                  </>
                )}
              </div>

              {workHistory.length > 1 && (
                <button 
                  onClick={() => setShowAllWork(!showAllWork)}
                  className="mt-6 mx-auto flex items-center gap-2 text-sm font-semibold hover:gap-3 transition-all bg-white rounded-full px-5 py-2.5 border border-gray-200 shadow-md hover:shadow-lg"
                >
                  <span>{showAllWork ? 'Show less' : 'Show all'}</span>
                  <div className="w-5 h-5 rounded-full bg-black flex items-center justify-center">
                    <svg 
                      width="12" 
                      height="12" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="white" 
                      strokeWidth="3"
                      className={`transition-transform ${showAllWork ? 'rotate-180' : ''}`}
                    >
                      <path d="M19 9l-7 7-7-7"/>
                    </svg>
                  </div>
                </button>
              )}
            </div>
          </div>

          {/* Right Column - About Text */}
          <div className="space-y-6 sm:space-y-8">
            <div>
              <h4 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4">
                I love turning ideas into something real through design.
              </h4>
              <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                What started as a hobby turned into a career when I discovered how design can make things both look great and work better.
              </p>
            </div>

            <div>
              <h4 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4">
                I focus on creating user interfaces that serve a real purpose
              </h4>
              <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                <span className="font-semibold text-black">– making sure they're not just pretty, but actually solve problems.</span> Whether I'm working on a mobile app or a website, my goal is to make something that feels natural and easy to use.
              </p>
            </div>

            <div>
              <h4 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4">
                I'm a bit of a perfectionist when it comes to the small stuff,
              </h4>
              <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                but I think that's what makes good design great. This attention to detail helps me build strong relationships with clients, as they know I'll put the same care into their project that they would.
              </p>
            </div>

            {/* Signature */}
            <div className="pt-8">
              <svg width="180" height="100" viewBox="0 0 180 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path 
                  d="M 15 65 Q 20 35, 35 45 Q 45 55, 55 45 Q 65 35, 75 50 L 85 45 M 25 70 L 35 75 Q 45 80, 55 72 M 90 40 Q 100 25, 115 35 L 120 50 Q 125 60, 130 50 M 135 35 Q 145 45, 155 40 L 165 55" 
                  stroke="black" 
                  strokeWidth="2.5" 
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                  className="signature-path"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .signature-path {
          stroke-dasharray: 200;
          stroke-dashoffset: 200;
          animation: draw 2s ease-in-out forwards;
        }
        
        @keyframes draw {
          to {
            stroke-dashoffset: 0;
          }
        }
      `}</style>
    </section>
  );
};

export default AboutSection;

