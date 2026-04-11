import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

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
    
    // Toggle states for individual cards
    const [toggleLeft, setToggleLeft] = useState(false);
    const [toggleRight, setToggleRight] = useState(false);

    // Reset toggles when switching tabs
    useEffect(() => {
        setToggleLeft(false);
        setToggleRight(false);
    }, [activeTab]);

    // ---- DATA MAPPING ----
    const isWebsite = activeTab === 'website';

    // TOP THEME COLORS
    const tabGradient = isWebsite 
        ? 'radial-gradient(50% 50% at 50% 12.2%, #ff6b35 0%, #d94506 100%)' 
        : 'radial-gradient(50% 50% at 50% 12.2%, #2edb4b 0%, #007a14 100%)';
    const tabShadow = isWebsite ? 'inset 0 1px 16px #ffb396' : 'inset 0 1px 16px #9cffa9';

    // === LEFT CARD DATA ===
    const leftColorHex = isWebsite ? '#ff6b35' : '#00a634';
    const leftIcon = isWebsite ? (
        // 4 Diamonds
        <svg className="w-[30px] h-[30px] shrink-0" viewBox="0 0 24 24" fill={leftColorHex} xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L15 8L21 11L15 14L12 20L9 14L3 11L9 8L12 2Z" />
            <path d="M5.5 4.5L8 6L6.5 8.5L4 7L5.5 4.5Z" />
            <path d="M18.5 4.5L20 7L17.5 8.5L16 6L18.5 4.5Z" />
            <path d="M18.5 17.5L16 16L17.5 13.5L20 15L18.5 17.5Z" />
            <path d="M5.5 17.5L4 15L6.5 13.5L8 16L5.5 17.5Z" />
        </svg>
    ) : (
        // Branding Triangle
        <svg className="w-[30px] h-[30px] shrink-0" viewBox="0 0 24 24" fill={leftColorHex} xmlns="http://www.w3.org/2000/svg">
            <path d="M11.9998 1L18 11H6L11.9998 1ZM13 13.5H21V21.5H13V13.5ZM6.75 22C9.37335 22 11.5 19.8734 11.5 17.25C11.5 14.6266 9.37335 12.5 6.75 12.5C4.12665 12.5 2 14.6266 2 17.25C2 19.8734 4.12665 22 6.75 22Z"/>
        </svg>
    );

    const leftTitle = isWebsite ? 'Landing Page' : 'Branding';
    const leftSubtitle = isWebsite ? 'Best Value for High-Converting Website' : 'Best Value for Logo & Branding Design';
    const leftBasePrice = isWebsite ? 740 : 540;
    const leftAddonPrice = isWebsite ? 840 : 1380;
    const leftTotalPrice = toggleLeft ? leftBasePrice + leftAddonPrice : leftBasePrice;
    
    const leftBaseLabel = isWebsite ? '/ Figma Design' : '/ Logo Design';
    const leftUpgradedLabel = isWebsite ? '/ Figma Design + Framer' : '/ Logo + Brand Guidelines';
    const leftLabel = toggleLeft ? leftUpgradedLabel : leftBaseLabel;

    const leftToggleColor = isWebsite ? '#2194ff' : '#0fd11c'; // Blue background for Framer icon on website
    const leftToggleLabel = isWebsite ? 'Add Framer' : 'Add Branding';
    const leftToggleCostColor = isWebsite ? '#ff6b35' : '#009128';

    const leftReviewImg = isWebsite 
        ? 'https://randomuser.me/api/portraits/men/32.jpg' 
        : 'https://framerusercontent.com/images/zjjpdmV0vNLhsLS6Xn9gHLvo9Y.jpg';
    
    const leftReviewName = isWebsite ? 'Paul Wachu' : 'Imran Alif';
    const leftReviewCompany = isWebsite ? 'Founder at Pagapol' : 'Founder at Itevs';
    const leftReviewText = isWebsite 
        ? "Working with Lekan was an absolute joy. His ability to capture and bring to life my ideas into visually was amazing for exceptional job." 
        : "Lekan is perhaps the most professional and nice experience I've heard had in the design market. I would highly recommend him.";

    const leftFeaturesBase = isWebsite ? [
        '2 Week Delivery + Revision',
        'Motion Design Included',
        'Per Extra Page for $380',
        'Desktop, Tablet, Mobile Responsive',
        'Video Support & Framer Using Guide',
        'Unlimited Revisions'
    ] : [
        '1 Week Delivery + Revision',
        'Only Logo Design',
        'Basic Logo Animation FREE',
        'AI, EPS, PDF, SVG, JPG, PNG File',
        'Favicon & App Icon Design',
        'Unlimited Revisions'
    ];
    const leftFeaturesUpgraded = isWebsite ? [
        '2 Week Delivery + Revision', 
        'Motion Design Included',
        'Per Extra Page for $380',
        'Desktop, Tablet, Mobile Responsive',
        'Video Support & Framer Using Guide',
        'Unlimited Revisions'
    ] : [
        '3 Week Delivery + Revision',
        'Logo Design + Brand Design',
        'Advance Logo Animation FREE',
        'Favicon & App Icon Design',
        'AI, EPS, PDF, SVG, JPG, PNG File',
        'Unlimited Revisions'
    ];
    const leftFeatures = toggleLeft ? leftFeaturesUpgraded : leftFeaturesBase;

    // === RIGHT CARD DATA ===
    const rightColorHex = isWebsite ? '#ff6b35' : '#75b3ff';
    const rightBgGradient = isWebsite 
        ? 'radial-gradient(50% 33% at 93.8% 4.4%, #5c3a2a 0%, #000 100%)' 
        : 'radial-gradient(50% 33% at 93.8% 4.4%, #5c4f4a 0%, #000 100%)';
    const rightIcon = isWebsite ? (
        // Grid Squares
        <svg className="w-[30px] h-[30px] shrink-0" viewBox="0 0 24 24" fill={rightColorHex} xmlns="http://www.w3.org/2000/svg">
            <path d="M4 4H10V10H4V4ZM14 4H20V10H14V4ZM4 14H10V20H4V14ZM14 14H20V20H14V14Z" />
        </svg>
    ) : (
        // App Squares
        <svg className="w-[30px] h-[30px] shrink-0" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" clipRule="evenodd" d="M2 4.25C2 3.00736 3.00736 2 4.25 2H15.75C16.9926 2 18 3.00736 18 4.25V12.75C18 13.9926 16.9926 15 15.75 15H12.6448C12.8417 15.6619 13.2292 16.2418 13.7449 16.6767C13.9856 16.8798 14.0738 17.2116 13.9657 17.5074C13.8576 17.8032 13.5762 18 13.2613 18H6.73881C6.42387 18 6.14248 17.8032 6.03437 17.5074C5.92627 17.2116 6.01449 16.8798 6.25522 16.6767C6.77086 16.2418 7.15838 15.6619 7.35525 15H4.25C3.00736 15 2 13.9926 2 12.75V4.25ZM3.5 4.25C3.5 3.83579 3.83579 3.5 4.25 3.5H15.75C16.1642 3.5 16.5 3.83579 16.5 4.25V11.75C16.5 12.1642 16.1642 12.5 15.75 12.5H4.25C3.83579 12.5 3.5 12.1642 3.5 11.75V4.25Z" fill={rightColorHex}/>
        </svg>
    );

    const rightTitle = isWebsite ? 'Multi Page' : 'Web/Mobile App';
    const rightSubtitle = isWebsite ? 'Best Value for Growing Business Website' : 'Best Value for Web & Mobile App Design';
    const rightBasePrice = isWebsite ? 1260 : 640;
    const rightAddonPrice = isWebsite ? 1480 : 0;
    const rightTotalPrice = toggleRight && isWebsite ? rightBasePrice + rightAddonPrice : rightBasePrice;
    
    const rightBaseLabel = isWebsite ? '/ Figma Design' : '/ Per 10 Screens';
    const rightUpgradedLabel = isWebsite ? '/ Figma Design + Framer' : rightBaseLabel;
    const rightLabel = toggleRight && isWebsite ? rightUpgradedLabel : rightBaseLabel;

    const rightReviewImg = 'https://framerusercontent.com/images/HzaDONFomBKJaPYbarCyHYUvE.jpeg';
    const rightReviewName = 'Matalon';
    const rightReviewCompany = isWebsite ? 'Founder at Clymb' : 'Fiverr Client';
    const rightReviewText = isWebsite 
        ? "He worked really hard to make sure I was satisfied. Even provided additional work & made everything easy for me."
        : "Lekan delivered excellent work and was super patient with me till I was happy with the results. Will come again & want to work with him.";

    const rightFeaturesBase = isWebsite ? [
        { text: '3 Week Delivery + Revision', type: 'light' },
        { text: 'Home Page + 4 Pages = 5 Pages', type: 'light' },
        { text: 'Per Extra Page for $380', type: 'faint' },
        { text: 'Desktop, Tablet, Mobile Responsive', type: 'light' },
        { text: 'Video Support & Framer Using Guide', type: 'light' },
        { text: 'Unlimited Revisions', type: 'faint' }
    ] : [
        { text: 'Web App or Dashboard Screens', type: 'light' },
        { text: 'Mobile App Design Screens', type: 'light' },
        { text: 'Per Extra Page for $380', type: 'faint' },
        { text: 'Desktop, Tablet, Mobile Responsive', type: 'faint' },
        { text: 'Video Support & Using Guide', type: 'light' },
        { text: 'Unlimited Revisions', type: 'faint' }
    ];
    const rightFeaturesUpgraded = isWebsite ? [
        { text: '4 Week Delivery + Revision', type: 'light' },
        { text: 'Home Page + 4 Pages = 5 Pages', type: 'light' },
        { text: 'Per Extra Page for $380', type: 'faint' },
        { text: 'Desktop, Tablet, Mobile Responsive', type: 'light' },
        { text: 'Video Support & Framer Using Guide', type: 'light' },
        { text: 'Unlimited Revisions', type: 'faint' }
    ] : rightFeaturesBase;
    const rightFeatures = toggleRight && isWebsite ? rightFeaturesUpgraded : rightFeaturesBase;

    return (
        <section id="pricing" className="w-full bg-[#f9f9f9] py-16 px-4 font-sans min-h-[100vh] flex items-center justify-center">
            <div className="w-full max-w-[1100px] mx-auto flex flex-col items-center gap-10">
                
                {/* Title Area */}
                <div className="flex flex-col items-center gap-[30px] w-full">
                    {/* Spot Badge */}
                    <div className="flex items-center gap-1.5 px-4 py-3 rounded-full border border-[#e3e3e3] bg-white shadow-sm">
                        <div className="w-2 h-2 rounded-full bg-[#0fd11c] shadow-[0_1px_5px_1px_rgba(95,250,5,0.58)] animate-pulse" style={{ animationDuration: '2s' }}></div>
                        <span className="text-[13px] font-medium tracking-tight text-[#3d3d3d] ml-1">Only</span>
                        <span className="text-[13px] font-bold tracking-tight text-[#3d3d3d]">1</span>
                        <span className="text-[13px] font-medium tracking-tight text-[#3d3d3d]">Spot Left for this Month</span>
                    </div>

                    {/* Heading Block */}
                    <div className="flex flex-col items-center gap-2.5">
                        <h2 className="text-[38px] md:text-[60px] font-bold tracking-wide leading-[1.2] md:leading-[76px] text-black text-center font-sans">
                            My Pricing Plan
                        </h2>
                        <p className="text-[17px] md:text-[20px] tracking-tight leading-[34px] text-black text-center max-w-[600px] font-sans">
                            Your perfect website is just a click away. Simple plans to get you started.
                        </p>
                    </div>
                </div>

                {/* Cards Wrapper */}
                <div className="flex flex-col items-center gap-[34px] w-full">
                    
                    {/* Tab Bar */}
                    <div className="flex items-center bg-black rounded-[13px] p-1.5 w-[260px] gap-1.5">
                        <button 
                            onClick={() => setActiveTab('website')}
                            className={`flex-1 flex items-center justify-center py-3 text-[19px] font-medium leading-none rounded-lg transition-all duration-200 select-none ${
                                activeTab === 'website' 
                                    ? 'text-white' 
                                    : 'text-white/80 bg-transparent hover:bg-white/10'
                            }`}
                            style={activeTab === 'website' ? { background: tabGradient, boxShadow: tabShadow } : {}}
                        >
                            Website
                        </button>
                        <button 
                            onClick={() => setActiveTab('branding')}
                            className={`flex-1 flex items-center justify-center py-3 text-[19px] font-medium leading-none rounded-lg transition-all duration-200 select-none ${
                                activeTab === 'branding' 
                                    ? 'text-white' 
                                    : 'text-white/80 bg-transparent hover:bg-white/10'
                            }`}
                            style={activeTab === 'branding' ? { background: tabGradient, boxShadow: tabShadow } : {}}
                        >
                            Branding
                        </button>
                    </div>

                    {/* Cards Row Container */}
                    <div className="flex flex-col md:flex-row gap-4 w-full max-w-[1006px] bg-white/70 border-2 border-white/90 rounded-[30px] p-[3px] shadow-[0_0_70px_rgba(204,204,204,0.2)] font-sans">
                        
                        {/* LEFT CARD */}
                        <div className="flex-1 bg-white border-2 border-transparent rounded-[22px] overflow-hidden flex flex-col">
                            {/* Card Top Left */}
                            <div className="p-6 md:px-5 md:pt-6 md:pb-5 flex flex-col gap-4.5 rounded-[18px]">
                                
                                <div className="flex items-center gap-1.5 w-full mb-1">
                                    {leftIcon}
                                    <span className="text-[27px] font-bold tracking-tight leading-tight text-black">{leftTitle}</span>
                                </div>

                                <p className="text-[14px] font-medium tracking-tight text-black/50 mb-1">{leftSubtitle}</p>

                                <div className="flex items-end gap-1.5 mb-2 overflow-hidden h-10">
                                    <span className="text-[38px] font-bold tracking-tight leading-none text-[#292929]">
                                        <AnimatedPrice value={leftTotalPrice} />
                                    </span>
                                    <AnimatePresence mode="wait">
                                        <motion.span
                                            key={toggleLeft ? "upgraded" : "default"}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -10 }}
                                            className="text-[16px] font-medium tracking-wide text-black/50 pb-1 translate-y-[-2px] origin-bottom inline-block whitespace-nowrap"
                                        >
                                            {leftLabel}
                                        </motion.span>
                                    </AnimatePresence>
                                </div>

                                {/* Framer Toggle Box - Left */}
                                <div className="flex items-center gap-2 p-3 bg-white border border-[#ededed] rounded-xl mb-1 mt-1">
                                    <div className="w-[34px] h-[34px] rounded-md overflow-hidden shrink-0 flex items-center justify-center text-[13px] font-bold text-[#444]" style={{ backgroundColor: isWebsite ? '#e6f0ff' : '#f0f0f0' }}>
                                        {isWebsite ? (
                                            <div className="w-6 h-6 bg-[#0055FF] flex items-center justify-center rounded">
                                                <svg width="10" height="14" viewBox="0 0 14 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0 0H14V7H7L0 14V0Z" fill="white"/>
                                                    <path d="M7 7H14V14H7L14 21H7L0 14H7V7Z" fill="white"/>
                                                </svg>
                                            </div>
                                        ) : (
                                            <img src="https://framerusercontent.com/assets/mlxYz67KFJ2gC6r2LF4r2rvOzsI.png" alt="Icon" className="w-full h-full object-cover" />
                                        )}
                                    </div>
                                    <span className="flex-1 text-[17px] font-semibold text-[#3d3d3d]">
                                        {leftToggleLabel} <span className="font-semibold" style={{ color: leftToggleCostColor }}>+${leftAddonPrice}</span>
                                    </span>
                                    <button 
                                        onClick={() => setToggleLeft(!toggleLeft)}
                                        className={`w-[46px] h-[26px] rounded-full shrink-0 flex items-center transition-colors duration-300 cursor-pointer ${toggleLeft ? (isWebsite ? 'bg-[#ff6b35]' : 'bg-[#0fd11c]') + ' pl-[23px] pr-[3px]' : 'bg-[#b8b8b8] px-[3px]'}`}
                                    >
                                        <motion.div 
                                            layout
                                            className="w-[20px] h-[20px] bg-white rounded-full shadow-sm"
                                        />
                                    </button>
                                </div>

                                {/* Review Card */}
                                <div className="bg-white border border-[#ededed] rounded-2xl p-4 md:px-5 md:pt-[17px] md:pb-[19px] flex flex-col gap-2 mb-2 mt-1">
                                    <div className="flex flex-wrap items-center justify-between gap-y-3 gap-x-4 w-full">
                                        <div className="flex items-center gap-3.5">
                                            <div className="w-11 h-11 md:w-[52px] md:h-[52px] rounded-full overflow-hidden shrink-0 bg-[#ddd]">
                                                <img src={leftReviewImg} alt={leftReviewName} className="w-full h-full object-cover block" />
                                            </div>
                                            <div className="flex flex-col gap-1 overflow-hidden">
                                                <div className="flex items-center gap-1">
                                                    <span className="text-[15px] md:text-[16px] font-semibold tracking-tight text-[#292929] whitespace-nowrap">{leftReviewName}</span>
                                                    <svg className="w-[15px] h-[15px] md:w-[17px] md:h-[17px] shrink-0" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <circle cx="12.1016" cy="12.6797" r="6.75781"/>
                                                        <path d="M8.70156 23.1797L6.80156 19.9797L3.20156 19.1797L3.55156 15.4797L1.10156 12.6797L3.55156 9.87969L3.20156 6.17969L6.80156 5.37969L8.70156 2.17969L12.1016 3.62969L15.5016 2.17969L17.4016 5.37969L21.0016 6.17969L20.6516 9.87969L23.1016 12.6797L20.6516 15.4797L21.0016 19.1797L17.4016 19.9797L15.5016 23.1797L12.1016 21.7297L8.70156 23.1797ZM11.0516 16.2297L16.7016 10.5797L15.3016 9.12969L11.0516 13.3797L8.90156 11.2797L7.50156 12.6797L11.0516 16.2297Z" fill="#2194ff"/>
                                                    </svg>
                                                </div>
                                                <span className="text-[13px] md:text-[14px] text-[#2d2d2d]/70 whitespace-nowrap">{leftReviewCompany}</span>
                                            </div>
                                        </div>
                                        <div className="flex items-center shrink-0">
                                            {[1,2,3,4,5].map(i => (
                                                <svg key={i} className="w-[18px] h-[18px] md:w-[22px] md:h-[22px]" viewBox="0 0 20 20" fill="none"><path fillRule="evenodd" clipRule="evenodd" d="M10.868 2.884C10.547 2.112 9.453 2.112 9.132 2.884L7.301 7.285L2.549 7.666C1.716 7.733 1.378 8.773 2.013 9.317L5.633 12.419L4.527 17.056C4.333 17.869 5.218 18.512 5.932 18.076L10 15.591L14.069 18.076C14.782 18.512 15.667 17.869 15.473 17.056L14.367 12.419L17.987 9.317C18.622 8.773 18.284 7.733 17.451 7.666L12.699 7.285L10.868 2.884Z" fill="#FF9800"/></svg>
                                            ))}
                                        </div>
                                    </div>
                                    <p className="text-[16px] tracking-tight leading-[24px] text-[#3d3d3d] min-h-[60px]">
                                        {leftReviewText}
                                    </p>
                                </div>

                                {/* CTA Button Left */}
                                <a href="https://cal.com/smartdigitalidea/call" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 px-6 py-[19px] rounded-[14px] cursor-pointer w-full transition-opacity duration-150 hover:opacity-90 bg-black shadow-[inset_0_0_30px_rgba(255,255,255,0.4)] mt-[5px]">
                                    <span className="text-[18px] font-medium tracking-tight text-white whitespace-nowrap">Book a Call with Lekan</span>
                                    <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M15.0378 6.34317L13.6269 7.76069L16.8972 11.0157L3.29211 11.0293L3.29413 13.0293L16.8619 13.0157L13.6467 16.2459L15.0643 17.6568L20.7079 11.9868L15.0378 6.34317Z" fill="white"/>
                                    </svg>
                                </a>

                            </div>

                            {/* Features Left */}
                            <div className="flex flex-col gap-2.5 px-[18px] pb-5 md:pt-0 pt-2 relative">
                                <AnimatePresence mode="popLayout">
                                    {leftFeatures.map((feat, i) => (
                                        <motion.div 
                                            key={`${activeTab}-${toggleLeft}-${i}`}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: i * 0.05, duration: 0.2 }}
                                            className="flex items-center gap-1.5"
                                        >
                                            <svg className="w-[26px] h-[26px] shrink-0" viewBox="0 0 29 29" fill="none"><path d="M11.9979 22.3742L4.82031 15.1966L7.02706 12.9901L11.9979 17.961L22.6855 7.27344L24.8922 9.4799L11.9979 22.3742Z" fill={leftColorHex}/></svg>
                                            <span className="text-[18px] font-medium tracking-tight text-[#292929] whitespace-nowrap overflow-hidden text-ellipsis">{feat}</span>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </div>
                        </div>

                        {/* RIGHT CARD */}
                        <div className="flex-1 rounded-[28px] overflow-hidden flex flex-col shadow-[-10px_0_20px_#ededed] transition-colors duration-500" style={{ background: rightBgGradient }}>
                            {/* Card Top Right */}
                            <div className="p-6 md:px-5 md:pt-6 md:pb-5 flex flex-col gap-4.5 rounded-[18px]">
                                
                                <div className="flex items-center gap-1.5 w-full mb-1">
                                    {rightIcon}
                                    <span className="text-[27px] font-semibold tracking-tight leading-tight text-white">{rightTitle}</span>
                                </div>

                                <p className="text-[14px] font-medium tracking-tight text-white/60 mb-1">{rightSubtitle}</p>

                                <div className="flex items-end gap-1.5 mb-2 overflow-hidden h-10">
                                    <span className="text-[38px] font-bold tracking-tight leading-none text-white">
                                        <AnimatedPrice value={rightTotalPrice} />
                                    </span>
                                    <AnimatePresence mode="wait">
                                        <motion.span
                                            key={toggleRight ? "upgraded" : "default"}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -10 }}
                                            className="text-[16px] font-medium tracking-wide text-white/60 pb-1 translate-y-[-2px] origin-bottom inline-block whitespace-nowrap"
                                        >
                                            {rightLabel}
                                        </motion.span>
                                    </AnimatePresence>
                                </div>

                                {/* Framer / Redesign row right */}
                                {isWebsite ? (
                                    <div className="flex items-center gap-2 p-3 bg-[#303030] border border-white/5 rounded-xl mb-1 h-[60px] mt-1">
                                        <div className="w-[34px] h-[34px] rounded-md overflow-hidden shrink-0 bg-[#282828] flex items-center justify-center text-[13px] font-bold">
                                            <div className="w-6 h-6 bg-[#0055FF] flex items-center justify-center rounded">
                                                <svg width="10" height="14" viewBox="0 0 14 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0 0H14V7H7L0 14V0Z" fill="white"/>
                                                    <path d="M7 7H14V14H7L14 21H7L0 14H7V7Z" fill="white"/>
                                                </svg>
                                            </div>
                                        </div>
                                        <span className="flex-1 text-[17px] font-medium text-[#f0f0f0]">
                                            Add Framer <span className="text-[#ff6b35]"> +$1480</span>
                                        </span>
                                        <button 
                                            onClick={() => setToggleRight(!toggleRight)}
                                            className={`w-[46px] h-[26px] rounded-full shrink-0 flex items-center transition-colors duration-300 cursor-pointer ${toggleRight ? 'bg-[#ff6b35] pl-[23px] pr-[3px]' : 'bg-[#777] px-[3px]'}`}
                                        >
                                            <motion.div 
                                                layout
                                                className="w-[20px] h-[20px] bg-white rounded-full shadow-sm"
                                            />
                                        </button>
                                    </div>
                                ) : (
                                    <div className="flex items-center gap-2 p-3 bg-[#303030] border border-white/5 rounded-xl mb-1 h-[60px] mt-1">
                                        <div className="w-[34px] h-[34px] rounded-md overflow-hidden shrink-0 bg-[#555] flex items-center justify-center text-[13px] font-bold text-[#ddd]">
                                            <img src="https://framerusercontent.com/assets/Z9g0VspE19k0eR9k0SX6LnljT0.png" alt="R" className="w-[28px] h-[28px] rounded" />
                                        </div>
                                        <span className="flex-1 text-[17px] font-medium text-[#f0f0f0]">
                                            Redesign Service Available <span className="text-[#fff566]"> (No Devs)</span>
                                        </span>
                                    </div>
                                )}

                                {/* Review Card */}
                                <div className="bg-white border border-[#ededed] rounded-2xl p-4 md:px-5 md:pt-[17px] md:pb-[19px] flex flex-col gap-2 mb-2 h-[178px] mt-1">
                                    <div className="flex flex-wrap items-center justify-between gap-y-3 gap-x-4 w-full">
                                        <div className="flex items-center gap-3.5">
                                            <div className="w-11 h-11 md:w-[52px] md:h-[52px] rounded-full overflow-hidden shrink-0 bg-[#ddd]">
                                                <img src={rightReviewImg} alt={rightReviewName} className="w-full h-full object-cover block" />
                                            </div>
                                            <div className="flex flex-col gap-1 overflow-hidden">
                                                <div className="flex items-center gap-1">
                                                    <span className="text-[15px] md:text-[16px] font-semibold tracking-tight text-[#292929] whitespace-nowrap">{rightReviewName}</span>
                                                    <svg className="w-[15px] h-[15px] md:w-[17px] md:h-[17px] shrink-0" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <circle cx="12.1016" cy="12.6797" r="6.75781"/>
                                                        <path d="M8.70156 23.1797L6.80156 19.9797L3.20156 19.1797L3.55156 15.4797L1.10156 12.6797L3.55156 9.87969L3.20156 6.17969L6.80156 5.37969L8.70156 2.17969L12.1016 3.62969L15.5016 2.17969L17.4016 5.37969L21.0016 6.17969L20.6516 9.87969L23.1016 12.6797L20.6516 15.4797L21.0016 19.1797L17.4016 19.9797L15.5016 23.1797L12.1016 21.7297L8.70156 23.1797ZM11.0516 16.2297L16.7016 10.5797L15.3016 9.12969L11.0516 13.3797L8.90156 11.2797L7.50156 12.6797L11.0516 16.2297Z" fill="#2194ff"/>
                                                    </svg>
                                                </div>
                                                <span className="text-[13px] md:text-[14px] text-[#2d2d2d]/70 whitespace-nowrap">{rightReviewCompany}</span>
                                            </div>
                                        </div>
                                        <div className="flex items-center shrink-0">
                                            {[1,2,3,4,5].map(i => (
                                                <svg key={i} className="w-[18px] h-[18px] md:w-[22px] md:h-[22px]" viewBox="0 0 20 20" fill="none"><path fillRule="evenodd" clipRule="evenodd" d="M10.868 2.884C10.547 2.112 9.453 2.112 9.132 2.884L7.301 7.285L2.549 7.666C1.716 7.733 1.378 8.773 2.013 9.317L5.633 12.419L4.527 17.056C4.333 17.869 5.218 18.512 5.932 18.076L10 15.591L14.069 18.076C14.782 18.512 15.667 17.869 15.473 17.056L14.367 12.419L17.987 9.317C18.622 8.773 18.284 7.733 17.451 7.666L12.699 7.285L10.868 2.884Z" fill="#FF9700"/></svg>
                                            ))}
                                        </div>
                                    </div>
                                    <p className="text-[16px] tracking-tight leading-[24px] text-[#3d3d3d]">
                                        {rightReviewText}
                                    </p>
                                </div>

                                {/* CTA Button Right */}
                                <a href="https://cal.com/smartdigitalidea/call" target="_blank" rel="noopener noreferrer" 
                                    className="flex items-center justify-center gap-2 px-6 py-[19px] rounded-[14px] cursor-pointer w-full transition-opacity duration-150 hover:opacity-90 shadow-[inset_0_0_30px_rgba(255,255,255,0.6)] mt-[5px]"
                                    style={isWebsite ? { backgroundColor: '#ff6b35', boxShadow: 'none' } : { backgroundColor: 'transparent' }}
                                >
                                    <span className="text-[18px] font-medium tracking-tight text-white whitespace-nowrap">Book a Call with Lekan</span>
                                    <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M15.0378 6.34317L13.6269 7.76069L16.8972 11.0157L3.29211 11.0293L3.29413 13.0293L16.8619 13.0157L13.6467 16.2459L15.0643 17.6568L20.7079 11.9868L15.0378 6.34317Z" fill="white"/>
                                    </svg>
                                </a>

                            </div>

                            {/* Features Right */}
                            <div className="flex flex-col gap-2.5 px-[18px] pb-5 md:pt-0 pt-2 flex-[1] relative">
                                <AnimatePresence mode="popLayout">
                                    {rightFeatures.map((feat, i) => (
                                        <motion.div 
                                            key={`${activeTab}-${toggleRight}-${i}`}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: i * 0.05, duration: 0.2 }}
                                            className="flex items-center gap-1.5 w-full overflow-hidden"
                                        >
                                            <svg className="w-[26px] h-[26px] shrink-0" viewBox="0 0 29 29" fill="none"><path d="M11.9979 22.3742L4.82031 15.1966L7.02706 12.9901L11.9979 17.961L22.6855 7.27344L24.8922 9.4799L11.9979 22.3742Z" fill={rightColorHex}/></svg>
                                            <span className={`text-[18px] font-medium tracking-tight whitespace-nowrap overflow-hidden text-ellipsis ${feat.type === 'light' ? 'text-[#f0f0f0]' : 'text-white/60'}`}>{feat.text}</span>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default PricingSection;
