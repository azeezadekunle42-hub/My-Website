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

const ContactSection = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    business: '',
    phone: '',
    revenue: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Required';
    if (!formData.business.trim()) newErrors.business = 'Required';
    if (!formData.phone.trim()) newErrors.phone = 'Required';
    if (!formData.revenue) newErrors.revenue = 'Please select one';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);

    try {
      const response = await fetch('https://formspree.io/f/mrerzobo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setSubmitted(true);
      } else {
        alert("Oops! There was a problem submitting your form. Please try again.");
      }
    } catch (error) {
      alert("Oops! There was a problem submitting your form. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClasses = (field: string) =>
    `w-full bg-white/5 border-2 ${errors[field] ? 'border-red-500/80' : 'border-white/10'} rounded-2xl px-6 py-5 text-white text-[16px] font-medium placeholder:text-white/30 focus:outline-none focus:border-white focus:ring-0 transition-all duration-300 backdrop-blur-sm`;

  const labelClasses = "text-white/60 font-semibold text-[14px] uppercase tracking-widest flex items-center gap-2 mb-3 ml-1";

  return (
    <section id="contact" className="w-full py-24 md:py-32 bg-black relative overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-[120px] -mr-64 -mt-64" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-white/5 rounded-full blur-[100px] -ml-48 -mb-48" />

      <div className="w-full max-w-[1240px] mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          
          {/* Left - Copy (span 5) */}
          <div className="lg:col-span-5 flex flex-col gap-8 lg:sticky lg:top-36">
            <div className="flex flex-col gap-4">
              <m.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 w-fit"
              >
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-white/80 text-[11px] font-bold uppercase tracking-widest">Available for new projects</span>
              </m.div>
              
              <AnimatedText
                as="h2"
                text="Let's build your next incredible project together."
                className="text-4xl sm:text-5xl md:text-6xl lg:text-[72px] font-bold leading-[0.95] tracking-[-0.04em] text-white"
                mode="word"
              />
            </div>

            <m.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-white/50 text-[18px] md:text-[20px] leading-[1.6] max-w-sm font-medium"
              style={{ fontFamily: '"Instrument Serif", serif' }}
            >
              Ready to scale your business? Share your vision and let's craft a strategic funnel that converts visitors into loyal customers.
            </m.p>

            <div className="flex flex-col gap-6 mt-4">
              <m.div 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-white/40 text-[12px] uppercase font-bold tracking-wider">Email Me</span>
                  <a href="mailto:contact@smartdigitalidea.com" className="text-white font-bold hover:text-white/70 transition-colors">contact@smartdigitalidea.com</a>
                </div>
              </m.div>

              <m.div 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-white/40 text-[12px] uppercase font-bold tracking-wider">Follow Me</span>
                  <span className="text-white font-bold">@smartdigitalidea</span>
                </div>
              </m.div>
            </div>

            <m.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex items-center gap-4 pt-10 border-t border-white/10 mt-4"
            >
              <div className="flex -space-x-3">
                {['https://framerusercontent.com/images/ARmQOa71EvidN3oYWq9jWzn9OE.jpg',
                  'https://framerusercontent.com/images/W7oQ4BScxWhGC5oVOzKGxVGAD4.jpg',
                  'https://framerusercontent.com/images/UqrSyX3j0KDY0YY2JZCQuc7Wzzg.jpg'].map((url, i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-black overflow-hidden bg-zinc-800 shadow-xl">
                    <img src={url} alt="" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <div className="flex flex-col">
                <span className="text-sm text-white font-bold tracking-tight">Trusted by 99+ experts</span>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="text-yellow-400 w-3 h-3 fill-yellow-400">★</div>
                  ))}
                </div>
              </div>
            </m.div>
          </div>

          {/* Right - Form (span 7) */}
          <m.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <m.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white rounded-[40px] p-12 md:p-16 flex flex-col items-center justify-center text-center min-h-[600px] gap-8 shadow-[0_40px_100px_rgba(255,255,255,0.05)]"
                >
                  <div className="w-24 h-24 rounded-full bg-emerald-50 flex items-center justify-center">
                    <CheckCircle2 className="w-12 h-12 text-emerald-500" />
                  </div>
                  <div className="flex flex-col gap-4">
                    <h3 className="text-black text-4xl md:text-5xl font-bold tracking-tight">Project inquiry received!</h3>
                    <p className="text-black/50 text-[18px] md:text-[20px] max-w-sm mx-auto leading-relaxed font-medium">
                      Thanks for reaching out! I've received your details and will get back to you within 24 hours with a plan.
                    </p>
                  </div>
                  <button
                    onClick={() => { setSubmitted(false); setFormData({ fullName: '', business: '', phone: '', revenue: '' }); }}
                    className="group px-10 py-5 bg-black text-white rounded-2xl font-bold text-[16px] hover:scale-105 transition-all duration-300 flex items-center gap-2"
                  >
                    Back to Form
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </m.div>
              ) : (
                <m.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="bg-zinc-900/50 backdrop-blur-xl rounded-[40px] border border-white/10 p-10 md:p-14 flex flex-col gap-10 shadow-2xl"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {/* Full Name */}
                    <div className="flex flex-col">
                      <label className={labelClasses}>
                        <User className="w-3.5 h-3.5 text-white/40" />
                        What's your name?
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Isaac Newton"
                        value={formData.fullName}
                        onChange={(e) => { setFormData({ ...formData, fullName: e.target.value }); setErrors({ ...errors, fullName: '' }); }}
                        className={inputClasses('fullName')}
                      />
                      {errors.fullName && <m.span initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="text-red-400 text-[11px] font-bold mt-2 ml-1 uppercase tracking-wider">{errors.fullName}</m.span>}
                    </div>

                    {/* Business */}
                    <div className="flex flex-col">
                      <label className={labelClasses}>
                        <Building2 className="w-3.5 h-3.5 text-white/40" />
                        What's your business?
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Apple Inc / Tech"
                        value={formData.business}
                        onChange={(e) => { setFormData({ ...formData, business: e.target.value }); setErrors({ ...errors, business: '' }); }}
                        className={inputClasses('business')}
                      />
                      {errors.business && <m.span initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="text-red-400 text-[11px] font-bold mt-2 ml-1 uppercase tracking-wider">{errors.business}</m.span>}
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex flex-col">
                    <label className={labelClasses}>
                      <Phone className="w-3.5 h-3.5 text-white/40" />
                      What's your phone number?
                    </label>
                    <input
                      type="tel"
                      placeholder="e.g. +1 (555) 000-0000"
                      value={formData.phone}
                      onChange={(e) => { setFormData({ ...formData, phone: e.target.value }); setErrors({ ...errors, phone: '' }); }}
                      className={inputClasses('phone')}
                    />
                    {errors.phone && <m.span initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="text-red-400 text-[11px] font-bold mt-2 ml-1 uppercase tracking-wider">{errors.phone}</m.span>}
                  </div>

                  {/* Revenue */}
                  <div className="flex flex-col">
                    <label className={labelClasses}>
                      <DollarSign className="w-3.5 h-3.5 text-white/40" />
                      Current monthly revenue?
                    </label>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                      {revenueOptions.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => { setFormData({ ...formData, revenue: opt.value }); setErrors({ ...errors, revenue: '' }); }}
                          className={`relative px-4 py-4 rounded-xl border-2 text-[14px] font-bold transition-all duration-300 ${
                            formData.revenue === opt.value
                              ? 'bg-white text-black border-white'
                              : 'bg-white/5 text-white/60 border-white/10 hover:border-white/40 hover:text-white'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                    {errors.revenue && <m.span initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="text-red-400 text-[11px] font-bold mt-2 ml-1 uppercase tracking-wider">{errors.revenue}</m.span>}
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group relative w-full overflow-hidden"
                  >
                    <div className={`w-full bg-white text-black font-black text-[18px] uppercase tracking-wider rounded-2xl px-8 py-6 flex items-center justify-center gap-3 transition-all duration-500 hover:scale-[1.02] active:scale-[0.98] ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}>
                      {isSubmitting ? 'Processing...' : 'Secure Your Spot'}
                      {!isSubmitting && <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />}
                    </div>
                    {/* Glow effect on hover */}
                    <div className="absolute inset-0 bg-white/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                  </button>
                </m.form>
              )}
            </AnimatePresence>
          </m.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
