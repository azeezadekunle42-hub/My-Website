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
    const [formData, setFormData] = useState({
    fullName: '',
    email: '',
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
    if (!formData.email.trim()) {
      newErrors.email = 'Required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email';
    }
    if (!formData.business.trim()) newErrors.business = 'Required';
    
    // Strict Phone Validation
    const phoneDigits = formData.phone.replace(/\D/g, '');
    if (!formData.phone.trim()) {
      newErrors.phone = 'Required';
    } else if (phoneDigits.length < 10) {
      newErrors.phone = 'Please enter a full phone number';
    } else if (!/^(\+?\d{1,4})?(\d{10})$/.test(phoneDigits)) {
       // Allow optional country code but require 10 digits
    }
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
    `w-full bg-[#fdfdfd] border-2 ${errors[field] ? 'border-red-500/60' : 'border-[#e0e0e0]'} rounded-xl px-6 py-4 text-black text-[16px] font-medium placeholder:text-black/30 focus:outline-none focus:border-black focus:ring-0 transition-all duration-300 shadow-sm`;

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
              className="text-black/60 text-[20px] md:text-[22px] leading-[1.5] max-w-sm font-medium"
              style={{ fontFamily: '"Instrument Serif", serif' }}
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
                  <span className="text-black/40 text-[11px] uppercase font-bold tracking-wider">Email Me</span>
                  <a href="mailto:contact@smartdigitalidea.com" className="text-black font-bold hover:text-black/60 transition-colors">contact@smartdigitalidea.com</a>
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
                  <span className="text-black/40 text-[11px] uppercase font-bold tracking-wider">Follow Me</span>
                  <span className="text-black font-bold">@smartdigitalidea</span>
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
            <AnimatePresence mode="wait">
              {submitted ? (
                <m.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-black rounded-[32px] p-8 md:p-12 flex flex-col items-center justify-center text-center min-h-[550px] gap-6 shadow-2xl overflow-hidden relative"
                >
                  <div className="w-full max-w-[280px] aspect-square rounded-2xl overflow-hidden shadow-lg border-2 border-white/10 mb-2">
                    <img 
                      src="/assets/success-cat.png" 
                      alt="Success Cat" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col gap-2 relative z-10">
                    <h3 className="text-white text-3xl md:text-4xl font-bold tracking-tight">
                      Success, {formData.fullName.split(' ')[0]}!
                    </h3>
                    <p className="text-white/70 text-[18px] max-w-xs mx-auto leading-relaxed font-medium mt-2" style={{ fontFamily: '"Instrument Serif", serif' }}>
                      Let's build your next incredible project together.
                    </p>
                    <p className="text-white/40 text-[14px] max-w-xs mx-auto leading-relaxed font-medium mt-1">
                      I've received your inquiry and will get back to you within 24 hours.
                    </p>
                  </div>
                  <button
                    onClick={() => { setSubmitted(false); setFormData({ fullName: '', business: '', phone: '', revenue: '' }); }}
                    className="group px-8 py-4 bg-white text-black rounded-xl font-bold text-[15px] hover:scale-105 transition-all duration-300 flex items-center gap-2"
                  >
                    Send Another
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </m.div>
              ) : (
                <m.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="bg-white rounded-[32px] border border-zinc-100 p-8 md:p-12 flex flex-col gap-8 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.08)]"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Full Name */}
                    <div className="flex flex-col">
                      <label className={labelClasses}>
                        <User className="w-3.5 h-3.5" />
                        Full Name
                      </label>
                      <input
                        type="text"
                        placeholder="John Smith"
                        value={formData.fullName}
                        onChange={(e) => { setFormData({ ...formData, fullName: e.target.value }); setErrors({ ...errors, fullName: '' }); }}
                        className={inputClasses('fullName')}
                      />
                      {errors.fullName && <span className="text-red-500 text-[11px] font-bold mt-2 ml-1 uppercase tracking-wider">{errors.fullName}</span>}
                    </div>

                    {/* Email */}
                    <div className="flex flex-col">
                      <label className={labelClasses}>
                        <Mail className="w-3.5 h-3.5" />
                        Email Address
                      </label>
                      <input
                        type="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => { setFormData({ ...formData, email: e.target.value }); setErrors({ ...errors, email: '' }); }}
                        className={inputClasses('email')}
                      />
                      {errors.email && <span className="text-red-500 text-[11px] font-bold mt-2 ml-1 uppercase tracking-wider">{errors.email}</span>}
                    </div>

                    {/* Business / Niche */}
                    <div className="flex flex-col">
                      <label className={labelClasses}>
                        <Building2 className="w-3.5 h-3.5" />
                        Business Niche
                      </label>
                      <input
                        type="text"
                        list="niches"
                        placeholder="e.g. HVAC / Plumbing"
                        value={formData.business}
                        onChange={(e) => { setFormData({ ...formData, business: e.target.value }); setErrors({ ...errors, business: '' }); }}
                        className={inputClasses('business')}
                      />
                      <datalist id="niches">
                        {nicheOptions.map((niche) => (
                          <option key={niche} value={niche} />
                        ))}
                      </datalist>
                      {errors.business && <span className="text-red-500 text-[11px] font-bold mt-2 ml-1 uppercase tracking-wider">{errors.business}</span>}
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex flex-col">
                    <label className={labelClasses}>
                      <Phone className="w-3.5 h-3.5" />
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={(e) => { setFormData({ ...formData, phone: e.target.value }); setErrors({ ...errors, phone: '' }); }}
                      className={inputClasses('phone')}
                    />
                    {errors.phone && <span className="text-red-500 text-[11px] font-bold mt-2 ml-1 uppercase tracking-wider">{errors.phone}</span>}
                  </div>

                  {/* Revenue */}
                  <div className="flex flex-col">
                    <label className={labelClasses}>
                      <DollarSign className="w-3.5 h-3.5" />
                      Monthly Revenue
                    </label>
                    <div className="grid grid-cols-2 gap-4">
                      {revenueOptions.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => { setFormData({ ...formData, revenue: opt.value }); setErrors({ ...errors, revenue: '' }); }}
                          className={`relative px-4 py-4 rounded-xl border-2 text-[14px] font-bold transition-all duration-300 ${
                            formData.revenue === opt.value
                              ? 'bg-black text-white border-black'
                              : 'bg-zinc-50 text-black/40 border-transparent hover:border-zinc-200 hover:text-black'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                    {errors.revenue && <span className="text-red-500 text-[11px] font-bold mt-2 ml-1 uppercase tracking-wider">{errors.revenue}</span>}
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group relative w-full"
                  >
                    <div className={`w-full bg-black text-white font-bold text-[16px] uppercase tracking-widest rounded-2xl px-8 py-5 flex items-center justify-center gap-3 transition-all duration-300 hover:bg-zinc-800 active:scale-[0.98] ${isSubmitting ? 'opacity-50' : ''}`}>
                      {isSubmitting ? 'Sending...' : 'Start Your Journey'}
                      {!isSubmitting && <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
                    </div>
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
