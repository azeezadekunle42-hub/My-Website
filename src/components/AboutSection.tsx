import React, { useState } from 'react';
import { m, AnimatePresence, motion } from 'framer-motion';
import AnimatedText from './AnimatedText';

const AboutSection = () => {
  const [showAllWork, setShowAllWork] = useState(false);

  const workHistory = [
    {
      company: 'NeoLife International',
      role: 'Senior Manager',
      period: '2018 Till Present'
    },
    {
      company: 'Upwork.com',
      role: 'Top Rated Freelancer',
      period: '2020 Till Present'
    },
    {
      company: 'fiverr.com',
      role: 'Level 2 Seller',
      period: '2018 Till Present'
    },
    {
      company: 'Broadview Professional Services (Canada)',
      role: 'Website and Sales Funnel Expert',
      period: '2025 Till Present'
    },
    {
      company: 'Taxdoctorng',
      role: 'Website and Sales Funnel Expert',
      period: '2025 Till Present'
    },
    {
      company: 'Arturo Johnson Consulting',
      role: 'Website And Sales Funnel Expert',
      period: '2019 Till Present'
    },
    {
      company: 'Smart Digital idea',
      role: 'Creative Design Team Leader',
      period: '2017 Till Present'
    }
  ];

  const socialLinks = [
    { icon: 'tiktok', label: 'TikTok' },
    { icon: 'in', label: 'LinkedIn' },
    { icon: 'instagram', label: 'Instagram' },
    { icon: 'whatsapp', label: 'WhatsApp' },
    { icon: 'youtube', label: 'YouTube' },
    { icon: 'email', label: 'Email' }
  ];

  return (
    <section className="relative bg-white py-16 md:py-24">
      {/* Background Grid */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="about-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(156, 163, 175, 0.3)" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#about-grid)" />
        </svg>
      </div>

      <div className="mx-auto relative z-10 w-full px-4 sm:px-12 md:px-16 lg:px-20">
        {/* Heading */}
        <div className="mb-8 sm:mb-12 md:mb-16">
          <AnimatedText
            as="h2"
            text="Designing experiences"
            className="text-[clamp(1.575rem,7.5vw,4rem)] font-medium text-[#808080]"
            style={{
              fontFamily: '"Switzer", sans-serif',
              lineHeight: '95%',
              letterSpacing: '-0.03em'
            }}
            mode="word"
          />
          <AnimatedText
            as="h2"
            text="that solve real problems."
            className="text-[clamp(1.575rem,7.5vw,4rem)] font-extrabold text-[#000000]"
            style={{
              fontFamily: '"Switzer", sans-serif',
              lineHeight: '95%',
              letterSpacing: '-0.03em'
            }}
            mode="word"
            delay={0.2}
          />
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 md:gap-16">
          {/* Left Column - Image and Info */}
          <m.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            style={{ willChange: "transform, opacity" }}
          >
            {/* Profile Image with Social Links */}
            <div className="relative mb-4 sm:mb-6 group">
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden aspect-[3/4] max-w-full sm:max-w-md shadow-2xl">
                <img
                  src="https://d1yei2z3i6k35z.cloudfront.net/2242321/69fb66c82f6d77.47623492_azeezadekunlewebsitedesignexpert.jpg"
                  alt="Azeez Adekunle"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />

                {/* Social Links Overlay */}
                <div className="absolute bottom-3 sm:bottom-6 left-3 sm:left-6 right-3 sm:right-6 flex items-center gap-2 sm:gap-3 flex-wrap">
                  {socialLinks.map((social, idx) => (
                    <a 
                      key={idx} 
                      href={social.icon === 'whatsapp' ? 'https://wa.me/2348132997015' : '/contact'}
                      target={social.icon === 'whatsapp' ? '_blank' : '_self'}
                      rel={social.icon === 'whatsapp' ? 'noopener noreferrer' : ''}
                    >
                      <button
                        aria-label={`Visit my ${social.label}`}
                        className="flex items-center gap-1.5 sm:gap-2 bg-black/80 backdrop-blur-sm text-white px-2.5 sm:px-4 py-1.5 sm:py-2.5 rounded-full hover:bg-black transition-all shadow-lg hover:scale-105 text-xs sm:text-sm"
                      >
                        {social.icon === 'tiktok' && (
                          <>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.9-.32-1.9-.23-2.71.32-.86.62-1.33 1.66-1.3 2.72.01 1.05.7 2.05 1.67 2.48.96.44 2.12.35 2.99-.24.77-.55 1.22-1.48 1.23-2.43-.02-3.89-.04-7.78-.04-11.67z" />
                            </svg>
                            {social.count && <span className="text-xs font-medium">{social.count}</span>}
                          </>
                        )}
                        {social.icon === 'in' && (
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                          </svg>
                        )}
                        {social.icon === 'dribbble' && (
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 0C5.375 0 0 5.375 0 12s5.375 12 12 12 12-5.375 12-12S18.625 0 12 0zm8.5 6.5c1.438 1.75 2.312 3.938 2.438 6.313-2.563-.563-4.875-.563-6.875-.25.188-.438.313-.875.5-1.375 2.375-1 4.313-2.625 5.938-4.688zM12 2.063c2.188 0 4.188.75 5.813 2-1.5 1.875-3.25 3.375-5.438 4.313-1.313-2.375-2.75-4.5-4.375-6.313A9.863 9.863 0 0 1 12 2.063zm-6.5 1.375c1.563 1.75 3 3.875 4.313 6.188-2.563.813-5.313 1.188-8.188 1.188-.125 0-.25 0-.375-.063.375-2.938 1.813-5.5 4.25-7.313zM2.063 12v-.5c3.063 0 6-.438 8.75-1.313.313.625.625 1.313.875 2-3.375 1.063-6.125 3.125-8.25 6.125A9.934 9.934 0 0 1 2.063 12zm9.938 9.938c-2.25 0-4.313-.75-6-2 1.938-2.813 4.5-4.75 7.688-5.75.938 2.563 1.625 5.25 2.063 8.063a9.863 9.863 0 0 1-3.75-.313zm5.563-1.313c-.5-2.688-1.188-5.25-2.063-7.688 1.875-.313 3.938-.313 6.25.188a9.896 9.896 0 0 1-4.188 7.5z" />
                          </svg>
                        )}
                        {social.icon === 'instagram' && (
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                          </svg>
                        )}
                        {social.icon === 'whatsapp' && (
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                          </svg>
                        )}
                        {social.icon === 'youtube' && (
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                          </svg>
                        )}
                        {social.icon === 'email' && (
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                          </svg>
                        )}
                        {social.icon === 'threads' && (
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 14.5c-.85 2.368-2.758 3.25-5.894 3.25-3.136 0-5.043-.882-5.894-3.25-.425-1.184-.425-2.816 0-4C7.957 8.132 9.864 7.25 13 7.25c3.136 0 5.043.882 5.894 3.25.425 1.184.425 2.816 0 4z" />
                          </svg>
                        )}
                      </button>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Name and Title */}
            <div className="mb-6 sm:mb-8">
              <AnimatedText
                as="h3"
                text="Azeez Adekunle"
                className="text-2xl sm:text-3xl font-semibold mb-1"
                mode="word"
              />
              <AnimatedText
                as="p"
                text="Full-stack Designer"
                className="text-base sm:text-lg text-gray-600"
                mode="line"
                delay={0.2}
              />
            </div>

            {/* Work History */}
            <div className="max-w-full sm:max-w-md">
              <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 uppercase tracking-wider text-gray-400">Design Experience</h4>
              <div className="relative min-h-[100px]">
                <AnimatePresence mode='popLayout'>
                  {workHistory.map((job, idx) => {
                    // Only show first 3 items in stack mode to avoid infinite pile up visually
                    if (!showAllWork && idx > 2) return null;

                    return (
                      <motion.div
                        key={job.company}
                        layout
                        initial={false}
                        animate={{
                          y: showAllWork ? 0 : idx * 10,
                          scale: showAllWork ? 1 : 1 - idx * 0.05,
                          zIndex: workHistory.length - idx,
                          opacity: 1,
                          position: !showAllWork && idx > 0 ? 'absolute' : 'relative',
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 300,
                          damping: 30
                        }}
                        style={{
                          top: !showAllWork && idx > 0 ? 0 : 'auto',
                          left: !showAllWork && idx > 0 ? 0 : 'auto',
                          right: !showAllWork && idx > 0 ? 0 : 'auto',
                        }}
                        className={`bg-white rounded-xl sm:rounded-2xl p-4 sm:p-5 border border-gray-200 shadow-md ${showAllWork ? 'mb-3' : ''} ${!showAllWork && idx > 0 ? 'shadow-sm' : 'hover:shadow-lg'}`}
                      >
                        <div className="flex items-start justify-between gap-3 sm:gap-4">
                          <div className="flex-1 min-w-0">
                            <h5 className="font-semibold text-base sm:text-lg mb-1">{job.company}</h5>
                            <p className="text-gray-600 text-xs sm:text-sm">{job.role}</p>
                          </div>
                          <span className="text-xs sm:text-sm text-gray-500 font-medium whitespace-nowrap flex-shrink-0">{job.period}</span>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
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
                      <path d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </button>
              )}
            </div>
          </m.div>

          {/* Right Column - About Text */}
          <div className="space-y-6 sm:space-y-8">
            <div>
              <AnimatedText
                as="h3"
                text="I love turning ideas into something real through design."
                className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4"
                mode="word"
              />
              <AnimatedText
                as="p"
                text="What started as a hobby turned into a career when I discovered how design can make things both look great and work better."
                className="text-base sm:text-lg text-gray-600 leading-relaxed"
                mode="line"
                delay={0.2}
              />
            </div>

            <div>
              <AnimatedText
                as="h3"
                text="I focus on creating user interfaces that serve a real purpose"
                className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4"
                mode="word"
              />
              <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                <span className="font-semibold text-black">– making sure they're not just pretty, but actually solve problems.</span> Whether I'm working on a Website or Sales Funnel, my goal is to make something that feels natural and easy to use.
              </p>
            </div>

            <div>
              <AnimatedText
                as="h3"
                text="I'm a bit of a perfectionist when it comes to the small stuff,"
                className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4"
                mode="word"
              />
              <AnimatedText
                as="p"
                text="but I think that's what makes good design great. This attention to detail helps me build strong relationships with clients, as they know I'll put the same care into their project that they would."
                className="text-base sm:text-lg text-gray-600 leading-relaxed"
                mode="line"
                delay={0.2}
              />
            </div>

            <div className="-mt-6 sm:-mt-8">
              <img
                src="https://d1yei2z3i6k35z.cloudfront.net/2242321/69fb6aac5b2d29.34480241_AzeezAdekunlewebsitedesignexpert2.png"
                alt="Signature"
                className="h-20 sm:h-24 w-auto object-contain"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
