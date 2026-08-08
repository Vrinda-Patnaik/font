import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Coffee, ArrowDown, ShoppingBag } from 'lucide-react';
import { AnimatedHeadline } from '../AnimatedHeadline';

interface CupSceneProps {
  onExploreMenu: () => void;
  onOrderNow: () => void;
}

export const CupScene: React.FC<CupSceneProps> = ({
  onExploreMenu,
  onOrderNow,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Motion transforms
  const liquidY = useTransform(scrollYProgress, [0, 0.5], [100, 0]);
  const textScale = useTransform(scrollYProgress, [0.2, 0.6], [0.92, 1]);
  const textOpacity = useTransform(scrollYProgress, [0.1, 0.35, 0.85, 1.0], [0, 1, 1, 1]);

  const bgInterpolation = useTransform(
    scrollYProgress,
    [0, 0.4, 0.8, 1],
    ['#2C1E16', '#24160E', '#1A100C', '#2C1E16']
  );

  return (
    <motion.section
      ref={containerRef}
      id="your-cup"
      style={{ backgroundColor: bgInterpolation }}
      className="relative h-[125vh] text-[#FBF8F3] overflow-hidden"
    >
      {/* Liquid Coffee Organic SVG Transition */}
      <motion.div
        style={{ y: liquidY }}
        className="absolute top-0 left-0 w-full pointer-events-none text-[#1a0d08] z-0 overflow-hidden"
      >
        <svg
          viewBox="0 0 1440 320"
          className="w-full h-auto fill-current"
          preserveAspectRatio="none"
        >
          <path d="M0,160C288,220,576,100,864,180C1152,260,1296,120,1440,160L1440,0L0,0Z" />
        </svg>
      </motion.div>

      <div className="sticky top-0 h-screen w-full flex items-center justify-center py-16 px-4 sm:px-8 lg:px-12 bg-grain relative z-10">
        
        {/* Rotated Vertical Header (Reference Layout Feature) */}
        <div className="absolute right-4 sm:right-12 top-1/2 -translate-y-1/2 hidden lg:block pointer-events-none z-10">
          <span className="[writing-mode:vertical-rl] select-none text-4xl xl:text-6xl font-serif font-light tracking-[0.2em] text-[#51D1C5]/20 uppercase">
            YOUR CUP
          </span>
        </div>

        {/* Glow orb background */}
        <div className="absolute w-[600px] h-[600px] rounded-full bg-radial-gradient from-[#51D1C5]/10 via-[#2C1E16]/40 to-transparent blur-[160px] pointer-events-none" />

        <motion.div
          style={{ scale: textScale, opacity: textOpacity }}
          className="max-w-4xl mx-auto text-center space-y-8 relative z-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#3E2723] text-[#51D1C5] text-xs uppercase tracking-widest font-semibold border border-[#51D1C5]/30 shadow-[0_0_15px_rgba(81,209,197,0.2)]">
            <Coffee className="w-3.5 h-3.5" />
            <span>08 — Your Cup</span>
          </div>

          <AnimatedHeadline
            as="h2"
            className="font-serif text-2xl sm:text-4xl lg:text-6xl font-bold tracking-tight text-[#FBF8F3] leading-[0.98]"
            segments={[
              { text: 'Crafted with Intention. ' },
              { text: 'Poured for You.', className: 'italic font-light text-[#51D1C5]' },
            ]}
          />

          <p className="text-base sm:text-xl text-[#E8DFC8]/90 font-light max-w-2xl mx-auto leading-relaxed font-sans">
            From misty high-altitude slopes to our warm bar on Highway 20 West — every step comes together in this single, perfect moment.
          </p>

          <p className="font-cursive text-xl sm:text-2xl text-[#C86D51]">
            "Take a seat, hold the warm ceramic, and enjoy."
          </p>

          {/* CTAs */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={onExploreMenu}
              className="px-8 h-14 rounded-full bg-[#51D1C5] text-[#1A100C] text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#41c2b6] transition-all shadow-[0_0_25px_rgba(81,209,197,0.3)] flex items-center gap-2 cursor-pointer"
            >
              <span>EXPLORE CURRENT MENU</span>
              <ArrowDown className="w-4 h-4" />
            </button>

            <button
              onClick={onOrderNow}
              className="px-8 h-14 rounded-full bg-[#3E2723] text-[#FBF8F3] text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#51D1C5] hover:text-[#1A100C] border border-[#51D1C5]/30 transition-all flex items-center gap-2 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>ORDER ONLINE FOR PICKUP</span>
            </button>
          </div>
        </motion.div>

      </div>
    </motion.section>
  );
};

