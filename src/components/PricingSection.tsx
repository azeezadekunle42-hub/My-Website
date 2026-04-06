import { useState, useEffect } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Animated counter component for smooth price transitions
const AnimatedPrice = ({ value }: { value: number }) => {
    const [displayValue, setDisplayValue] = useState(value);

    useEffect(() => {
        const duration = 500; // ms
        const steps = 20;
        const stepDuration = duration / steps;
        const increment = (value - displayValue) / steps;

        if (Math.abs(value - displayValue) < 1) {
            setDisplayValue(value);
            return;
        }

        let currentStep = 0;
        const timer = setInterval(() => {
            currentStep++;
            if (currentStep >= steps) {
                setDisplayValue(value);
                clearInterval(timer);
            } else {
                setDisplayValue(prev => Math.round(prev + increment));
            }
        }, stepDuration);

        return () => clearInterval(timer);
    }, [value]);

    return <span>${displayValue}</span>;
};

const PricingSection = () => {
    const [activeTab, setActiveTab] = useState<'website' | 'branding'>('website');
    const [addFramer1, setAddFramer1] = useState(false);
    const [addFramer2, setAddFramer2] = useState(false);

    const websitePlans = [
        {
            icon: '✦',
            title: 'Landing Page',
            subtitle: 'Best Value for High-Converting Website',
            price: 740,
            priceLabel: 'Figma Design',
            framerPrice: 840,
            testimonial: {
                name: 'Paul Wachu',
                role: 'Founder at Pagapol',
                avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
                rating: 5,
                text: 'Working with Lekan was an absolute joy. His ability to capture and bring to life my ideas into visually was amazing for exceptional job.'
            },
            features: [
                '2 Week Delivery + Revision',
                'Motion Design Included',
                'Per Extra Page for $380',
                'Desktop, Tablet, Mobile Responsive',
                'Video Support & Framer Using Guide',
                'Unlimited Revisions'
            ],
            featured: false
        },
        {
            icon: '⊞',
            title: 'Multi Page',
            subtitle: 'Best Value for Growing Business Website',
            price: 1260,
            priceLabel: 'Figma Design',
            framerPrice: 1480,
            testimonial: {
                name: 'Matalon',
                role: 'Founder at Clymb',
                avatar: 'https://randomuser.me/api/portraits/men/45.jpg',
                rating: 5,
                text: 'He worked really hard to make sure I was satisfied. Even provided additional work & made everything easy for me.'
            },
            features: [
                '3 Week Delivery + Revision',
                'Home Page + 4 Pages = 5 Pages',
                'Per Extra Page for $380',
                'Desktop, Tablet, Mobile Responsive',
                'Video Support & Framer Using Guide',
                'Unlimited Revisions'
            ],
            featured: true
        }
    ];

    const brandingPlans = [
        {
            icon: '◈',
            title: 'Basic Branding',
            subtitle: 'Perfect for Startups & Small Business',
            price: 590,
            priceLabel: 'Brand Package',
            framerPrice: 0,
            testimonial: {
                name: 'Sarah Chen',
                role: 'CEO at TechFlow',
                avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
                rating: 5,
                text: 'The branding work exceeded our expectations. Clean, modern, and perfectly represents our vision.'
            },
            features: [
                '1 Week Delivery + Revision',
                'Logo Design + Variations',
                'Color Palette & Typography',
                'Brand Guidelines PDF',
                'Social Media Kit',
                'Unlimited Revisions'
            ],
            featured: false
        },
        {
            icon: '◆',
            title: 'Full Branding',
            subtitle: 'Complete Brand Identity Package',
            price: 1490,
            priceLabel: 'Brand Package',
            framerPrice: 0,
            testimonial: {
                name: 'James Miller',
                role: 'Founder at Elevate',
                avatar: 'https://randomuser.me/api/portraits/men/67.jpg',
                rating: 5,
                text: 'Comprehensive branding that truly captures our essence. Professional and delivered on time.'
            },
            features: [
                '2 Week Delivery + Revision',
                'Complete Logo Suite',
                'Brand Strategy Document',
                'Stationery Design',
                'Social Media Templates',
                'Unlimited Revisions'
            ],
            featured: true
        }
    ];

    const plans = activeTab === 'website' ? websitePlans : brandingPlans;

    return (
        <section id="pricing" className="bg-card py-16 md:py-24">
            <div className="w-full px-4 sm:px-12 md:px-16 lg:px-20 max-w-[1600px] mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <h2 className="text-[clamp(1.8rem,8.5vw,3.75rem)] sm:text-5xl md:text-6xl font-semibold tracking-tight text-foreground mb-4">
                        My Pricing Plan
                    </h2>
                    <p className="text-muted-foreground text-lg">
                        Your perfect website is just a click away. Simple plans to get you started.
                    </p>
                </div>

                {/* Tab Toggle */}
                <div className="flex justify-center mb-12">
                    <div className="bg-gray-100 rounded-full p-1.5 flex gap-1">
                        <button
                            onClick={() => setActiveTab('website')}
                            className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${activeTab === 'website'
                                ? 'bg-[#ff6b35] text-white'
                                : 'text-foreground hover:bg-gray-200'
                                }`}
                        >
                            Website
                        </button>
                        <button
                            onClick={() => setActiveTab('branding')}
                            className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${activeTab === 'branding'
                                ? 'bg-[#ff6b35] text-white'
                                : 'text-foreground hover:bg-gray-200'
                                }`}
                        >
                            Branding
                        </button>
                    </div>
                </div>

                {/* Pricing Cards - Gap on mobile, clipped on desktop */}
                <div className="flex flex-col lg:flex-row gap-6 lg:gap-0 justify-center items-stretch max-w-5xl mx-auto">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                            className={`rounded-3xl p-6 sm:p-8 flex-1 ${plan.featured
                                ? 'bg-gradient-to-br from-[#2a2a2a] to-[#1a1a1a] text-white shadow-2xl lg:-ml-4 lg:z-10 relative'
                                : 'bg-white text-foreground shadow-[0_4px_40px_rgba(0,0,0,0.08)] border border-gray-100 lg:z-0'
                                } ${index === 0 ? 'lg:rounded-r-none lg:pr-10' : 'lg:rounded-l-none lg:pl-10'}`}
                        >
                            {/* Plan Header */}
                            <div className="mb-6">
                                <div className="flex items-center gap-2 mb-2">
                                    <span className="text-xl text-[#ff6b35]">
                                        {plan.icon}
                                    </span>
                                    <h3 className="text-2xl font-bold">{plan.title}</h3>
                                </div>
                                <p className={`text-sm ${plan.featured ? 'text-gray-400' : 'text-muted-foreground'}`}>
                                    {plan.subtitle}
                                </p>
                            </div>

                            {/* Animated Price */}
                            <div className="mb-4">
                                <span className="text-4xl sm:text-5xl font-bold">
                                    <AnimatedPrice
                                        value={index === 0
                                            ? (addFramer1 ? plan.price + plan.framerPrice : plan.price)
                                            : (addFramer2 ? plan.price + plan.framerPrice : plan.price)
                                        }
                                    />
                                </span>
                                <span className={`text-sm ml-2 ${plan.featured ? 'text-gray-400' : 'text-muted-foreground'}`}>
                                    / {plan.priceLabel}
                                </span>
                            </div>

                            {/* Add Framer Toggle */}
                            {activeTab === 'website' && plan.framerPrice > 0 && (
                                <div className={`flex items-center justify-between p-3 rounded-xl mb-6 ${plan.featured ? 'bg-white/10' : 'bg-gray-100'
                                    }`}>
                                    <div className="flex items-center gap-2">
                                        <div className="w-6 h-6 bg-[#0055FF] rounded flex items-center justify-center">
                                            <span className="text-white text-xs font-bold">F</span>
                                        </div>
                                        <span className="text-sm font-medium">Add Framer</span>
                                        <span className="text-[#ff6b35] text-sm font-semibold">${plan.framerPrice}</span>
                                    </div>
                                    <button
                                        onClick={() => index === 0 ? setAddFramer1(!addFramer1) : setAddFramer2(!addFramer2)}
                                        className={`w-12 h-6 rounded-full transition-all relative ${(index === 0 ? addFramer1 : addFramer2)
                                            ? 'bg-[#ff6b35]'
                                            : plan.featured ? 'bg-gray-600' : 'bg-gray-300'
                                            }`}
                                    >
                                        <motion.div
                                            layout
                                            transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                            className="w-5 h-5 bg-white rounded-full absolute top-0.5"
                                            style={{
                                                left: (index === 0 ? addFramer1 : addFramer2) ? '24px' : '2px'
                                            }}
                                        />
                                    </button>
                                </div>
                            )}

                            {/* Testimonial */}
                            <div className={`p-4 rounded-xl mb-6 ${plan.featured ? 'bg-white/5' : 'bg-gray-50'
                                }`}>
                                <div className="flex items-center justify-between mb-3">
                                    <div className="flex items-center gap-3">
                                        <img
                                            src={plan.testimonial.avatar}
                                            alt={plan.testimonial.name}
                                            className="w-10 h-10 rounded-full object-cover"
                                        />
                                        <div>
                                            <div className="flex items-center gap-1">
                                                <span className="font-semibold text-sm">{plan.testimonial.name}</span>
                                                <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                                </svg>
                                            </div>
                                            <p className={`text-xs ${plan.featured ? 'text-gray-400' : 'text-muted-foreground'}`}>
                                                {plan.testimonial.role}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex gap-0.5">
                                        {[...Array(plan.testimonial.rating)].map((_, i) => (
                                            <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                            </svg>
                                        ))}
                                    </div>
                                </div>
                                <p className={`text-sm ${plan.featured ? 'text-gray-300' : 'text-muted-foreground'}`}>
                                    {plan.testimonial.text}
                                </p>
                            </div>

                            {/* CTA Button */}
                            <button
                                className={`w-full py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all mb-6 ${plan.featured
                                    ? 'bg-[#ff6b35] text-white hover:bg-[#ff5722]'
                                    : 'bg-foreground text-background hover:bg-foreground/90'
                                    }`}
                            >
                                Book a Call with Lekan
                                <ArrowRight size={18} />
                            </button>

                            {/* Features List */}
                            <div className="space-y-3">
                                {plan.features.map((feature, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <Check
                                            size={18}
                                            className="text-[#ff6b35]"
                                        />
                                        <span className={`text-sm ${plan.featured ? 'text-gray-300' : 'text-muted-foreground'}`}>
                                            {feature}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PricingSection;
