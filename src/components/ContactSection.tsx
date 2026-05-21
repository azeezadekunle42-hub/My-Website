import { useState } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, User, Building2, Phone, DollarSign, ArrowRight, Mail, MessageSquare } from 'lucide-react';
import AnimatedText from './AnimatedText';

const revenueOptions = [
  { label: '$0 – $5k', value: '0-5k' },
  { label: '$5k – $10k', value: '5k-10k' },
  { label: '$10k – $20k', value: '10k-20k' },
  { label: '$20k+', value: '20k+' },
];

const nicheOptions = [
  'HVAC',
  'Plumbing',
  'Roofing',
  'Electrical',
  'Landscaping',
  'Cleaning Services',
  'Pest Control',
  'Painting',
  'Flooring',
  'General Contractor',
  'Home Remodeling',
  'Solar Energy',
];

const ContactSection = () => {
  const labelClasses = "text-black/60 font-bold text-[12px] uppercase tracking-[0.1em] flex items-center gap-2 mb-2 ml-1";

  return (
    <section id="contact" className="w-full pt-12 md:pt-16 pb-20 md:pb-28 bg-white relative overflow-hidden">
      {/* Background Subtle Gradient */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-sky-50 rounded-full blur-[140px] -mr-80 -mt-80 opacity-60" />
      
      <div className="w-full max-w-[1240px] mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-start">
          
          {/* Left - Copy (span 6) */}
          <div className="lg:col-span-6 flex flex-col gap-8 lg:sticky lg:top-24 order-2 lg:order-1">
            <div className="flex flex-col gap-5">
              <m.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 w-fit"
              >
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-emerald-700 text-[11px] font-bold uppercase tracking-widest">Available for new projects</span>
              </m.div>
              
              <AnimatedText
                as="h2"
                text="Let's build your next incredible project together."
                className="text-3xl sm:text-4xl md:text-5xl lg:text-[48px] font-bold leading-[1.1] tracking-[-0.03em] text-black max-w-[500px]"
                mode="word"
              />
            </div>

            <m.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-black/60 text-[20px] md:text-[22px] leading-[1.5] max-w-sm font-medium font-sans"
            >
              Ready to scale your business? Share your vision and let's craft a strategic funnel that converts visitors into loyal customers.
            </m.p>

            <div className="flex flex-col gap-5 mt-2">
              <m.div 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex items-center gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-zinc-50 border border-zinc-100 flex items-center justify-center text-black/60">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-black/40 text-[11px] uppercase font-bold tracking-wider">Fast Response — Email</span>
                  <a href="mailto:Skydigital4u@gmail.com" className="text-black font-bold hover:text-black/60 transition-colors">Skydigital4u@gmail.com</a>
                </div>
              </m.div>

              <m.div 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex items-center gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-zinc-50 border border-zinc-100 flex items-center justify-center text-black/60">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-black/40 text-[11px] uppercase font-bold tracking-wider">WhatsApp (Fast Response)</span>
                  <a href="https://wa.me/2348132997015" target="_blank" rel="noopener noreferrer" className="text-black font-bold hover:text-black/60 transition-colors">
                    +2348132997015
                  </a>
                </div>
              </m.div>
            </div>

            <m.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex items-center gap-4 pt-10 border-t border-zinc-100 mt-2"
            >
              <div className="flex -space-x-3">
                {['https://framerusercontent.com/images/ARmQOa71EvidN3oYWq9jWzn9OE.jpg',
                  'https://framerusercontent.com/images/W7oQ4BScxWhGC5oVOzKGxVGAD4.jpg',
                  'https://framerusercontent.com/images/UqrSyX3j0KDY0YY2JZCQuc7Wzzg.jpg'].map((url, i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden bg-zinc-100 shadow-sm">
                    <img src={url} alt="" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <div className="flex flex-col">
                <span className="text-sm text-black font-bold tracking-tight">Trusted by 99+ experts</span>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="text-yellow-400 w-3 h-3 fill-yellow-400">★</div>
                  ))}
                </div>
              </div>
            </m.div>
          </div>

          {/* Right - Form (span 6) */}
          <m.div
            className="lg:col-span-6 order-1 lg:order-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="bg-white rounded-[32px] border border-zinc-100 overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.08)]">
              <iframe
                src="https://websiteserviceconatct.lovable.app"
                title="Project Inquiry Form"
                style={{
                  width: '100%',
                  minHeight: '1400px',
                  border: 0,
                  display: 'block',
                }}
                loading="lazy"
                allow="clipboard-write"
              />
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
