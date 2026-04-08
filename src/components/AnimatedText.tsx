import React from 'react';
import { motion as m } from 'framer-motion';

interface TextSegment {
  text: string;
  className?: string;
}

interface AnimatedTextProps {
  text?: string;
  segments?: TextSegment[];
  className?: string;
  delay?: number;
  mode?: 'word' | 'line';
  as?: keyof JSX.IntrinsicElements;
  style?: React.CSSProperties;
}

const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  segments,
  className = '',
  delay = 0,
  mode = 'word',
  as: Component = 'div',
  style = {}
}) => {
  // If text is provided, convert to segments
  const finalSegments: TextSegment[] = segments || (text ? [{ text }] : []);

  if (mode === 'line') {
    return (
      <Component className={className} style={style}>
        {finalSegments.map((segment, segIdx) => (
          <m.span
            key={`seg-${segIdx}`}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-20px' }}
            transition={{
              duration: 0.8,
              delay: delay + segIdx * 0.1,
              ease: [0.23, 1, 0.32, 1]
            }}
            className={`inline-block ${segment.className || ''}`}
          >
            {segment.text}
          </m.span>
        ))}
      </Component>
    );
  }

  // Word mode
  let wordCounter = 0;

  return (
    <Component className={`${className} flex flex-wrap gap-x-[0.25em]`} style={style}>
      {finalSegments.map((segment, segIdx) => {
        const words = segment.text.split(' ');
        return words.map((word, wordIdx) => {
          const currentCount = wordCounter++;
          return (
            <m.span
              key={`${segIdx}-${wordIdx}`}
              initial={{ opacity: 0, filter: 'blur(8px)', y: 10 }}
              whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{
                duration: 0.6,
                delay: delay + currentCount * 0.1,
                ease: [0.23, 1, 0.32, 1]
              }}
              className={`inline-block will-change-transform ${segment.className || ''}`}
            >
              {word}
            </m.span>
          );
        });
      })}
    </Component>
  );
};

export default AnimatedText;
