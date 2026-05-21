import { m } from 'framer-motion';
import { Check, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import useEmblaCarousel from 'embla-carousel-react';
import { useCallback, useEffect, useState, useRef } from 'react';

const reviews = [
  {
    name: "James W.",
    role: "Local Business Owner",
    text: "Working with this team completely changed how our website performs. We went from barely getting inquiries to consistent leads every week.",
  },
  {
    name: "Olivia B.",
    role: "Marketing Consultant",
    text: "The attention to detail is incredible. Everything from the design to the user experience just feels premium.",
  },
  {
    name: "Ethan C.",
    role: "Fitness Coach",
    text: "I’ve worked with a few designers before, but this was on another level. Clean, fast, and actually built to convert.",
  },
  {
    name: "Sophia M.",
    role: "Boutique Owner",
    text: "Our online store finally looks like a real brand. Customers even started mentioning how professional it feels.",
  },
  {
    name: "Liam A.",
    role: "Real Estate Agent",
    text: "This website does the selling for me. I’m getting inquiries without chasing clients all day.",
  },
  {
    name: "Noah T.",
    role: "Agency Founder",
    text: "Super smooth process from start to finish. Communication was clear, and the final result exceeded expectations.",
  },
  {
    name: "Ava R.",
    role: "Beauty Brand Owner",
    text: "The design is beautiful, but more importantly—it works. We’ve seen a noticeable increase in bookings.",
  },
  {
    name: "William S.",
    role: "Consultant",
    text: "Everything just makes sense now. The structure, the messaging, the flow… it’s built strategically.",
  },
  {
    name: "Emily H.",
    role: "Online Coach",
    text: "My old website was just ‘there.’ This one actually brings in clients.",
  },
  {
    name: "Benjamin L.",
    role: "Startup Founder",
    text: "If you’re serious about your business, you need something like this. It gives you instant credibility.",
  },
  {
    name: "Charlotte Y.",
    role: "Interior Designer",
    text: "I’m proud to send people to my website now. It finally reflects the quality of my work.",
  },
  {
    name: "Lucas K.",
    role: "Digital Service Provider",
    text: "Fast delivery, clean design, and no unnecessary back and forth. Exactly what I needed.",
  },
  {
    name: "Amelia W.",
    role: "Salon Owner",
    text: "Bookings have become so much easier. Clients can find everything they need without confusion.",
  },
  {
    name: "Henry G.",
    role: "Contractor",
    text: "I didn’t expect a website to make this much difference, but it really has.",
  },
  {
    name: "Mia A.",
    role: "E-commerce Seller",
    text: "Our conversion rate improved within weeks. That alone made it worth it.",
  },
  {
    name: "Alexander B.",
    role: "Personal Brand",
    text: "It’s not just a website—it’s a full system that actually works.",
  },
  {
    name: "Ella N.",
    role: "Photographer",
    text: "The layout, the visuals, the flow… everything just feels right.",
  },
  {
    name: "Daniel H.",
    role: "Business Owner",
    text: "I’ve had multiple people compliment my website since launching. That never happened before.",
  },
  {
    name: "Grace T.",
    role: "Wellness Coach",
    text: "It finally feels like my business is positioned at a higher level.",
  },
  {
    name: "Jack P.",
    role: "Local Service Provider",
    text: "Simple, effective, and built with purpose. Exactly what I was looking for.",
  }
];

const ReviewCard = ({ review }: { review: any }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isClamped, setIsClamped] = useState(false);
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const checkOverflow = () => {
      const el = textRef.current;
      if (el) {
        // If the scrollHeight is greater than clientHeight, it's overflowing
        setIsClamped(el.scrollHeight > el.clientHeight);
      }
    };

    const timer = setTimeout(checkOverflow, 100);
    window.addEventListener('resize', checkOverflow);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', checkOverflow);
    };
  }, [review.text]);

  return (
    <div className="flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.333%] xl:flex-[0_0_25%] pl-4 sm:pl-6 py-4">
      <div className="bg-white border border-[#E5E7EB] rounded-[24px] p-6 h-full flex flex-col gap-4 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all duration-300">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#F3F4F6] flex items-center justify-center text-[#1F2937] font-bold text-sm border border-[#E5E7EB]">
              {review.name.charAt(0)}
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-[#1F2937] text-sm">{review.name}</span>
                <div className="bg-[#2563EB] rounded-full p-0.5">
                  <Check className="w-2.5 h-2.5 text-white stroke-[4]" />
                </div>
              </div>
              <span className="text-[10px] text-[#6B7280] uppercase tracking-wider font-medium">Verified Fiverr Client</span>
            </div>
          </div>
          <div className="relative">
             <div className="w-12 h-12 rounded-full bg-white border border-[#E5E7EB] flex items-center justify-center shadow-sm">
               <img 
                  src="https://d1yei2z3i6k35z.cloudfront.net/2242321/69fb18437f3189.06935334_azeezadekunlewebsitedesinger.png" 
                  alt="Fiverr" 
                  className="w-8 h-8 object-contain"
               />
             </div>
          </div>
        </div>

        <div className="flex items-center gap-0.5">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-3.5 h-3.5 fill-[#FBBF24] text-[#FBBF24]" />
          ))}
        </div>

        <div className="relative flex-1">
          <p 
            ref={textRef}
            className={`text-[#374151] text-sm leading-relaxed transition-all duration-300 ${isExpanded ? '' : 'line-clamp-4'}`}
          >
            "{review.text}"
          </p>
        </div>

        {(isClamped || isExpanded) && (
          <button 
            onClick={(e) => {
              e.stopPropagation();
              setIsExpanded(!isExpanded);
            }}
            className="text-[#2563EB] text-xs font-semibold hover:underline w-fit mt-auto pt-2"
          >
            {isExpanded ? 'Read less' : 'Read more'}
          </button>
        )}
      </div>
    </div>
  );
};

const FiverrReviews = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    align: 'start',
    loop: true,
    skipSnaps: false,
    dragFree: true
  });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((index: number) => emblaApi && emblaApi.scrollTo(index), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  const onInit = useCallback(() => {
    if (!emblaApi) return;
    setScrollSnaps(emblaApi.scrollSnapList());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onInit();
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onInit);
    emblaApi.on('reInit', onSelect);
  }, [emblaApi, onInit, onSelect]);

  return (
    <section id="fiverr-reviews" className="w-full pt-32 pb-16 md:pt-40 md:pb-24 bg-white border-b border-[#E5E7EB] scroll-mt-28">
      <div className="w-full px-4 sm:px-12 md:px-16 lg:px-20 mx-auto">
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="w-full flex flex-col gap-8"
        >
          {/* Header Box */}
          <div className="w-full bg-[#F9FAFB] border border-[#E5E7EB] rounded-[24px] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
            <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
              <img 
                src="https://d1yei2z3i6k35z.cloudfront.net/2242321/69fb18437f3189.06935334_azeezadekunlewebsitedesinger.png" 
                alt="Fiverr Reviews" 
                className="h-10 sm:h-12 w-auto object-contain"
              />
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-3 justify-center sm:justify-start">
                  <span className="text-2xl sm:text-3xl font-bold text-[#1F2937]">5.0</span>
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-[#FBBF24] text-[#FBBF24]" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Carousel */}
          <div className="relative group">
            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex -ml-4 sm:-ml-6">
                {reviews.map((review, index) => (
                  <ReviewCard key={index} review={review} />
                ))}
              </div>
            </div>

            {/* Navigation Buttons */}
            <button 
              onClick={scrollPrev}
              className={`absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 sm:-translate-x-6 w-10 h-10 rounded-full bg-white shadow-lg border border-[#E5E7EB] flex items-center justify-center text-[#1F2937] hover:bg-[#F9FAFB] transition-all z-10 ${!canScrollPrev ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button 
              onClick={scrollNext}
              className={`absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 sm:translate-x-6 w-10 h-10 rounded-full bg-white shadow-lg border border-[#E5E7EB] flex items-center justify-center text-[#1F2937] hover:bg-[#F9FAFB] transition-all z-10 ${!canScrollNext ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Dots */}
            <div className="flex justify-center gap-1.5 mt-6">
              {scrollSnaps.map((_, i) => (
                <button
                  key={i}
                  onClick={() => scrollTo(i)}
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${selectedIndex === i ? 'bg-[#2563EB] w-4' : 'bg-[#D1D5DB] hover:bg-[#9CA3AF]'}`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </m.div>
      </div>
    </section>
  );
};

export default FiverrReviews;
