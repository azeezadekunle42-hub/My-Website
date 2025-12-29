import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FloatingActions = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Show after scrolling down 400px (past typical Hero height)
            if (window.scrollY > 400) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            <AnimatePresence>
                {isVisible && (
                    <motion.div
                        initial={{ y: 100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 100, opacity: 0 }}
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                        className="fixed bottom-8 left-0 right-0 z-50 flex justify-center pointer-events-none"
                        onMouseEnter={() => setIsHovered(true)}
                        onMouseLeave={() => setIsHovered(false)}
                    >
                        <motion.div
                            layout
                            className={`flex items-center gap-3 p-2.5 rounded-full border border-white/40 shadow-2xl transition-colors duration-300 pointer-events-auto ${isHovered
                                ? 'bg-white/40 backdrop-blur-2xl px-3.5'
                                : 'bg-white/30 backdrop-blur-xl px-2.5'
                                }`}
                            style={{
                                boxShadow: "0 8px 32px rgba(0, 0, 0, 0.12)"
                            }}
                        >
                            {/* Email Button (Left) - Anchor Icon to Right */}
                            <motion.a
                                href="mailto:contact@example.com"
                                layout
                                className="flex flex-row-reverse items-center justify-start bg-black text-white rounded-full h-12 relative overflow-hidden transition-all"
                                style={{
                                    minWidth: isHovered ? 'auto' : '48px',
                                    width: isHovered ? 'auto' : '48px',
                                    // Padding grows on the outer side (Left)
                                    paddingLeft: isHovered ? '24px' : '0',
                                    paddingRight: isHovered ? '0' : '0',
                                    gap: isHovered ? '8px' : '0',
                                    boxShadow: "0 4px 12px rgba(0,0,0,0.4)"
                                }}
                            >
                                <div className="flex-shrink-0 flex items-center justify-center w-12 h-12">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <rect width="20" height="16" x="2" y="4" rx="2" />
                                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                    </svg>
                                </div>
                                {isHovered && (
                                    <motion.span
                                        initial={{ opacity: 0, width: 0 }}
                                        animate={{ opacity: 1, width: 'auto' }}
                                        exit={{ opacity: 0, width: 0 }}
                                        transition={{ duration: 0.3, ease: "easeOut" }}
                                        className="whitespace-nowrap font-bold text-sm tracking-wide"
                                    >
                                        Contact
                                    </motion.span>
                                )}
                            </motion.a>

                            {/* Calendar Button (Right) - Anchor Icon to Left */}
                            <motion.a
                                href="#book"
                                layout
                                className="flex flex-row items-center justify-start bg-black text-white rounded-full h-12 relative overflow-hidden transition-all"
                                style={{
                                    minWidth: isHovered ? 'auto' : '48px',
                                    width: isHovered ? 'auto' : '48px',
                                    // Padding grows on the outer side (Right)
                                    paddingLeft: isHovered ? '0' : '0',
                                    paddingRight: isHovered ? '24px' : '0',
                                    gap: isHovered ? '8px' : '0',
                                    boxShadow: "0 4px 12px rgba(0,0,0,0.4)"
                                }}
                            >
                                <div className="flex-shrink-0 flex items-center justify-center w-12 h-12">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                                        <line x1="16" y1="2" x2="16" y2="6" />
                                        <line x1="8" y1="2" x2="8" y2="6" />
                                        <line x1="3" y1="10" x2="21" y2="10" />
                                        <path d="M8 14h.01" />
                                    </svg>
                                </div>
                                {isHovered && (
                                    <motion.span
                                        initial={{ opacity: 0, width: 0 }}
                                        animate={{ opacity: 1, width: 'auto' }}
                                        exit={{ opacity: 0, width: 0 }}
                                        transition={{ duration: 0.3, ease: "easeOut" }}
                                        className="whitespace-nowrap font-bold text-sm tracking-wide"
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
