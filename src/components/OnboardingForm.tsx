import { useState } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import { 
  Building2, User, Mail, Phone, Rocket, Target, ShieldCheck, 
  MapPin, Clock, Users, Image as ImageIcon, Send, ArrowRight, ArrowLeft 
} from 'lucide-react';

const OnboardingForm = () => {
  const [step, setStep] = useState(1);
  const totalSteps = 7;
  const [formData, setFormData] = useState({
    businessName: '',
    ownerFirstName: '',
    ownerLastName: '',
    personalEmail: '',
    personalPhone: '',
    businessEmail: '',
    businessPhone: '',
    businessDescription: '',
    whyChooseUs: '',
    specialSauce: '',
    focusType: '',
    residentialServices: '',
    commercialServices: '',
    additionalServices: '',
    hvacTypes: '',
    specialOffers: '',
    trustBadges: '',
    featuresBenefits: '',
    customerJourney: '',
    workingAreas: '',
    keyMessages: '',
    historyShort: '',
    competitors: '',
    ownersVision: '',
    faqs: '',
  });

  const nextStep = () => setStep(s => Math.min(s + 1, totalSteps));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  const inputClasses = "w-full bg-[#fdfdfd] border-2 border-[#e0e0e0] rounded-xl px-6 py-4 text-black text-[16px] font-medium placeholder:text-black/30 focus:outline-none focus:border-black focus:ring-0 transition-all duration-300 shadow-sm";
  const textareaClasses = "w-full bg-[#fdfdfd] border-2 border-[#e0e0e0] rounded-xl px-6 py-4 text-black text-[16px] font-medium placeholder:text-black/30 focus:outline-none focus:border-black focus:ring-0 transition-all duration-300 shadow-sm min-h-[120px]";
  const labelClasses = "text-black/60 font-bold text-[12px] uppercase tracking-[0.1em] flex items-center gap-2 mb-2 ml-1";
  const sectionTitleClasses = "text-2xl font-bold text-black mb-8 flex items-center gap-3";

  return (
    <div className="bg-white rounded-[40px] border border-zinc-100 p-8 md:p-12 shadow-2xl relative overflow-hidden">
      {/* Progress Bar */}
      <div className="absolute top-0 left-0 w-full h-2 bg-zinc-50">
        <m.div 
          initial={{ width: 0 }}
          animate={{ width: `${(step / totalSteps) * 100}%` }}
          className="h-full bg-black"
        />
      </div>

      <AnimatePresence mode="wait">
        <m.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          {step === 1 && (
            <div className="space-y-8">
              <h2 className={sectionTitleClasses}>
                <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center text-sm">1</div>
                Identity & Contact
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="md:col-span-2">
                  <label className={labelClasses}><Building2 className="w-4 h-4" /> Name of your HVAC Business *</label>
                  <input type="text" placeholder="e.g. MasterCool HVAC" className={inputClasses} required />
                </div>
                <div>
                  <label className={labelClasses}><User className="w-4 h-4" /> First Name *</label>
                  <input type="text" placeholder="John" className={inputClasses} required />
                </div>
                <div>
                  <label className={labelClasses}><User className="w-4 h-4" /> Last Name *</label>
                  <input type="text" placeholder="Smith" className={inputClasses} required />
                </div>
                <div>
                  <label className={labelClasses}><Mail className="w-4 h-4" /> Personal Contact Email *</label>
                  <input type="email" placeholder="example@example.com" className={inputClasses} required />
                </div>
                <div>
                  <label className={labelClasses}><Phone className="w-4 h-4" /> Personal Contact Number *</label>
                  <div className="space-y-1">
                    <input type="tel" placeholder="(000) 000-0000" className={inputClasses} required />
                    <p className="text-[10px] text-zinc-400 font-bold ml-1 uppercase tracking-wider">Format: (000) 000-0000</p>
                  </div>
                </div>
                <div>
                  <label className={labelClasses}><Mail className="w-4 h-4" /> Business Email (For Customers)</label>
                  <input type="email" placeholder="sales@example.com" className={inputClasses} />
                </div>
                <div>
                  <label className={labelClasses}><Phone className="w-4 h-4" /> Business Contact Number (For Customers)</label>
                  <div className="space-y-1">
                    <input type="tel" placeholder="(000) 000-0000" className={inputClasses} />
                    <p className="text-[10px] text-zinc-400 font-bold ml-1 uppercase tracking-wider">Format: (000) 000-0000</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-8">
              <h2 className={sectionTitleClasses}>
                <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center text-sm">2</div>
                Understanding Your HVAC Company
              </h2>
              <div className="space-y-6">
                <div>
                  <label className={labelClasses}><Rocket className="w-4 h-4" /> Describe your business & history</label>
                  <p className="text-[11px] text-zinc-400 font-medium mb-3 ml-1 leading-relaxed">In as many sentences as you like describe your business - tell us about your company or business and your history.</p>
                  <textarea placeholder="Tell us about your company and your history..." className={textareaClasses} />
                </div>
                <div>
                  <label className={labelClasses}><ShieldCheck className="w-4 h-4" /> Why should someone choose you?</label>
                  <p className="text-[11px] text-zinc-400 font-medium mb-3 ml-1 leading-relaxed">Price / Quality / Care / Local / Honest / 5 Star Reviews / Guarantee's / ?</p>
                  <textarea placeholder="Local focus, quality guarantee, honest pricing..." className={textareaClasses} />
                </div>
                <div>
                  <label className={labelClasses}><Target className="w-4 h-4" /> Your Brands Special Sauce</label>
                  <p className="text-[11px] text-zinc-400 font-medium mb-3 ml-1 leading-relaxed">What makes your HVAC company special / unique? WHY are you different?</p>
                  <textarea placeholder="Our proprietary maintenance system, same-day response..." className={textareaClasses} />
                </div>
                <div>
                  <label className={labelClasses}>What type of work do you focus on?</label>
                  <input type="text" placeholder="e.g. Repairs, Installs, Commercial Service..." className={inputClasses} />
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-8">
              <h2 className={sectionTitleClasses}>
                <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center text-sm">3</div>
                Services & HVAC Types
              </h2>
              <div className="space-y-6">
                <div>
                  <label className={labelClasses}>What Residential HVAC Services Do You Offer?</label>
                  <textarea placeholder="e.g. AC Repair, Furnace Installation..." className={textareaClasses} />
                </div>
                <div>
                  <label className={labelClasses}>What Commercial HVAC Services Do You Offer?</label>
                  <textarea placeholder="e.g. Rooftop Units, Commercial Maintenance..." className={textareaClasses} />
                </div>
                <div>
                  <label className={labelClasses}>Do You Offer Any Additional Services?</label>
                  <p className="text-[11px] text-zinc-400 font-medium mb-3 ml-1 leading-relaxed">HVAC Inspections, Home Air Duct Cleaning, Smart Home HVAC Installation, Geothermal Heat Pump...</p>
                  <textarea placeholder="Any additional services not listed above..." className={textareaClasses} />
                </div>
                <div>
                  <label className={labelClasses}>What HVAC Types Do You Work On?</label>
                  <textarea placeholder="Ductless Mini-Splits, Heat Pumps, Central Air..." className={textareaClasses} />
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-8">
              <h2 className={sectionTitleClasses}>
                <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center text-sm">4</div>
                Sales & Trust
              </h2>
              <div className="space-y-6">
                <div>
                  <label className={labelClasses}>Special Offers & Financing</label>
                  <p className="text-[11px] text-zinc-400 font-medium mb-3 ml-1 leading-relaxed">Such as: $500 off New Installation or Financing as low as $97 p/m with Repair.</p>
                  <textarea placeholder="List any active discounts or finance options..." className={textareaClasses} />
                </div>
                <div>
                  <label className={labelClasses}>Trust Badges (List names)</label>
                  <p className="text-[11px] text-zinc-400 font-medium mb-3 ml-1 leading-relaxed">Google Reviews, BBB Rating, Angies List, Yelp, Any manufacturer logos, Quality Guarantee badges etc.</p>
                  <textarea placeholder="List as many as you can - and we will find the graphics for them..." className={textareaClasses} />
                </div>
                <div>
                  <label className={labelClasses}>Any features and benefits?</label>
                  <p className="text-[11px] text-zinc-400 font-medium mb-3 ml-1 leading-relaxed">Give them a reason to choose you. e.g. 24/7 Service, Free Inspection.</p>
                  <textarea placeholder="24/7 Service, Free Inspection, Best Warranties..." className={textareaClasses} />
                </div>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-8">
              <h2 className={sectionTitleClasses}>
                <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center text-sm">5</div>
                Journey & Logistics
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="md:col-span-2">
                  <label className={labelClasses}>What is Your Customers Journey?</label>
                  <p className="text-[11px] text-zinc-400 font-medium mb-3 ml-1 leading-relaxed">What does the process look like from start to finish? e.g. Call &gt; Inspection &gt; Estimate &gt; Build.</p>
                  <textarea placeholder="Describe the steps they take when hiring you..." className={textareaClasses} />
                </div>
                <div className="md:col-span-2">
                  <label className={labelClasses}><MapPin className="w-4 h-4" /> Preferred Working Areas & Locations</label>
                  <p className="text-[11px] text-zinc-400 font-medium mb-3 ml-1 leading-relaxed">Up to 10 to 20 suburbs, States, Cities, Towns, Storm Areas etc - AS MANY AS POSSIBLE.</p>
                  <textarea placeholder="List all service areas..." className={textareaClasses} />
                </div>
                <div>
                  <label className={labelClasses}>Key Messages / Sayings</label>
                  <p className="text-[11px] text-zinc-400 font-medium mb-3 ml-1 leading-relaxed">Your vision, your saying... what do you want ideal clients to know about you?</p>
                  <input type="text" placeholder="Your key message..." className={inputClasses} />
                </div>
                <div>
                  <label className={labelClasses}>Key Competitors</label>
                  <p className="text-[11px] text-zinc-400 font-medium mb-3 ml-1 leading-relaxed">Please list a few closest competitors.</p>
                  <input type="text" placeholder="Competitor Names..." className={inputClasses} />
                </div>
              </div>
            </div>
          )}

          {step === 6 && (
            <div className="space-y-8">
              <h2 className={sectionTitleClasses}>
                <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center text-sm">6</div>
                Vision & Media
              </h2>
              <div className="space-y-8">
                <div>
                  <label className={labelClasses}><Users className="w-4 h-4" /> Owners / Partners & Their Vision</label>
                  <p className="text-[11px] text-zinc-400 font-medium mb-3 ml-1 leading-relaxed">Name all owners with a small write up from each, giving more info about them and their vision.</p>
                  <textarea placeholder="Owner names and visions..." className={textareaClasses} />
                </div>
                
                <div className="bg-[#fdfdfd] border-2 border-dashed border-[#e0e0e0] rounded-3xl p-10 text-center">
                  <ImageIcon className="w-10 h-10 text-black/20 mx-auto mb-4" />
                  <p className="text-sm font-bold text-black mb-2">Upload Owner Images</p>
                  <p className="text-xs text-zinc-400 mb-6 leading-relaxed">Nice clear pictures with branded material if possible.</p>
                  <input type="file" multiple className="hidden" id="owner-upload" />
                  <label htmlFor="owner-upload" className="px-6 py-3 bg-black text-white rounded-xl text-xs font-bold uppercase tracking-widest cursor-pointer hover:bg-zinc-800 transition-colors">
                    Browse Files
                  </label>
                </div>

                <div className="bg-[#fdfdfd] border-2 border-dashed border-[#e0e0e0] rounded-3xl p-10 text-center">
                  <ImageIcon className="w-10 h-10 text-black/20 mx-auto mb-4" />
                  <p className="text-sm font-bold text-black mb-2">Website Banner Picture</p>
                  <p className="text-xs text-zinc-400 mb-6 leading-relaxed">Team or owner image, branded material is fine!</p>
                  <input type="file" className="hidden" id="banner-upload" />
                  <label htmlFor="banner-upload" className="px-6 py-3 bg-black text-white rounded-xl text-xs font-bold uppercase tracking-widest cursor-pointer hover:bg-zinc-800 transition-colors">
                    Browse Files
                  </label>
                </div>
              </div>
            </div>
          )}

          {step === 7 && (
            <div className="space-y-8">
              <h2 className={sectionTitleClasses}>
                <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center text-sm">7</div>
                Frequently Asked Questions
              </h2>
              <div className="space-y-6">
                <div>
                  <label className={labelClasses}><Clock className="w-4 h-4" /> Do you have FAQ's?</label>
                  <p className="text-[11px] text-zinc-400 font-medium mb-3 ml-1 leading-relaxed">List common questions and their answers for your website.</p>
                  <textarea placeholder="Enter questions and answers here..." className={textareaClasses} />
                </div>
              </div>
            </div>
          )}
        </m.div>
      </AnimatePresence>

      <div className="flex items-center justify-between mt-12 pt-10 border-t border-zinc-100">
        <button
          onClick={prevStep}
          disabled={step === 1}
          className={`px-6 py-3 rounded-xl flex items-center gap-2 text-xs font-bold uppercase tracking-widest transition-all ${
            step === 1 ? 'opacity-30 cursor-not-allowed' : 'hover:bg-zinc-50 text-black'
          }`}
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </button>

        {step < totalSteps ? (
          <button
            onClick={nextStep}
            className="px-8 py-4 bg-black text-white rounded-xl flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] transform active:scale-95 transition-all hover:bg-zinc-800"
          >
            Continue <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={() => alert('Form submitted!')}
            className="px-10 py-5 bg-emerald-500 text-white rounded-xl flex items-center gap-3 text-sm font-black uppercase tracking-[0.2em] transform active:scale-95 transition-all hover:bg-emerald-600 shadow-xl shadow-emerald-500/20"
          >
            Submit Form <Send className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Steps indicator */}
      <div className="flex justify-center gap-2 mt-8">
        {[...Array(totalSteps)].map((_, i) => (
          <div 
            key={i} 
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              step === i + 1 ? 'bg-black w-6' : 'bg-zinc-200'
            }`} 
          />
        ))}
      </div>
    </div>
  );
};

export default OnboardingForm;
