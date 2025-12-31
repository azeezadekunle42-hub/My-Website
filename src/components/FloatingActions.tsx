import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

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
        <>
            {/* Aggressive blur/fade gradient - Over-filled to 100px below screen to prevent ANY gap during mobile UI transitions */}
            {isVisible && !isOnDarkSection && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="fixed left-0 right-0 pointer-events-none z-40"
                    style={{
                        height: 'max(200px, 25vh)',
                        bottom: '-100px', // Deep over-fill to cover browser bar jumps
                        paddingBottom: 'calc(100px + env(safe-area-inset-bottom, 0px))',
                        backdropFilter: 'blur(16px)',
                        WebkitBackdropFilter: 'blur(16px)',
                        maskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.8) 40%, rgba(0,0,0,0) 100%)',
                        WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.8) 40%, rgba(0,0,0,0) 100%)'
                    }}
                />
            )}

            <AnimatePresence>
                {isVisible && (
                    <motion.div
                        initial={{ y: 50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 50, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="fixed left-0 right-0 z-50 flex justify-center px-4"
                        style={{
                            bottom: 'max(20px, calc(16px + env(safe-area-inset-bottom, 0px)))'
                        }}
                        onMouseEnter={() => setIsHovered(true)}
                        onMouseLeave={() => setIsHovered(false)}
                    >
                        {/* Glassmorphism pill with black buttons */}
                        <motion.div
                            layout
                            className={`flex items-center gap-1.5 sm:gap-2 p-1 sm:p-1.5 rounded-full transition-colors duration-300 ${isHovered
                                ? 'bg-white/50 backdrop-blur-xl'
                                : 'bg-white/40 backdrop-blur-lg'
                                }`}
                            style={{
                                boxShadow: "0 4px 24px rgba(0, 0, 0, 0.1)",
                                border: '1px solid rgba(255,255,255,0.5)'
                            }}
                        >
                            {/* Email Button - Black */}
                            <motion.a
                                href="mailto:contact@smartdigitalidea.com"
                                layout
                                className="flex items-center justify-center bg-black text-white rounded-full transition-all"
                                style={{
                                    width: isHovered ? 'auto' : '36px',
                                    height: '36px',
                                    paddingLeft: isHovered ? '14px' : '0',
                                    paddingRight: isHovered ? '14px' : '0',
                                    gap: isHovered ? '6px' : '0',
                                    boxShadow: "0 2px 8px rgba(0,0,0,0.25)"
                                }}
                            >
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <rect width="20" height="16" x="2" y="4" rx="2" />
                                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                </svg>
                                {isHovered && (
                                    <motion.span
                                        initial={{ opacity: 0, width: 0 }}
                                        animate={{ opacity: 1, width: 'auto' }}
                                        className="whitespace-nowrap font-semibold text-xs sm:text-sm"
                                    >
                                        Contact
                                    </motion.span>
                                )}
                            </motion.a>

                            {/* Calendar Button - Black */}
                            <motion.a
                                href="https://cal.com/smartdigitalidea/call"
                                target="_blank"
                                rel="noopener noreferrer"
                                layout
                                className="flex items-center justify-center bg-black text-white rounded-full transition-all"
                                style={{
                                    width: isHovered ? 'auto' : '36px',
                                    height: '36px',
                                    paddingLeft: isHovered ? '14px' : '0',
                                    paddingRight: isHovered ? '14px' : '0',
                                    gap: isHovered ? '6px' : '0',
                                    boxShadow: "0 2px 8px rgba(0,0,0,0.25)"
                                }}
                            >
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                                    <line x1="16" y1="2" x2="16" y2="6" />
                                    <line x1="8" y1="2" x2="8" y2="6" />
                                    <line x1="3" y1="10" x2="21" y2="10" />
                                </svg>
                                {isHovered && (
                                    <motion.span
                                        initial={{ opacity: 0, width: 0 }}
                                        animate={{ opacity: 1, width: 'auto' }}
                                        className="whitespace-nowrap font-semibold text-xs sm:text-sm"
                                    >
                                        Book a call
                                    </motion.span>
                                )}
                            </motion.a>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default FloatingActions;
