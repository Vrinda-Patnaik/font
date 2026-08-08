import React from 'react';
import { motion } from 'motion/react';

export interface TextSegment {
  text: string;
  className?: string;
}

interface AnimatedHeadlineProps {
  /** Text string (can include newlines or HTML spaces) */
  text?: string;
  /** Optional array of styled segments */
  segments?: TextSegment[];
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div';
  delay?: number;
}

const letterVariants = {
  hidden: {
    opacity: 0,
    y: 18,
    filter: 'blur(4px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.45,
      ease: [0.2, 0.65, 0.3, 0.9],
    },
  },
};

export const AnimatedHeadline: React.FC<AnimatedHeadlineProps> = ({
  text,
  segments,
  className = '',
  as = 'h2',
  delay = 0,
}) => {
  const Component = motion[as] as React.ElementType;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.02,
        delayChildren: delay,
      },
    },
  };

  const renderSegmentLetters = (segmentText: string, segmentClass: string = '') => {
    // Split by words first to preserve word boundaries and avoid mid-word line breaking on mobile
    const words = segmentText.split(' ');

    return (
      <span className={segmentClass}>
        {words.map((word, wordIdx) => {
          return (
            <span key={wordIdx} className="inline-block whitespace-nowrap">
              {word.split('').map((char, charIdx) => (
                <motion.span
                  key={charIdx}
                  variants={letterVariants}
                  className="inline-block"
                >
                  {char}
                </motion.span>
              ))}
              {wordIdx < words.length - 1 && (
                <motion.span variants={letterVariants} className="inline-block">
                  {'\u00A0'}
                </motion.span>
              )}
            </span>
          );
        })}
      </span>
    );
  };

  return (
    <Component
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.2 }}
      variants={containerVariants}
      className={`break-words ${className}`}
    >
      {segments ? (
        segments.map((seg, idx) => (
          <React.Fragment key={idx}>
            {renderSegmentLetters(seg.text, seg.className || '')}
          </React.Fragment>
        ))
      ) : text ? (
        renderSegmentLetters(text)
      ) : null}
    </Component>
  );
};
