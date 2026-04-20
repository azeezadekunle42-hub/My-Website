import { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';
import AnimatedBackground from '@/components/AnimatedBackground';
import OnboardingForm from '@/components/OnboardingForm';
import FooterCTASection from '@/components/FooterCTASection';
import FloatingActions from '@/components/FloatingActions';

const Onboarding = () => {
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) return <div className="bg-white min-h-screen" />;

    return (
        <div className="relative bg-white overflow-x-hidden min-h-screen">
            <AnimatedBackground />
            <Navigation />

            {/* Main Container with vertical lines */}
            <div className="w-[96%] sm:w-[94%] md:w-[92%] lg:w-[88%] max-w-[1600px] mx-auto border-l border-r border-[#E5E7EB] bg-white relative shadow-[0_0_50px_rgba(0,0,0,0.02)] pt-[100px]">
                <div className="py-20 px-6 md:px-12 max-w-4xl mx-auto">
                    <header className="mb-16 text-center">
                        <h1 className="text-4xl md:text-6xl font-black text-black leading-tight tracking-tight mb-6">
                            The Ultimate HVAC Website Onboarding Form
                        </h1>
                        <p className="text-zinc-500 text-lg md:text-xl font-medium" style={{ fontFamily: '"Instrument Serif", serif' }}>
                            By Rasheed Lekan (HVAC Website Expert)
                        </p>
                        <p className="mt-4 text-zinc-400 text-sm font-bold uppercase tracking-widest">
                            Please allocate a good 10 to 20 minutes to complete this.
                        </p>
                    </header>
                    
                    <OnboardingForm />
                </div>
            </div>

            <FooterCTASection />
            <FloatingActions />
        </div>
    );
};

export default Onboarding;
