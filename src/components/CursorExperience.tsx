import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'motion/react';

export const CursorExperience: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [idleGesture, setIdleGesture] = useState<'normal' | 'roll' | 'bounce' | 'wiggle' | 'blink'>('normal');

  // Smooth springs for cursor position follow
  const springConfig = { damping: 25, stiffness: 220, mass: 0.4 };
  const posX = useSpring(-100, springConfig);
  const posY = useSpring(-100, springConfig);

  useEffect(() => {
    // Check if touch device
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsTouchDevice(true);
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      // Offset position slightly so blob sits nicely near cursor tip
      posX.set(e.clientX + 10);
      posY.set(e.clientY + 12);

      // Check if hovering interactive elements
      const target = e.target as HTMLElement | null;
      if (
        target?.tagName === 'BUTTON' ||
        target?.tagName === 'A' ||
        target?.tagName === 'INPUT' ||
        target?.closest('button') ||
        target?.closest('a') ||
        target?.closest('[role="button"]')
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [posX, posY]);

  // Periodic random tiny idle gestures (bounce, roll, wiggle, blink)
  useEffect(() => {
    if (isTouchDevice) return;

    const gestureInterval = setInterval(() => {
      if (!isHovered) {
        const gestures: Array<'roll' | 'bounce' | 'wiggle' | 'blink'> = ['bounce', 'wiggle', 'blink', 'roll'];
        const randomGesture = gestures[Math.floor(Math.random() * gestures.length)];
        setIdleGesture(randomGesture);

        setTimeout(() => {
          setIdleGesture('normal');
        }, 1200);
      }
    }, 5000);

    return () => clearInterval(gestureInterval);
  }, [isHovered, isTouchDevice]);

  if (isTouchDevice) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-50 flex items-center justify-center select-none"
      style={{
        x: posX,
        y: posY,
      }}
    >
      {/* Tiny Light Brown Blob Companion */}
      <motion.div
        animate={
          isHovered
            ? {
                y: [-2, -18, -4],
                scaleX: [1, 0.85, 1.15, 1],
                scaleY: [1, 1.25, 0.9, 1],
                rotate: [0, -8, 8, 0],
              }
            : idleGesture === 'roll'
            ? { rotate: [0, 360], scale: [1, 1.08, 1] }
            : idleGesture === 'bounce'
            ? { y: [0, -10, 0], scaleY: [1, 1.2, 0.9, 1] }
            : idleGesture === 'wiggle'
            ? { rotate: [0, -12, 12, -8, 8, 0] }
            : { y: 0, scale: 1, rotate: 0 }
        }
        transition={{
          duration: isHovered ? 0.45 : idleGesture === 'roll' ? 0.8 : 0.5,
          ease: 'easeOut',
          repeat: isHovered ? Infinity : 0,
          repeatType: 'reverse',
        }}
        className="relative w-6 h-5 bg-[#D8B48F] border border-[#B38962] rounded-[55%_45%_50%_50%] shadow-[0_4px_10px_rgba(0,0,0,0.35)] flex items-center justify-center"
      >
        {/* Soft highlight reflection on top of blob */}
        <div className="absolute top-0.5 left-1 w-2 h-1 bg-[#F5E6D3]/70 rounded-full blur-[0.5px]" />

        {/* Eyes Container */}
        <div className="flex items-center gap-1.5 z-10 pt-0.5">
          {/* Left Eye */}
          <motion.div
            animate={
              idleGesture === 'blink'
                ? { scaleY: [1, 0.1, 1] }
                : { scaleY: 1 }
            }
            transition={{ duration: 0.2 }}
            className="relative"
          >
            {isHovered ? (
              // Excited Happy Eye (^ shape)
              <svg className="w-2 h-2 text-[#2C1E16]" viewBox="0 0 10 10">
                <path d="M 2,7 Q 5,2 8,7" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
              </svg>
            ) : (
              // Cute Round Eye
              <div className="w-1.5 h-1.5 rounded-full bg-[#2C1E16] relative">
                <div className="absolute top-0 right-0 w-0.5 h-0.5 bg-white rounded-full" />
              </div>
            )}
          </motion.div>

          {/* Right Eye */}
          <motion.div
            animate={
              idleGesture === 'blink'
                ? { scaleY: [1, 0.1, 1] }
                : { scaleY: 1 }
            }
            transition={{ duration: 0.2 }}
            className="relative"
          >
            {isHovered ? (
              // Excited Happy Eye (^ shape)
              <svg className="w-2 h-2 text-[#2C1E16]" viewBox="0 0 10 10">
                <path d="M 2,7 Q 5,2 8,7" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
              </svg>
            ) : (
              // Cute Round Eye
              <div className="w-1.5 h-1.5 rounded-full bg-[#2C1E16] relative">
                <div className="absolute top-0 right-0 w-0.5 h-0.5 bg-white rounded-full" />
              </div>
            )}
          </motion.div>
        </div>

        {/* Excited Tiny Sparkle when hovered */}
        {isHovered && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [0, 1.2, 1], opacity: 1 }}
            className="absolute -top-3 -right-2 text-[#5E9B8B] font-bold text-[10px]"
          >
            ✨
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
};
