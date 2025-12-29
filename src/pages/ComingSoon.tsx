import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowRight } from 'lucide-react';

const ComingSoon = () => {
    const [timeLeft, setTimeLeft] = useState({
        days: 4,
        hours: 0,
        minutes: 0,
        seconds: 0
    });

    useEffect(() => {
        // Target date: 4 days from now
        const targetDate = new Date();
        targetDate.setDate(targetDate.getDate() + 4);

        const timer = setInterval(() => {
            const now = new Date().getTime();
            const distance = targetDate.getTime() - now;

            if (distance < 0) {
                clearInterval(timer);
                return;
            }

            setTimeLeft({
                days: Math.floor(distance / (1000 * 60 * 60 * 24)),
                hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
                seconds: Math.floor((distance % (1000 * 60)) / 1000)
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    return (
        <div className="relative min-h-screen flex items-center justify-center bg-[#050505] text-white overflow-hidden font-sans">
            {/* Dynamic Background Elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[120px]" />
            </div>

            {/* Grid Pattern */}
            <div className="absolute inset-0 opacity-20 pointer-events-none" style={{
                backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.05) 1px, transparent 0)',
                backgroundSize: '40px 40px'
            }} />

            <div className="relative z-10 w-full max-w-4xl px-6 py-12 text-center">
                {/* Logo/Identity */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="mb-12"
                >
                    <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 shadow-2xl">
                        <div className="w-2 h-2 bg-primary rounded-full animate-ping" />
                        <span className="text-xs font-bold uppercase tracking-widest text-white/80">Launching Soon</span>
                    </div>
                </motion.div>

                {/* Hero Text */}
                <motion.h1
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="text-5xl sm:text-7xl md:text-8xl font-black mb-6 tracking-tighter"
                >
                    Something <span className="text-primary italic">Extraordinary</span> <br /> is coming.
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.4 }}
                    className="text-lg md:text-xl text-white/60 mb-16 max-w-2xl mx-auto leading-relaxed"
                >
                    I'm building a new digital experience that redefines the standard for modern design.
                    Stay tuned, we're almost there.
                </motion.p>

                {/* Countdown Timer */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mb-20 max-w-3xl mx-auto">
                    {[
                        { label: 'Days', value: timeLeft.days },
                        { label: 'Hours', value: timeLeft.hours },
                        { label: 'Minutes', value: timeLeft.minutes },
                        { label: 'Seconds', value: timeLeft.seconds }
                    ].map((item, idx) => (
                        <motion.div
                            key={item.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.6 + (idx * 0.1) }}
                            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-2xl group transition-all hover:bg-white/10"
                        >
                            <div className="text-4xl md:text-5xl font-black text-white group-hover:scale-110 transition-transform mb-1">
                                {String(item.value).padStart(2, '0')}
                            </div>
                            <div className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-primary/80">
                                {item.label}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Notification Form */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 1 }}
                    className="max-w-md mx-auto"
                >
                    <div className="relative group">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-white/20"
                        />
                        <button className="absolute right-2 top-2 bottom-2 bg-primary hover:bg-primary/90 text-primary-foreground px-6 rounded-full font-bold text-sm flex items-center gap-2 transition-all shadow-lg active:scale-95 group-hover:shadow-primary/20">
                            Notify Me <ArrowRight size={16} />
                        </button>
                    </div>
                    <p className="mt-4 text-[10px] text-white/30 uppercase tracking-widest font-bold">
                        No spam. Just an invite when we're live.
                    </p>
                </motion.div>

                {/* Footer */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1.2 }}
                    className="mt-24 pt-12 border-t border-white/5"
                >
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="text-xs text-white/40 tracking-widest uppercase font-bold">
                            © 2024 Smart Digital Idea
                        </div>
                        <div className="flex items-center gap-8">
                            {['Twitter', 'Dribbble', 'LinkedIn'].map((platform) => (
                                <a
                                    key={platform}
                                    href="#"
                                    className="text-xs text-white/40 hover:text-primary transition-colors font-bold uppercase tracking-widest"
                                >
                                    {platform}
                                </a>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default ComingSoon;
