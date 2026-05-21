import React, { useState } from 'react';
import { m, AnimatePresence } from 'framer-motion';

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "How long does a typical project take to complete?",
      answer: "Project timelines vary based on complexity. A simple project might take 2-3 weeks, while more comprehensive designs can take 1-2 months. I will provide a specific estimate after our initial consultation."
    },
    {
      question: "Can you work with my existing brand and designs?",
      answer: "Absolutely! I can work with your existing brand guidelines and design systems to ensure consistency across all touchpoints. I'll analyze your current assets and build upon them while maintaining your brand identity."
    },
    {
      question: "What makes your design process unique?",
      answer: "My process focuses on understanding your business goals first, then creating designs that solve real problems. I combine strategic thinking with attention to detail, ensuring every element serves a purpose beyond just looking good."
    },
    {
      question: "Do you offer ongoing support after the project is completed?",
      answer: "Yes! I offer ongoing support packages that include design updates, maintenance, and consultation. We can discuss what level of support makes sense for your needs after the initial project is complete."
    },
    {
      question: "How do you handle confidentiality and intellectual property rights?",
      answer: "I take confidentiality seriously and am happy to sign NDAs before we begin. All intellectual property rights are transferred to you upon project completion and final payment. Your designs, code, and assets are 100% yours."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className="relative bg-white py-16 md:py-24">
      {/* Background Grid */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="faq-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(156, 163, 175, 0.3)" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#faq-grid)" />
        </svg>
      </div>

      <div className="mx-auto relative z-10 w-full px-4 sm:px-12 md:px-16 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 md:gap-16 items-start">
          {/* Left Column - FAQ Accordion */}
          <div>
            <m.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              style={{ willChange: "transform, opacity" }}
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium mb-8 sm:mb-10 md:mb-12" style={{
                fontFamily: 'system-ui, -apple-system, sans-serif',
                lineHeight: '1.1',
                letterSpacing: '-0.02em'
              }}>
                <span className="text-black font-semibold">Send a quick message</span>
                <br />
                <span className="text-gray-400">to get your free consultation</span>
              </h2>
            </m.div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-gray-50 rounded-2xl border border-gray-200 overflow-hidden transition-all hover:shadow-md"
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full px-4 sm:px-6 py-4 sm:py-5 flex items-start justify-between gap-3 sm:gap-4 text-left transition-all"
                  >
                    <div className="flex items-start gap-3 sm:gap-4 flex-1">
                      {openIndex !== index && (
                        <span className="text-gray-400 font-medium text-xs sm:text-sm mt-1 flex-shrink-0">
                          0{index + 1}
                        </span>
                      )}
                      <h3 className="font-semibold text-base sm:text-lg flex-1">
                        {faq.question}
                      </h3>
                    </div>
                    <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center">
                      <m.svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        animate={{ rotate: openIndex === index ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        {openIndex === index ? (
                          <path d="M5 12h14" strokeLinecap="round" />
                        ) : (
                          <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                        )}
                      </m.svg>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {openIndex === index && (
                      <m.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                        style={{ willChange: "height, opacity" }}
                      >
                        <div className="px-4 sm:px-6 pb-4 sm:pb-5 pt-0">
                          <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                            {faq.answer}
                          </p>
                        </div>
                      </m.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - CTA Card */}
          <div className="lg:sticky lg:top-32">
            <m.div 
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="bg-white rounded-2xl sm:rounded-3xl border border-gray-200 p-6 sm:p-8 shadow-lg"
              style={{ willChange: "transform, opacity" }}
            >
              <div className="mb-4 sm:mb-6">
                <img
                  src="/logo.png"
                  alt="Azeez Adekunle"
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-2 border-gray-200"
                />
              </div>

              <h3 className="text-xl sm:text-2xl font-semibold mb-2 text-gray-600">
                Still not sure?
              </h3>
              <h4 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">
                Book a free discovery call.
              </h4>

              <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8 leading-relaxed">
                Learn more about how I work and how I can help you and your business take the next step.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
                <a href="/contact" className="group flex items-center justify-center gap-2 sm:gap-3 bg-black text-white px-5 sm:px-6 py-3 sm:py-4 rounded-full hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl hover:scale-105 font-semibold text-sm sm:text-base">
                  <svg width="18" height="18" className="sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  <span>Contact me Now</span>
                </a>

                <a
                  href="https://wa.me/2348132997015"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 text-gray-400 hover:text-gray-600 transition-colors font-medium text-sm sm:text-base text-center"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  <span>WhatsApp</span>
                </a>
              </div>
            </m.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;


