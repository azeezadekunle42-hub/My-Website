import React, { createContext, useContext, useRef } from 'react';
import { useScroll, MotionValue } from 'framer-motion';

interface ScrollContextType {
  containerRef: React.RefObject<HTMLDivElement>;
  scrollYProgress: MotionValue<number>;
}

const ScrollContext = createContext<ScrollContextType | null>(null);

export const useScrollContext = () => {
  const context = useContext(ScrollContext);
  if (!context) {
    throw new Error('useScrollContext must be used within ScrollProvider');
  }
  return context;
};

export const ScrollProvider = ({ children }: { children: React.ReactNode }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  return (
    <ScrollContext.Provider value={{ containerRef, scrollYProgress }}>
      <div ref={containerRef}>
        {children}
      </div>
    </ScrollContext.Provider>
  );
};
