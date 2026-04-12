import { useState } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, User, Building2, Phone, DollarSign } from 'lucide-react';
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
    `w-full bg-[#0a0a0a] border ${errors[field] ? 'border-red-500/60' : 'border-[#222]'} rounded-2xl px-5 py-4 text-white text-[15px] font-medium placeholder:text-[#555] focus:outline-none focus:border-[#444] focus:ring-1 focus:ring-[#333] transition-all duration-300`;

  return (
    <section id="contact" className="w-full py-20 md:py-28 bg-background">
      <div className="w-full max-w-[1120px] mx-auto px-6 md:px-11">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left - Copy */}
          <div className="flex flex-col gap-6 lg:sticky lg:top-32">
            <AnimatedText
              as="h2"
              text="Let's work together"
              className="text-3xl sm:text-4xl md:text-5xl lg:text-[56px] font-semibold leading-[1.05] tracking-[-0.03em] text-foreground"
              mode="word"
            />
            <m.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-muted-foreground text-[16px] md:text-[18px] leading-[1.6] max-w-md"
            >
              Share a few details about your business and I'll get back to you within 24 hours with a game plan.
            </m.p>

            <m.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex items-center gap-3 mt-4"
            >
              <div className="flex -space-x-2">
                {['https://framerusercontent.com/images/ARmQOa71EvidN3oYWq9jWzn9OE.jpg',
                  'https://framerusercontent.com/images/W7oQ4BScxWhGC5oVOzKGxVGAD4.jpg',
                  'https://framerusercontent.com/images/UqrSyX3j0KDY0YY2JZCQuc7Wzzg.jpg'].map((url, i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-background overflow-hidden">
                    <img src={url} alt="" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <span className="text-sm text-muted-foreground font-medium">Trusted by 99+ businesses</span>
            </m.div>
          </div>

          {/* Right - Form */}
          <m.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <m.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-[#050505] rounded-[28px] border border-[#1a1a1a] p-10 md:p-12 flex flex-col items-center justify-center text-center min-h-[500px] gap-5"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center mb-2">
                    <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                  </div>
                  <h3 className="text-white text-2xl font-bold tracking-tight">Message sent!</h3>
                  <p className="text-[#888] text-[15px] max-w-xs leading-relaxed">
                    Thanks for reaching out. I'll review your details and get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setFormData({ fullName: '', business: '', phone: '', revenue: '' }); }}
                    className="mt-4 text-sm text-[#666] hover:text-white transition-colors underline underline-offset-4"
                  >
                    Send another message
                  </button>
                </m.div>
              ) : (
                <m.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="bg-[#050505] rounded-[28px] border border-[#1a1a1a] p-8 md:p-10 flex flex-col gap-7"
                >
                  {/* Full Name */}
                  <div className="flex flex-col gap-2.5">
                    <label className="text-white font-semibold text-[15px] tracking-tight flex items-center gap-2">
                      <User className="w-4 h-4 text-[#666]" />
                      Full Name <span className="text-[#555]">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="John Smith"
                      maxLength={100}
                      value={formData.fullName}
                      onChange={(e) => { setFormData({ ...formData, fullName: e.target.value }); setErrors({ ...errors, fullName: '' }); }}
                      className={inputClasses('fullName')}
                    />
                    {errors.fullName && <span className="text-red-400 text-xs">{errors.fullName}</span>}
                  </div>

                  {/* Business */}
                  <div className="flex flex-col gap-2.5">
                    <label className="text-white font-semibold text-[15px] tracking-tight flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-[#666]" />
                      Business Name + Industry <span className="text-[#555]">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="FastFlow / Plumbing"
                      maxLength={150}
                      value={formData.business}
                      onChange={(e) => { setFormData({ ...formData, business: e.target.value }); setErrors({ ...errors, business: '' }); }}
                      className={inputClasses('business')}
                    />
                    {errors.business && <span className="text-red-400 text-xs">{errors.business}</span>}
                  </div>

                  {/* Phone */}
                  <div className="flex flex-col gap-2.5">
                    <label className="text-white font-semibold text-[15px] tracking-tight flex items-center gap-2">
                      <Phone className="w-4 h-4 text-[#666]" />
                      Phone <span className="text-[#555]">*</span>
                    </label>
                    <input
                      type="tel"
                      placeholder="0412 345 678"
                      maxLength={20}
                      value={formData.phone}
                      onChange={(e) => { setFormData({ ...formData, phone: e.target.value }); setErrors({ ...errors, phone: '' }); }}
                      className={inputClasses('phone')}
                    />
                    {errors.phone && <span className="text-red-400 text-xs">{errors.phone}</span>}
                  </div>

                  {/* Revenue */}
                  <div className="flex flex-col gap-3">
                    <label className="text-white font-semibold text-[15px] tracking-tight flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-[#666]" />
                      Average monthly revenue? <span className="text-[#555]">*</span>
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {revenueOptions.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => { setFormData({ ...formData, revenue: opt.value }); setErrors({ ...errors, revenue: '' }); }}
                          className={`relative px-5 py-3.5 rounded-2xl border text-[14px] font-semibold transition-all duration-300 ${
                            formData.revenue === opt.value
                              ? 'bg-white text-black border-white shadow-[0_0_20px_rgba(255,255,255,0.1)]'
                              : 'bg-[#0a0a0a] text-[#999] border-[#222] hover:border-[#444] hover:text-white'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                    {errors.revenue && <span className="text-red-400 text-xs">{errors.revenue}</span>}
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`group w-full mt-2 bg-white text-black font-bold text-[15px] tracking-tight rounded-2xl px-8 py-4 flex items-center justify-center gap-2.5 hover:bg-[#e5e5e5] active:scale-[0.98] transition-all duration-300 shadow-[0_0_30px_rgba(255,255,255,0.08)] ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    {isSubmitting ? 'Sending...' : 'Submit'}
                    {!isSubmitting && <Send className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />}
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
