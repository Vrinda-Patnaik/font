import React from 'react';
import { motion } from 'motion/react';

interface PageVineDividerProps {
  direction?: 'left-to-right' | 'right-to-left';
  className?: string;
}

export const PageVineDivider: React.FC<PageVineDividerProps> = ({
  direction = 'left-to-right',
  className = '',
}) => {
  const isLeft = direction === 'left-to-right';

  // SVG Path for an organic, gently waving vine stem running diagonally across the page gap
  const vineStemPath = isLeft
    ? 'M 30,15 C 180,35 320,70 500,40 C 680,10 820,65 1000,45 C 1140,28 1260,55 1330,35'
    : 'M 1330,15 C 1180,35 1040,70 860,40 C 680,10 540,65 360,45 C 220,28 100,55 30,35';

  // Leaves positioned alternately along the vine path, inspired by the reference line-art sketch
  const leaves = isLeft
    ? [
        { cx: 100, cy: 23, rotate: -35, scale: 0.9 },
        { cx: 230, cy: 52, rotate: 25, scale: 1.1 },
        { cx: 380, cy: 62, rotate: -40, scale: 1.0 },
        { cx: 520, cy: 35, rotate: 30, scale: 0.85 },
        { cx: 670, cy: 15, rotate: -30, scale: 1.05 },
        { cx: 810, cy: 60, rotate: 35, scale: 0.95 },
        { cx: 950, cy: 48, rotate: -25, scale: 1.0 },
        { cx: 1100, cy: 38, rotate: 30, scale: 0.9 },
        { cx: 1240, cy: 48, rotate: -35, scale: 1.05 },
      ]
    : [
        { cx: 1260, cy: 23, rotate: 35, scale: 0.9 },
        { cx: 1130, cy: 52, rotate: -25, scale: 1.1 },
        { cx: 980, cy: 62, rotate: 40, scale: 1.0 },
        { cx: 840, cy: 35, rotate: -30, scale: 0.85 },
        { cx: 690, cy: 15, rotate: 30, scale: 1.05 },
        { cx: 550, cy: 60, rotate: -35, scale: 0.95 },
        { cx: 410, cy: 48, rotate: 25, scale: 1.0 },
        { cx: 260, cy: 38, rotate: -30, scale: 0.9 },
        { cx: 120, cy: 48, rotate: 35, scale: 1.05 },
      ];

  return (
    <div className={`w-full h-16 sm:h-24 my-1 overflow-hidden relative flex items-center justify-center pointer-events-none select-none z-10 ${className}`}>
      <svg
        viewBox="0 0 1360 85"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full max-w-7xl h-full opacity-65 px-4"
        preserveAspectRatio="none"
      >
        {/* Soft subtle glow behind vine stem */}
        <motion.path
          d={vineStemPath}
          stroke="#4A2E1B"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.15"
          filter="blur(1.5px)"
        />

        {/* Main Organic Vine Stem Line Art */}
        <motion.path
          d={vineStemPath}
          stroke="#5C3D26"
          strokeWidth="1.6"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.8 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* Hand-Drawn Sketch Style Leaves (Matching Reference Line-Art Image) */}
        {leaves.map((leaf, index) => (
          <motion.g
            key={index}
            transform={`translate(${leaf.cx}, ${leaf.cy}) rotate(${leaf.rotate}) scale(${leaf.scale})`}
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: leaf.scale, opacity: 0.8 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{
              duration: 0.45,
              delay: 0.15 + index * 0.08,
              type: 'spring',
              stiffness: 110,
            }}
          >
            {/* Outer Leaf Contour (Fine pencil/ink line) */}
            <path
              d="M 0,0 C 5,-10 16,-16 32,-22 C 24,-7 12,-1 0,0 Z"
              fill="#5C3D26"
              fillOpacity="0.05"
              stroke="#4A2E1B"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Central Leaf Vein (Midrib line going through leaf) */}
            <path
              d="M 0,0 C 9,-7 20,-14 32,-22"
              stroke="#4A2E1B"
              strokeWidth="1.0"
              strokeLinecap="round"
              opacity="0.85"
            />
          </motion.g>
        ))}
      </svg>
    </div>
  );
};
