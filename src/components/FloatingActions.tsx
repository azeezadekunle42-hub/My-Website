import { useState, useEffect } from 'react';
import { m, AnimatePresence } from 'framer-motion';

const FloatingActions = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
    const [isOnDarkSection, setIsOnDarkSection] = useState(false);
    const [isMounted, setIsMounted] = useState(false);

    // Fix hydration - wait for mount before rendering interactive elements
    useEffect(() => {
        setIsMounted(true);
    }, []);

    useEffect(() => {
        if (!isMounted) return;

        const handleScroll = () => {
            if (window.scrollY > 400) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }

            // Check if we're near the footer (dark section) - hide blur gradient there
            const footer = document.querySelector('footer');
            if (footer) {
                const footerTop = footer.getBoundingClientRect().top;
                setIsOnDarkSection(footerTop < window.innerHeight);
            }
        };

        // Run once on mount
        handleScroll();

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [isMounted]);

    if (!isMounted) return null;

    return (
        <AnimatePresence>
            {isVisible && (
                <m.div
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 50, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                    className="hidden md:flex fixed left-0 right-0 z-50 justify-center px-4"
                    style={{
                        bottom: 'max(24px, calc(20px + env(safe-area-inset-bottom, 0px)))',
                        willChange: "transform, opacity"
                    }}
                >
                    {/* Framer-style pill container */}
                    <div 
                        className="flex items-center gap-3 p-3 rounded-[48px] border border-[#dedede] bg-white/50 backdrop-blur-[5px] shadow-sm transform-gpu"
                        onMouseEnter={() => setIsHovered(true)}
                        onMouseLeave={() => setIsHovered(false)}
                    >
                        <div className="flex items-center gap-2">
                            {/* Contact Button */}
                            <m.a
                                href="mailto:contact@smartdigitalidea.com"
                                className="relative flex items-center justify-center gap-2 overflow-hidden bg-black rounded-full transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]"
                                style={{
                                    height: '48px',
                                    minWidth: isHovered ? 'auto' : '48px',
                                    paddingLeft: isHovered ? '16px' : '0',
                                    paddingRight: isHovered ? '20px' : '0',
                                    willChange: "width, padding, box-shadow",
                                    boxShadow: `
                                        inset 0px 2px 4px 0px rgba(255, 255, 255, 0.4),
                                        0px 0.74px 0.74px -0.75px rgba(0, 0, 0, 0.33),
                                        0px 2.01px 2.01px -1.5px rgba(0, 0, 0, 0.32),
                                        0px 4.43px 4.43px -2.25px rgba(0, 0, 0, 0.3),
                                        0px 9.83px 9.83px -3px rgba(0, 0, 0, 0.25),
                                        0px 25px 25px -3.75px rgba(0, 0, 0, 0.11),
                                        0px 0px 0px 1px rgb(130, 130, 130)
                                    `
                                }}
                            >
                                <div className="w-6 h-6 flex flex-shrink-0 items-center justify-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="white" className="w-full h-full">
                                        <g>
                                            <path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48Zm-8,144H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z" />
                                        </g>
                                    </svg>
                                </div>
                                <m.span
                                    initial={false}
                                    animate={{ 
                                        width: isHovered ? 'auto' : 0,
                                        opacity: isHovered ? 1 : 0,
                                        display: isHovered ? 'inline' : 'none'
                                    }}
                                    className="text-white text-[14px] font-semibold whitespace-nowrap overflow-hidden"
                                >
                                    Contact
                                </m.span>
                            </m.a>

                            {/* Book a Call Button */}
                            <m.a
                                href="https://cal.com/smartdigitalidea/call"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="relative flex items-center justify-center gap-2 overflow-hidden bg-black rounded-full transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]"
                                style={{
                                    height: '48px',
                                    minWidth: isHovered ? 'auto' : '48px',
                                    paddingLeft: isHovered ? '16px' : '0',
                                    paddingRight: isHovered ? '20px' : '0',
                                    willChange: "width, padding, box-shadow",
                                    boxShadow: `
                                        inset 0px 2px 4px 0px rgba(255, 255, 255, 0.4),
                                        0px 0.74px 0.74px -0.75px rgba(0, 0, 0, 0.33),
                                        0px 2.01px 2.01px -1.5px rgba(0, 0, 0, 0.32),
                                        0px 4.43px 4.43px -2.25px rgba(0, 0, 0, 0.3),
                                        0px 9.83px 9.83px -3px rgba(0, 0, 0, 0.25),
                                        0px 25px 25px -3.75px rgba(0, 0, 0, 0.11),
                                        0px 0px 0px 1px rgb(130, 130, 130)
                                    `
                                }}
                            >
                                <div className="w-6 h-6 flex flex-shrink-0 items-center justify-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="white" className="w-full h-full">
                                        <g>
                                            <path d="M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32Zm0,48H48V48H72v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24Z" />
                                        </g>
                                    </svg>
                                </div>
                                <m.span
                                    initial={false}
                                    animate={{ 
                                        width: isHovered ? 'auto' : 0,
                                        opacity: isHovered ? 1 : 0,
                                        display: isHovered ? 'inline' : 'none'
                                    }}
                                    className="text-white text-[14px] font-semibold whitespace-nowrap overflow-hidden"
                                >
                                    Book a call
                                </m.span>
                            </m.a>

                        </div>
                    </div>
                </m.div>
            )}
        </AnimatePresence>
    );

};

export default FloatingActions;

