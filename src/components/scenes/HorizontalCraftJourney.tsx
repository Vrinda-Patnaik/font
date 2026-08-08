import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Users, Flame, Coffee, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatedHeadline } from '../AnimatedHeadline';
import coffeePlantImg from '../../assets/images/coffee_plant_cherries_1786133870537.jpg';
import roasterImg from '../../assets/images/coffee_roaster_craft_1786133882579.jpg';
import baristaImg from '../../assets/images/barista_espresso_pour_1786133900290.jpg';

export const HorizontalCraftJourney: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);

  const [activePanel, setActivePanel] = useState<number>(0);
  const [hoveredPanel, setHoveredPanel] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Map vertical scroll (0 to 1) to horizontal movement with holds for each panel
  const x = useTransform(
    scrollYProgress,
    [0, 0.05, 0.38, 0.48, 0.82, 0.95, 1.0],
    ['0%', '0%', '-33.33%', '-33.33%', '-66.66%', '-66.66%', '-66.66%']
  );

  // Keep active panel state updated based on scroll progress
  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      if (latest < 0.28) {
        setActivePanel(0);
      } else if (latest < 0.66) {
        setActivePanel(1);
      } else {
        setActivePanel(2);
      }
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  // Helper to scroll smoothly to a specific panel (0, 1, or 2)
  const scrollToPanel = (panelIndex: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const containerTop = rect.top + window.scrollY;
    const containerHeight = containerRef.current.clientHeight;
    const windowHeight = window.innerHeight;
    const scrollableDistance = containerHeight - windowHeight;

    const targets = [0.05, 0.46, 0.86];
    const targetY = containerTop + scrollableDistance * targets[panelIndex];

    window.scrollTo({
      top: targetY,
      behavior: 'smooth',
    });
  };

  // Muted Aquamarine Hex: #5E9B8B

  return (
    <section ref={containerRef} className="relative h-[260vh] bg-[#24160e]">
      <div
        ref={stickyRef}
        className="sticky top-0 h-screen w-full overflow-hidden flex items-center bg-grain select-none"
      >
        
        {/* Horizontal Moving Strip */}
        <motion.div
          style={{ x }}
          className="flex h-full w-[300vw] shrink-0"
        >
          {/* PANEL 1: 05 — FARMERS */}
          <div
            id="farmers"
            className="w-[100vw] h-full flex items-center justify-center px-4 py-8 sm:px-12 lg:px-20 bg-[#24160e] text-[#FBF8F3] relative border-r border-[#3E2723]"
          >
            {/* Rotated Vertical Header (Reference Layout Feature) */}
            <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:block pointer-events-none z-10">
              <span className="[writing-mode:vertical-rl] select-none text-2xl xl:text-4xl font-serif font-light tracking-[0.2em] text-[#C86D51]/20 uppercase">
                FARMERS
              </span>
            </div>

            <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center relative z-10">
              <div className="lg:col-span-6 space-y-4 sm:space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#3E2723] text-[#C86D51] text-xs font-semibold uppercase tracking-widest border border-[#C86D51]/30">
                  <Users className="w-3.5 h-3.5" />
                  <span>05 — Real Farmers</span>
                </div>

                <AnimatedHeadline
                  as="h2"
                  className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#FBF8F3] leading-[1.05]"
                  segments={[
                    { text: 'Sourced from ' },
                    { text: 'Generational Growers.', className: 'italic font-light text-[#C86D51]' },
                  ]}
                />

                <p className="text-sm sm:text-lg text-[#E8DFC8]/90 font-sans font-light leading-relaxed max-w-xl">
                  We build direct relationships with family-owned micro-lots in Colombia, Ethiopia, and Guatemala. Every bean pays honor to the hands that nurtured it.
                </p>

                <p className="font-cursive text-base sm:text-xl text-[#5E9B8B]">
                  "Living wages, equitable trade, and agricultural pride."
                </p>

                <div className="pt-3 border-t border-[#3E2723] flex items-center gap-6 text-xs font-mono text-[#8A9A86]">
                  <span>Direct-Trade Cooperatives</span>
                  <span>•</span>
                  <span>Hand-Sorted Harvests</span>
                </div>
              </div>

              {/* Arch Vaulted Visual Container (Reference layout) */}
              <div className="lg:col-span-6 relative flex justify-center">
                <div className="w-full max-w-md h-[200px] sm:h-[320px] lg:h-[400px] rounded-t-[100px] sm:rounded-t-[140px] rounded-b-3xl overflow-hidden shadow-2xl border border-[#C86D51]/30 bg-[#1A100C]">
                  <img
                    src={coffeePlantImg}
                    alt="Generational coffee farming harvest"
                    className="w-full h-full object-cover object-center"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute top-4 right-4 bg-[#1A100C]/90 backdrop-blur-md px-3 py-1 rounded-xl text-[10px] sm:text-[11px] font-mono text-[#5E9B8B] border border-[#5E9B8B]/30">
                  Swipe ↔ or Scroll ↕
                </div>
              </div>
            </div>
          </div>

          {/* PANEL 2: 06 — ROASTERS */}
          <div
            id="roasters"
            className="w-[100vw] h-full flex items-center justify-center px-4 py-8 sm:px-12 lg:px-20 bg-[#170c07] text-[#FBF8F3] relative border-r border-[#3E2723]"
          >
            {/* Rotated Vertical Header (Reference Layout Feature) */}
            <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:block pointer-events-none z-10">
              <span className="[writing-mode:vertical-rl] select-none text-2xl xl:text-4xl font-serif font-light tracking-[0.2em] text-[#5E9B8B]/20 uppercase">
                ROASTERS
              </span>
            </div>

            <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center relative z-10">
              <div className="lg:col-span-6 space-y-4 sm:space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#3E2723] text-[#5E9B8B] text-xs font-semibold uppercase tracking-widest border border-[#5E9B8B]/30">
                  <Flame className="w-3.5 h-3.5" />
                  <span>06 — Real Roasters</span>
                </div>

                <AnimatedHeadline
                  as="h2"
                  className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#FBF8F3] leading-[1.05]"
                  segments={[
                    { text: 'Artisanal Small-Batch ' },
                    { text: 'Drum Roasting.', className: 'italic font-light text-[#5E9B8B]' },
                  ]}
                />

                <p className="text-sm sm:text-lg text-[#E8DFC8]/90 font-sans font-light leading-relaxed max-w-xl">
                  Roasting is part thermodynamics, part intuition. We roast in micro-batches to unlock deep caramelization, gentle stone-fruit acidity, and smooth chocolate undertones.
                </p>

                <p className="font-cursive text-base sm:text-xl text-[#C86D51]">
                  "Crafted with precise thermal profiles & sensory cues."
                </p>

                <div className="pt-3 border-t border-[#3E2723] flex items-center gap-8 text-xs font-mono text-[#8A9A86]">
                  <div>
                    <span className="text-[#5E9B8B] font-bold block text-sm">205°C Peak</span>
                    <span>Development Curve</span>
                  </div>
                  <div>
                    <span className="text-[#C86D51] font-bold block text-sm">Medium-Light</span>
                    <span>Roast Spectrum</span>
                  </div>
                </div>
              </div>

              {/* Arch Vaulted Visual Container (Reference layout) */}
              <div className="lg:col-span-6 relative flex justify-center">
                <div className="w-full max-w-md h-[200px] sm:h-[320px] lg:h-[400px] rounded-t-[100px] sm:rounded-t-[140px] rounded-b-3xl overflow-hidden shadow-2xl border border-[#5E9B8B]/30 bg-[#0d0a09]">
                  <img
                    src={roasterImg}
                    alt="Precision small-batch coffee roasting craft"
                    className="w-full h-full object-cover object-center"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* PANEL 3: 07 — BARISTAS */}
          <div
            id="baristas"
            className="w-[100vw] h-full flex items-center justify-center px-4 py-8 sm:px-12 lg:px-20 bg-[#281810] text-[#FBF8F3] relative"
          >
            {/* Rotated Vertical Header (Reference Layout Feature) */}
            <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:block pointer-events-none z-10">
              <span className="[writing-mode:vertical-rl] select-none text-2xl xl:text-4xl font-serif font-light tracking-[0.2em] text-[#5E9B8B]/20 uppercase">
                BARISTAS
              </span>
            </div>

            <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center relative z-10">
              <div className="lg:col-span-6 space-y-4 sm:space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#3E2723] text-[#5E9B8B] text-xs font-semibold uppercase tracking-widest border border-[#5E9B8B]/30">
                  <Coffee className="w-3.5 h-3.5" />
                  <span>07 — Real Baristas</span>
                </div>

                <AnimatedHeadline
                  as="h2"
                  className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#FBF8F3] leading-[1.05]"
                  segments={[
                    { text: 'The Art of the ' },
                    { text: 'Perfect Pour.', className: 'italic font-light text-[#5E9B8B]' },
                  ]}
                />

                <p className="text-sm sm:text-lg text-[#E8DFC8]/90 font-sans font-light leading-relaxed max-w-xl">
                  At Font, our baristas calibrate espresso grind sizes every morning based on humidity and temperature. Every shot is weighed to 0.1g for flawless extraction.
                </p>

                <p className="font-cursive text-base sm:text-xl text-[#C86D51]">
                  "Velvety microfoam, golden crema & genuine warmth."
                </p>

                <div className="pt-3 border-t border-[#3E2723] flex flex-wrap items-center gap-4 sm:gap-6 text-xs font-mono text-[#8A9A86]">
                  <span>18g In → 36g Out</span>
                  <span>•</span>
                  <span>9 Bar Pressure</span>
                  <span>•</span>
                  <span>65°C Silky Milk</span>
                </div>
              </div>

              {/* Arch Vaulted Visual Container (Reference layout) */}
              <div className="lg:col-span-6 relative flex justify-center">
                <div className="w-full max-w-md h-[200px] sm:h-[320px] lg:h-[400px] rounded-t-[100px] sm:rounded-t-[140px] rounded-b-3xl overflow-hidden shadow-2xl border border-[#5E9B8B]/40 bg-[#0d0a09]">
                  <img
                    src={baristaImg}
                    alt="Barista crafting golden espresso pour in Fonthill"
                    className="w-full h-full object-cover object-center"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          </div>

        </motion.div>

        {/* Floating Side Arrow Controls for Quick Horizontal Swipe */}
        <div className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-20">
          <button
            onClick={() => scrollToPanel(Math.max(0, activePanel - 1))}
            disabled={activePanel === 0}
            aria-label="Previous Craft Stage"
            className={`w-12 h-12 rounded-full flex items-center justify-center bg-[#0d0a09]/80 border border-[#5E9B8B]/30 text-[#5E9B8B] backdrop-blur-md transition-all cursor-pointer ${
              activePanel === 0 ? 'opacity-30 cursor-not-allowed' : 'hover:scale-110 hover:bg-[#5E9B8B] hover:text-[#0d0a09]'
            }`}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        </div>

        <div className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-20">
          <button
            onClick={() => scrollToPanel(Math.min(2, activePanel + 1))}
            disabled={activePanel === 2}
            aria-label="Next Craft Stage"
            className={`w-12 h-12 rounded-full flex items-center justify-center bg-[#0d0a09]/80 border border-[#5E9B8B]/30 text-[#5E9B8B] backdrop-blur-md transition-all cursor-pointer ${
              activePanel === 2 ? 'opacity-30 cursor-not-allowed' : 'hover:scale-110 hover:bg-[#5E9B8B] hover:text-[#0d0a09]'
            }`}
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Enhanced Interactive Bottom Progress Bar & Stage Indicator (Hidden on Mobile/Tablet screens) */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 hidden lg:flex flex-col items-center">
          
          {/* Tooltip Card on Point Hover */}
          {hoveredPanel !== null && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.95 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className={`mb-3 px-4 py-2 rounded-2xl bg-[#1A100C]/95 backdrop-blur-md shadow-[0_10px_25px_rgba(0,0,0,0.5)] text-center text-xs font-sans text-[#FBF8F3] pointer-events-none transition-colors duration-300 border ${
                hoveredPanel === 0
                  ? 'border-[#C86D51]/70 shadow-[0_0_20px_rgba(200,109,81,0.3)]'
                  : hoveredPanel === 1
                  ? 'border-[#5E9B8B]/70 shadow-[0_0_20px_rgba(94,155,139,0.3)]'
                  : 'border-[#8CD0BC]/70 shadow-[0_0_20px_rgba(140,208,188,0.3)]'
              }`}
            >
              {hoveredPanel === 0 && (
                <div>
                  <span className="font-mono text-[#C86D51] font-bold text-[10px] uppercase tracking-wider block">05 — Local Farmers</span>
                  <span className="text-[#E8DFC8]/90 font-serif italic text-sm">Direct Micro-Lot Cooperatives</span>
                </div>
              )}
              {hoveredPanel === 1 && (
                <div>
                  <span className="font-mono text-[#5E9B8B] font-bold text-[10px] uppercase tracking-wider block">06 — Real Roasters</span>
                  <span className="text-[#E8DFC8]/90 font-serif italic text-sm">Small-Batch Drum Thermal Profiles</span>
                </div>
              )}
              {hoveredPanel === 2 && (
                <div>
                  <span className="font-mono text-[#8CD0BC] font-bold text-[10px] uppercase tracking-wider block">07 — Real Baristas</span>
                  <span className="text-[#E8DFC8]/90 font-serif italic text-sm">Precision 9-Bar Extraction</span>
                </div>
              )}
              <div className={`w-2.5 h-2.5 bg-[#1A100C] border-r border-b rotate-45 mx-auto -mb-3.5 mt-1 transition-colors ${
                hoveredPanel === 0 ? 'border-[#C86D51]/70' : hoveredPanel === 1 ? 'border-[#5E9B8B]/70' : 'border-[#8CD0BC]/70'
              }`} />
            </motion.div>
          )}

          {/* Interactive Progress Track Container */}
          <div
            className={`relative flex items-center gap-2 sm:gap-4 px-5 py-2.5 rounded-full bg-[#0d0a09]/90 text-[11px] font-mono tracking-wider uppercase backdrop-blur-md transition-all duration-300 ${
              hoveredPanel === 0
                ? 'border border-[#C86D51] shadow-[0_0_25px_rgba(200,109,81,0.4)] text-[#C86D51]'
                : hoveredPanel === 1
                ? 'border border-[#5E9B8B] shadow-[0_0_25px_rgba(94,155,139,0.4)] text-[#5E9B8B]'
                : hoveredPanel === 2
                ? 'border border-[#8CD0BC] shadow-[0_0_25px_rgba(140,208,188,0.4)] text-[#8CD0BC]'
                : 'border border-[#5E9B8B]/35 shadow-2xl text-[#5E9B8B]'
            }`}
          >
            <Sparkles className={`w-3.5 h-3.5 shrink-0 hidden sm:block animate-pulse transition-colors duration-300 ${
              hoveredPanel === 0 ? 'text-[#C86D51]' : hoveredPanel === 1 ? 'text-[#5E9B8B]' : hoveredPanel === 2 ? 'text-[#8CD0BC]' : 'text-[#5E9B8B]'
            }`} />

            {/* Continuous Progress Line Background */}
            <div className="absolute top-1/2 left-10 right-10 h-[2px] bg-[#3E2723] -translate-y-1/2 -z-10 hidden sm:block" />
            <div
              className="absolute top-1/2 left-10 h-[2px] bg-gradient-to-r from-[#C86D51] via-[#5E9B8B] to-[#8CD0BC] -translate-y-1/2 -z-10 transition-all duration-300 hidden sm:block"
              style={{
                width: (hoveredPanel !== null ? hoveredPanel : activePanel) === 0 ? '0%' : (hoveredPanel !== null ? hoveredPanel : activePanel) === 1 ? '50%' : 'calc(100% - 80px)',
              }}
            />

            {/* STAGE POINT 1: 05 Farmers */}
            <button
              onClick={() => scrollToPanel(0)}
              onMouseEnter={() => setHoveredPanel(0)}
              onMouseLeave={() => setHoveredPanel(null)}
              className={`group relative flex items-center gap-2 px-3 py-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                hoveredPanel === 0 ? 'bg-[#C86D51]/20 border border-[#C86D51]/50' : 'bg-transparent border border-transparent hover:bg-[#C86D51]/10'
              }`}
            >
              <span
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  activePanel === 0 || hoveredPanel === 0
                    ? 'bg-[#C86D51] ring-4 ring-[#C86D51]/40 scale-125 shadow-[0_0_14px_#C86D51]'
                    : 'bg-[#3E2723] group-hover:bg-[#C86D51]/70'
                }`}
              />
              <span
                className={`transition-all duration-200 ${
                  hoveredPanel === 0
                    ? 'text-[#C86D51] font-bold tracking-widest scale-105'
                    : activePanel === 0
                    ? 'text-[#FBF8F3] font-bold tracking-widest'
                    : 'text-[#E8DFC8]/70 group-hover:text-[#FBF8F3]'
                }`}
              >
                05 Farmers
              </span>
            </button>

            <span className="text-[#3E2723] select-none">|</span>

            {/* STAGE POINT 2: 06 Roasters */}
            <button
              onClick={() => scrollToPanel(1)}
              onMouseEnter={() => setHoveredPanel(1)}
              onMouseLeave={() => setHoveredPanel(null)}
              className={`group relative flex items-center gap-2 px-3 py-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                hoveredPanel === 1 ? 'bg-[#5E9B8B]/20 border border-[#5E9B8B]/50' : 'bg-transparent border border-transparent hover:bg-[#5E9B8B]/10'
              }`}
            >
              <span
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  activePanel === 1 || hoveredPanel === 1
                    ? 'bg-[#5E9B8B] ring-4 ring-[#5E9B8B]/40 scale-125 shadow-[0_0_14px_#5E9B8B]'
                    : 'bg-[#3E2723] group-hover:bg-[#5E9B8B]/70'
                }`}
              />
              <span
                className={`transition-all duration-200 ${
                  hoveredPanel === 1
                    ? 'text-[#5E9B8B] font-bold tracking-widest scale-105'
                    : activePanel === 1
                    ? 'text-[#FBF8F3] font-bold tracking-widest'
                    : 'text-[#E8DFC8]/70 group-hover:text-[#FBF8F3]'
                }`}
              >
                06 Roasters
              </span>
            </button>

            <span className="text-[#3E2723] select-none">|</span>

            {/* STAGE POINT 3: 07 Baristas */}
            <button
              onClick={() => scrollToPanel(2)}
              onMouseEnter={() => setHoveredPanel(2)}
              onMouseLeave={() => setHoveredPanel(null)}
              className={`group relative flex items-center gap-2 px-3 py-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                hoveredPanel === 2 ? 'bg-[#8CD0BC]/20 border border-[#8CD0BC]/50' : 'bg-transparent border border-transparent hover:bg-[#8CD0BC]/10'
              }`}
            >
              <span
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  activePanel === 2 || hoveredPanel === 2
                    ? 'bg-[#8CD0BC] ring-4 ring-[#8CD0BC]/40 scale-125 shadow-[0_0_14px_#8CD0BC]'
                    : 'bg-[#3E2723] group-hover:bg-[#8CD0BC]/70'
                }`}
              />
              <span
                className={`transition-all duration-200 ${
                  hoveredPanel === 2
                    ? 'text-[#8CD0BC] font-bold tracking-widest scale-105'
                    : activePanel === 2
                    ? 'text-[#FBF8F3] font-bold tracking-widest'
                    : 'text-[#E8DFC8]/70 group-hover:text-[#FBF8F3]'
                }`}
              >
                07 Baristas
              </span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

