import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "How long does a typical project take to complete?",
    answer: "Project timelines vary based on scope and complexity. A landing page typically takes 1-2 weeks, while a full brand identity or web application can take 4-8 weeks. I'll provide a detailed timeline during our initial consultation."
  },
  {
    question: "Do you work with startups or only established companies?",
    answer: "I work with both! Whether you're a startup looking to establish your brand or an established company needing a refresh, I'm here to help you achieve your goals."
  },
  {
    question: "Can we have a discovery call before making a decision?",
    answer: "Absolutely! I offer free discovery calls to discuss your project, understand your needs, and see if we're a good fit. No pressure, just a friendly conversation."
  },
  {
    question: "What sets you apart from other designers?",
    answer: "I combine strategic thinking with pixel-perfect execution. I don't just make things look pretty – I create designs that drive results and align with your business goals."
  },
  {
    question: "Do you offer ongoing support after project completion?",
    answer: "Yes! I offer maintenance packages and ongoing support to ensure your design continues to perform. I'm invested in your long-term success."
  }
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 px-4 md:px-8 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Left Column - FAQ */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
              Your questions<br />
              <span className="text-muted-foreground">answered.</span>
            </h2>
            
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div 
                  key={index}
                  className="border-b border-border pb-4"
                >
                  <button
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    className="flex items-center justify-between w-full text-left"
                  >
                    <span className="text-sm font-medium text-foreground pr-4">
                      {faq.question}
                    </span>
                    <ChevronDown 
                      className={`w-4 h-4 text-muted-foreground flex-shrink-0 transition-transform ${
                        openIndex === index ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  
                  {openIndex === index && (
                    <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
                      {faq.answer}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
          
          {/* Right Column - CTA Card */}
          <div className="flex items-center">
            <div className="bg-card border border-border rounded-2xl p-8 w-full">
              <p className="text-sm text-muted-foreground mb-2">Still not sure?</p>
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Book a free discovery call.
              </h3>
              <p className="text-sm text-muted-foreground mb-6">
                Let's chat about your project and see how I can help you achieve your goals. No commitment required.
              </p>
              <button className="bg-primary text-primary-foreground rounded-full px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity">
                Schedule a call
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
