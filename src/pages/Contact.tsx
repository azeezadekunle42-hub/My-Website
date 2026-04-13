import { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';
import AnimatedBackground from '@/components/AnimatedBackground';
import ContactSection from '@/components/ContactSection';
import FooterCTASection from '@/components/FooterCTASection';
import FloatingActions from '@/components/FloatingActions';

const Contact = () => {
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) return <div className="bg-white min-h-screen" />;

    return (
        <div className="relative bg-white overflow-x-hidden min-h-screen">
            <AnimatedBackground />
            <Navigation />

            {/* Main Container */}
            <div className="w-full relative pt-[40px]">
                <ContactSection />
            </div>

            <FooterCTASection />
            <FloatingActions />
        </div>
    );
};

export default Contact;
