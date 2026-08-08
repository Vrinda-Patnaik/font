import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, ShoppingBag, Sparkles, Compass } from 'lucide-react';
import { AnimatedHeadline } from './AnimatedHeadline';
import heroImg from '../assets/images/hero_font_coffeebar_1786133845442.jpg';
import baristaImg from '../assets/images/barista_espresso_pour_1786133900290.jpg';
import roasterImg from '../assets/images/coffee_roaster_craft_1786133882579.jpg';

interface HeroSceneProps {
  onExplore: () => void;
  onViewMenu: () => void;
  onOrder: () => void;
  onVisit: () => void;
}

export const HeroScene: React.FC<HeroSceneProps> = ({
  onExplore,
  onViewMenu,
  onOrder,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Scroll-linked continuous transformations
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.35]);
  const bgColor = useTransform(scrollYProgress, [0, 0.5, 1], ['rgb(13, 10, 9)', 'rgb(30, 18, 12)', 'rgb(44, 26, 18)']);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.8, 1], [0.45, 0.25, 0.1]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const accentTranslateX = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85, 1], [1, 0.7, 0]);
  const titleScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);

  return (
    <motion.section ref={containerRef} id="hero" style={{ backgroundColor: bgColor }} className="relative h-[160vh]">
      <div className="sticky top-0 h-screen w-full flex flex-col justify-between pt-20 pb-8 px-6 sm:px-10 lg:px-12 overflow-hidden bg-grain">
        {/* Background Image with Dark Vignette */}
        <motion.div
          style={{ scale: bgScale, opacity: bgOpacity }}
          className="absolute inset-0 z-0 mix-blend-luminosity pointer-events-none"
        >
          <img
            src={heroImg}
            alt="Font Coffee Bar interior in Fonthill"
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0a09] via-[#0d0a09]/85 to-[#1a0f0a]/90" />
        </motion.div>

        {/* Ambient Radial Glowing Orbs */}
        <div className="absolute top-1/3 right-10 w-[500px] h-[500px] rounded-full bg-radial-gradient from-[#1b2a26] via-[#2a1b15]/40 to-transparent blur-[140px] pointer-events-none" />

        {/* Top Banner / Time Info */}
        <div className="relative z-10 max-w-7xl mx-auto w-full flex items-center justify-end gap-4 border-b border-[#f5f2ed]/10 pb-4">
          <div className="text-[11px] text-[#f5f2ed]/60 flex items-center gap-4 font-sans tracking-widest uppercase">
            <span>Open Daily 8 AM – 4 PM</span>
            <span className="text-[#f5f2ed]/20 hidden sm:inline">•</span>
            <span className="hidden sm:inline text-[#5E9B8B]/80">+1 289-897-9088</span>
          </div>
        </div>

        {/* Main Layout Container Inspired by Reference Image */}
        <motion.div
          style={{ y: contentY, opacity: contentOpacity, scale: titleScale }}
          className="relative z-10 max-w-6xl mx-auto w-full my-auto py-4 flex flex-col items-center"
        >
          {/* Top 3 Arch-Vaulted Visual Windows (Reference layout feature) */}
          <div className="grid grid-cols-3 gap-3 sm:gap-6 max-w-2xl w-full mb-6">
            <div className="h-28 sm:h-40 rounded-t-full rounded-b-2xl overflow-hidden border border-[#5E9B8B]/30 shadow-2xl relative bg-[#1a0f0a] group">
              <img
                src={heroImg}
                alt="Font Coffee Bar interior"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d0a09]/60 to-transparent" />
            </div>

            <div className="h-32 sm:h-48 rounded-t-full rounded-b-2xl overflow-hidden border border-[#5E9B8B]/50 shadow-2xl relative bg-[#1a0f0a] -mt-2 group">
              <img
                src={baristaImg}
                alt="Golden espresso pour"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d0a09]/60 to-transparent" />
            </div>

            <div className="h-28 sm:h-40 rounded-t-full rounded-b-2xl overflow-hidden border border-[#5E9B8B]/30 shadow-2xl relative bg-[#1a0f0a] group">
              <img
                src={roasterImg}
                alt="Fresh coffee roast"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d0a09]/60 to-transparent" />
            </div>
          </div>

          {/* Centered Title & Description */}
          <div className="text-center max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#5E9B8B]/10 border border-[#5E9B8B]/30 text-[#5E9B8B] text-[10px] font-sans font-medium uppercase tracking-[0.3em] mb-3">
              <Sparkles className="w-3 h-3" />
              <span>Fonthill's Independent Coffee Sanctuary</span>
            </div>

            <AnimatedHeadline
              as="h1"
              className="font-serif text-2xl sm:text-4xl lg:text-6xl font-light tracking-tight text-[#f5f2ed] leading-[0.98] mb-4"
              segments={[
                { text: 'FONT COFFEE ' },
                { text: 'BAR', className: 'italic font-normal text-[#5E9B8B]' },
              ]}
            />

            {/* Layout Grid with Side Line Art Illustration (Ref layout) */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center mb-6">
              <div className="sm:col-span-9 text-center sm:text-left space-y-2 text-[#f5f2ed]/80 font-light">
                <p className="font-serif italic text-[#5E9B8B] text-lg sm:text-xl">
                  Built on community & caffeine.
                </p>
                <p className="text-xs sm:text-base text-[#f5f2ed]/90 font-sans tracking-wide">
                  Fresh brews, sacchiatta sandwiches & cozy Fonthill vibes.
                </p>
                <p className="font-cursive text-xl sm:text-2xl text-[#f5f2ed]/60">
                  Stop by & sip with us.
                </p>
              </div>

              {/* Line Art Illustration Accent (Reference layout element) */}
              <div className="hidden sm:flex sm:col-span-3 justify-center text-[#5E9B8B]/40 opacity-70">
                <svg className="w-16 h-16 stroke-current fill-none stroke-[1.2]" viewBox="0 0 64 64">
                  <path d="M12 24 C12 40, 20 48, 32 48 C44 48, 52 40, 52 24 L12 24 Z" />
                  <path d="M52 28 C58 28, 60 34, 52 38" />
                  <path d="M22 16 Q24 8 20 4" />
                  <path d="M32 16 Q34 8 30 4" />
                  <path d="M42 16 Q44 8 40 4" />
                  <path d="M8 52 L56 52" />
                </svg>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={onExplore}
                className="group relative inline-flex items-center gap-2.5 px-6 h-12 rounded-full bg-transparent border border-[#5E9B8B]/40 text-[#f5f2ed] hover:text-[#0d0a09] hover:bg-[#5E9B8B] transition-all duration-300 shadow-[0_0_20px_rgba(94,155,139,0.15)] text-[10px] uppercase tracking-[0.2em] font-sans cursor-pointer"
              >
                <Compass className="w-3.5 h-3.5 text-[#5E9B8B] group-hover:text-[#0d0a09] transition-colors" />
                <span>EXPLORE FONT</span>
                <ArrowDown className="w-3.5 h-3.5 transition-transform group-hover:translate-y-0.5" />
              </button>

              <button
                onClick={onViewMenu}
                className="inline-flex items-center gap-2 px-6 h-12 rounded-full bg-[#1a0f0a]/80 text-[#f5f2ed] text-[10px] font-sans uppercase tracking-[0.2em] hover:bg-[#f5f2ed] hover:text-[#0d0a09] transition-all duration-300 border border-[#f5f2ed]/20 cursor-pointer"
              >
                <span>VIEW MENU</span>
              </button>

              <button
                onClick={onOrder}
                className="inline-flex items-center gap-2 px-6 h-12 rounded-full bg-[#5E9B8B] text-[#0d0a09] text-[10px] font-sans font-bold uppercase tracking-[0.2em] hover:bg-[#72B0A0] transition-all duration-300 shadow-[0_0_25px_rgba(94,155,139,0.3)] active:scale-95 cursor-pointer"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>ORDER ONLINE</span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Bottom Scroll Cue */}
        <div className="relative z-10 max-w-7xl mx-auto w-full flex items-center justify-between text-[10px] text-[#f5f2ed]/50 font-sans tracking-widest pt-4 border-t border-[#f5f2ed]/10">
          <button
            onClick={onExplore}
            className="flex items-center gap-2 hover:text-[#5E9B8B] transition-colors group cursor-pointer"
          >
            <span className="uppercase tracking-[0.3em] text-[10px]">Scroll down to enter journey</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce text-[#5E9B8B]" />
          </button>

          <div className="hidden sm:flex items-center gap-3 font-sans text-[10px] uppercase tracking-[0.3em] text-[#f5f2ed]/40">
            <span>01 — ARRIVAL</span>
            <span>•</span>
            <span>FONTHILL → YOUR CUP</span>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

