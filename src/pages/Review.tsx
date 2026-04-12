import { useState, useEffect } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import { Star, Send, ArrowLeft, MessageSquare, Heart } from 'lucide-react';
import Navigation from '@/components/Navigation';
import AnimatedBackground from '@/components/AnimatedBackground';
import FooterCTASection from '@/components/FooterCTASection';
import FloatingActions from "@/components/FloatingActions";


const Review = () => {
  const [rating, setRating] = useState<number | null>(null);
  const [hoveredRating, setHoveredRating] = useState<number | null>(null);
  const [showFeedbackForm, setShowFeedbackForm] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  const GOOGLE_REVIEW_URL = "https://g.page/r/CfAB0cBaArstEAE/review";

  useEffect(() => {
    setIsMounted(true);
    window.scrollTo(0, 0);
  }, []);

  const handleRatingSubmit = (selectedRating: number) => {
    setRating(selectedRating);
    if (selectedRating === 5) {
      setTimeout(() => {
        window.location.href = GOOGLE_REVIEW_URL;
      }, 800);
    } else {
      setShowFeedbackForm(true);
    }
  };

  const handleFeedbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedback.trim()) return;

    try {
      // Integration with your real Formspree form ID
      await fetch("https://formspree.io/f/xwvaeqdb", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          recipient: "smartdigitalidea@gmail.com",
          client_email: clientEmail || "Not provided",
          rating: rating,
          feedback: feedback,
        }),
      });
      setIsSubmitted(true);
    } catch (error) {
      console.error("Submission error:", error);
      setIsSubmitted(true); // Still show success to user
    }
  };

  if (!isMounted) return <div className="bg-background min-h-screen" />;

  return (
    <div className="relative bg-background overflow-x-hidden min-h-screen">
      <AnimatedBackground />
      <Navigation />

      <div className="w-[96%] sm:w-[94%] md:w-[92%] lg:w-[88%] max-w-[1600px] mx-auto border-l border-r border-[#E5E7EB] bg-background relative shadow-[0_0_50px_rgba(0,0,0,0.02)] pt-32 pb-20">
        
        <div className="max-w-[600px] mx-auto px-6 text-center">
          <AnimatePresence mode="wait">
            {!rating && !showFeedbackForm && (
              <m.div 
                key="rating-step"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="flex flex-col items-center gap-8"
              >
                <div className="flex flex-col gap-4">
                  <h1 className="text-[clamp(2rem,6vw,3.5rem)] font-bold tracking-tight text-black leading-tight">
                    How was your experience?
                  </h1>
                  <p className="text-gray-500 text-lg">
                    Your feedback helps us grow and keep providing premium design services.
                  </p>
                </div>

                <div className="flex items-center gap-2 py-8">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <m.button
                      key={star}
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                      onMouseEnter={() => setHoveredRating(star)}
                      onMouseLeave={() => setHoveredRating(null)}
                      onClick={() => handleRatingSubmit(star)}
                      className="p-1 focus:outline-none"
                    >
                      <Star 
                        size={48} 
                        className={`transition-colors duration-200 ${
                          (hoveredRating !== null ? star <= hoveredRating : rating && star <= rating) 
                            ? 'fill-[#FFD700] text-[#FFD700]' 
                            : 'text-gray-200 fill-transparent'
                        }`}
                        strokeWidth={1.5}
                      />
                    </m.button>
                  ))}
                </div>
                
                <div className="h-6">
                   {hoveredRating && (
                     <m.p 
                       initial={{ opacity: 0 }} 
                       animate={{ opacity: 1 }} 
                       className="text-black font-medium"
                     >
                       {hoveredRating === 5 ? "Loved it! 😍" : 
                        hoveredRating === 4 ? "Very Good! 🙂" : 
                        hoveredRating === 3 ? "It was okay. 😐" : 
                        hoveredRating === 2 ? "Could be better. 😕" : "Poor experience. ☹️"}
                     </m.p>
                   )}
                </div>
              </m.div>
            )}

            {rating === 5 && !showFeedbackForm && (
              <m.div 
                key="success-redirect"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center gap-6 py-20"
              >
                <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center border border-green-100 shadow-sm">
                  <Heart className="text-green-500 fill-green-500 w-10 h-10" />
                </div>
                <h2 className="text-3xl font-bold text-black">Incredible! Thank you.</h2>
                <p className="text-gray-500">Redirecting you to Google to share your experience with the world...</p>
                <div className="p-1 bg-gray-100 rounded-full w-48 overflow-hidden h-1.5 mt-4">
                  <m.div 
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 0.8 }}
                    className="bg-black h-full"
                  />
                </div>
              </m.div>
            )}

            {showFeedbackForm && !isSubmitted && (
              <m.div 
                key="feedback-form"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex flex-col items-center gap-8 w-full"
              >
                <button 
                  onClick={() => { setShowFeedbackForm(false); setRating(null); }}
                  className="flex items-center gap-2 text-gray-500 hover:text-black transition-colors self-start mb-4"
                >
                  <ArrowLeft size={18} /> Back
                </button>

                <div className="flex flex-col gap-4 text-left w-full">
                  <h2 className="text-3xl font-bold text-black">We value your honesty.</h2>
                  <p className="text-gray-500">
                    We noticed you weren't fully satisfied. How can we improve to serve you better next time?
                  </p>
                </div>

                <form onSubmit={handleFeedbackSubmit} className="w-full flex flex-col gap-6">
                  <div className="flex flex-col gap-4">
                    <input
                      type="email"
                      placeholder="Your email (so we can reach back out)"
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      className="w-full p-4 rounded-xl bg-[#FAFAFA] border border-[#E5E7EB] focus:outline-none focus:border-black transition-all font-sans"
                    />
                    <div className="relative">
                      <textarea
                        placeholder="How can we improve? share your thoughts here..."
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        className="w-full min-h-[150px] p-6 rounded-2xl bg-[#FAFAFA] border border-[#E5E7EB] focus:outline-none focus:border-black transition-all resize-none font-sans text-lg"
                        required
                      />
                    </div>
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full bg-black text-white py-5 rounded-xl font-bold text-lg flex items-center justify-center gap-3 hover:bg-[#1a1a1a] transition-all shadow-xl shadow-black/10"
                  >
                    Send Feedback <Send size={20} />
                  </button>
                </form>
              </m.div>
            )}

            {isSubmitted && (
              <m.div 
                key="feedback-thanks"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center gap-8 py-20"
              >
                <div className="w-32 h-32 rounded-2xl overflow-hidden shadow-2xl mb-4">
                  <img 
                    src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHRneXN0eXN0eXN0eXN0eXN0eXN0eXN0eXN0eXN0eXN0eXN0eXN0JmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1n/GeimqsH0TLDt4tScGw/giphy.gif" 
                    alt="Thank you meme" 
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="flex flex-col gap-4">
                  <h2 className="text-3xl font-bold text-black">Thank you for helping us be better.</h2>
                  <p className="text-gray-500 text-lg max-w-sm mx-auto">
                    We've received your feedback and will review it immediately to improve our services.
                  </p>
                </div>
                <a 
                  href="/"
                  className="mt-6 text-black font-semibold border-b border-black pb-1 hover:border-black/20 transition-all"
                >
                  Back to Homepage
                </a>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <FooterCTASection />
      <FloatingActions />
    </div>
  );
};

export default Review;
