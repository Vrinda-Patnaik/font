import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import coffeeExtractionVideo from '../assets/videos/coffee-extraction.mp4';
import { Sparkles, Coffee } from 'lucide-react';

interface CinematicIntroProps {
  onDockingStart: () => void;
  onComplete: () => void;
  isDocked: boolean;
}

interface FontStyleStage {
  fontClass: string;
  tracking: string;
  color: string;
  label: string;
}

const FONT_MORPH_STAGES: FontStyleStage[] = [
  {
    fontClass: 'font-handwriting font-bold',
    tracking: 'tracking-[0.2em]',
    color: '#E8DFC8',
    label: 'Handwriting',
  },
  {
    fontClass: 'font-pixelated font-bold',
    tracking: 'tracking-[0.1em]',
    color: '#5E9B8B',
    label: 'Pixelated',
  },
  {
    fontClass: 'font-cartoonish font-extrabold',
    tracking: 'tracking-[0.25em]',
    color: '#D4A373',
    label: 'Cartoonish',
  },
  {
    fontClass: 'font-brand-actual font-bold',
    tracking: 'tracking-wider',
    color: '#FBF8F3',
    label: 'FONT Coffee Bar',
  },
];

export const CinematicIntro: React.FC<CinematicIntroProps> = ({
  onDockingStart,
  onComplete,
  isDocked,
}) => {
  const [currentStageIndex, setCurrentStageIndex] = useState(0);
  const [isTravelling, setIsTravelling] = useState(false);
  const [hasSettled, setHasSettled] = useState(false);

  // Check reduced motion preference
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (prefersReducedMotion) {
      setCurrentStageIndex(FONT_MORPH_STAGES.length - 1);
      setHasSettled(true);
      const timer = setTimeout(() => {
        onDockingStart();
        setIsTravelling(true);
        setTimeout(onComplete, 600);
      }, 1000);
      return () => clearTimeout(timer);
    }

    // Stage morphing timeline: handwriting -> pixelated -> cartoonish -> actual font
    const stageInterval = setInterval(() => {
      setCurrentStageIndex((prev) => {
        if (prev < FONT_MORPH_STAGES.length - 1) {
          return prev + 1;
        } else {
          clearInterval(stageInterval);
          return prev;
        }
      });
    }, 1100);

    // After settling on actual brand identity at ~3.3s
    const settleTimer = setTimeout(() => {
      setHasSettled(true);
    }, 3300);

    // Travel to navbar at ~4.2s
    const travelTimer = setTimeout(() => {
      onDockingStart();
      setIsTravelling(true);
    }, 4200);

    // Complete intro at ~5.1s
    const completeTimer = setTimeout(() => {
      onComplete();
    }, 5100);

    return () => {
      clearInterval(stageInterval);
      clearTimeout(settleTimer);
      clearTimeout(travelTimer);
      clearTimeout(completeTimer);
    };
  }, [prefersReducedMotion]);

  const handleSkip = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDockingStart();
    setIsTravelling(true);
    setTimeout(onComplete, 400);
  };

  const currentStage = FONT_MORPH_STAGES[currentStageIndex];

  return (
    <AnimatePresence>
      {!isDocked && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: isTravelling ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 overflow-hidden bg-[#0d0a09] select-none pointer-events-auto"
        >
          {/* 01. FULL-SCREEN BACKGROUND COFFEE EXTRACTION VIDEO (MUTED) */}
          <div className="absolute inset-0 z-0 overflow-hidden">
            <video
              autoPlay
              muted
              loop
              playsInline
              src={coffeeExtractionVideo}
              className="w-full h-full object-cover object-center scale-105 filter brightness-95 contrast-105"
            />

            {/* 02. ATMOSPHERE OVERLAYS */}
            {/* Soft Warm Dark Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#0d0a09]/50 via-[#1A100C]/35 to-[#0d0a09]/70" />

            {/* Cream & Warm Espresso Vignette */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(13,10,9,0.75)_100%)]" />

            {/* Subtle Film Grain Texture */}
            <div className="absolute inset-0 bg-grain opacity-30 pointer-events-none" />
          </div>

          {/* 03. CENTERED FONT TYPOGRAPHY MORPHING */}
          <div className="relative z-10 w-full h-full flex flex-col items-center justify-center px-4">
            {/* Morphing Brand Display */}
            <div className="relative flex flex-col items-center">

              {/* The SHARED FONT LOGO ELEMENT that travels to navbar */}
              <motion.div
                layoutId="font-brand-logo"
                transition={{
                  type: 'spring',
                  stiffness: 120,
                  damping: 18,
                  mass: 0.9,
                }}
                className="relative flex items-center gap-3 sm:gap-4 group cursor-default"
              >
                {/* Coffee Bean Icon */}
                <motion.div
                  className={`w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-[#1A100C]/80 border backdrop-blur-md flex items-center justify-center transition-all duration-500 ${
                    hasSettled
                      ? 'border-[#5E9B8B] text-[#5E9B8B] shadow-[0_0_30px_rgba(94,155,139,0.5)]'
                      : 'border-[#5E9B8B]/40 text-[#5E9B8B]/80'
                  }`}
                >
                  <Coffee className="w-6 h-6 sm:w-8 sm:h-8" />
                </motion.div>

                <div>
                  {/* F O N T Morphing Letters */}
                  <motion.div
                    key={`font-morph-${currentStageIndex}`}
                    initial={{ opacity: 0.4, scale: 0.96, filter: 'blur(3px)' }}
                    animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                    className={`text-5xl sm:text-7xl md:text-8xl leading-none block transition-colors duration-500 ${currentStage.fontClass} ${currentStage.tracking}`}
                    style={{
                      color: hasSettled ? '#FBF8F3' : currentStage.color,
                      textShadow: hasSettled
                        ? '0 0 30px rgba(94,155,139,0.4)'
                        : '0 2px 10px rgba(0,0,0,0.6)',
                    }}
                  >
                    FONT
                  </motion.div>

                  {/* Subtitle tag */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hasSettled ? 0.9 : 0.7 }}
                    className={`text-xs sm:text-sm uppercase tracking-[0.35em] block mt-1 font-medium text-center sm:text-left ${
                      hasSettled ? 'text-[#8A9A86]' : 'text-[#E8DFC8]/80'
                    }`}
                  >
                    Coffee Bar • Fonthill
                  </motion.div>
                </div>

                {/* Celadon Bloom Highlight when settled */}
                {hasSettled && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: [0, 0.8, 0.3], scale: [0.8, 1.2, 1] }}
                    transition={{ duration: 1.2, ease: 'easeOut' }}
                    className="absolute inset-0 bg-[#5E9B8B]/20 blur-3xl -z-10 rounded-full"
                  />
                )}
              </motion.div>

              {/* Status Message */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: hasSettled ? 1 : 0.6 }}
                className="mt-8 flex items-center gap-2 text-xs font-serif italic text-[#E8DFC8]/90"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#5E9B8B] animate-spin" style={{ animationDuration: '6s' }} />
                <span>
                  {hasSettled ? 'Entering FONT Coffee Bar...' : 'Extracting origin flavors...'}
                </span>
              </motion.div>
            </div>
          </div>

          {/* SKIP INTRO BUTTON */}
          <div className="absolute bottom-6 right-6 z-20 flex items-center justify-end pointer-events-auto">
            <button
              onClick={handleSkip}
              className="px-4 py-2 rounded-full bg-[#1A100C]/80 border border-[#3E2723] text-[11px] font-mono uppercase tracking-widest text-[#8A9A86] hover:text-[#FBF8F3] hover:border-[#5E9B8B] transition-all backdrop-blur-md shadow-lg"
            >
              Skip Intro →
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
