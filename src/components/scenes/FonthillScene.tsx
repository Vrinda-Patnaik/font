import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { MapPin, Heart } from 'lucide-react';
import { AnimatedHeadline } from '../AnimatedHeadline';
import heroImg from '../../assets/images/hero_font_coffeebar_1786133845442.jpg';

export const FonthillScene: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Scroll transforms
  const textY = useTransform(scrollYProgress, [0.1, 0.4, 0.9], [60, 0, -20]);
  const textOpacity = useTransform(scrollYProgress, [0.1, 0.35, 0.85, 1.0], [0, 1, 1, 1]);
  
  const imgScale = useTransform(scrollYProgress, [0.2, 0.5, 0.8], [0.85, 1.05, 0.95]);
  const imgRotate = useTransform(scrollYProgress, [0.2, 0.6], [-2, 0]);
  
  const bgInterpolation = useTransform(
    scrollYProgress,
    [0, 0.3, 0.7, 1],
    ['#0d0a09', '#fbf8f3', '#f2e9d8', '#1e3523']
  );

  return (
    <motion.section
      ref={containerRef}
      id="fonthill"
      style={{ backgroundColor: bgInterpolation }}
      className="relative h-[135vh] transition-colors duration-200"
    >
      <div className="sticky top-0 h-screen w-full flex items-center justify-center py-16 px-4 sm:px-8 lg:px-12 overflow-hidden">
        
        {/* Rotated Vertical Section Header Label (Reference layout feature) */}
        <div className="absolute right-4 sm:right-12 top-1/2 -translate-y-1/2 hidden lg:block pointer-events-none z-10">
          <span className="[writing-mode:vertical-rl] select-none text-2xl xl:text-4xl font-serif font-light tracking-[0.2em] text-[#2C1E16]/20 uppercase">
            FONTHILL
          </span>
        </div>

        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
          
          {/* Left Editorial Text Column */}
          <motion.div
            style={{ y: textY, opacity: textOpacity }}
            className="lg:col-span-6 space-y-6 text-[#1A100C]"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E8DFC8] text-[#2C1E16] text-xs uppercase tracking-widest font-semibold border border-[#2C1E16]/10">
              <MapPin className="w-3.5 h-3.5 text-[#C86D51]" />
              <span>02 — Fonthill Roots</span>
            </div>

            <AnimatedHeadline
              as="h2"
              className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#2C1E16] leading-[1.05]"
              segments={[
                { text: 'Rooted in ' },
                { text: 'Fonthill, Ontario.', className: 'italic font-light text-[#C86D51]' },
              ]}
            />

            <p className="text-base sm:text-xl text-[#3E2723]/90 leading-relaxed max-w-xl font-sans font-light">
              Along Highway 20 West, morning light filters through the café windows. Fonthill is more than our location — it is our pulse, our gathering porch, and our home.
            </p>

            <p className="font-cursive text-lg sm:text-xl text-[#51D1C5] drop-shadow-sm pt-1">
              "Where neighbors greet neighbors over the morning steam."
            </p>

            <div className="pt-4 border-t border-[#3E2723]/20 flex items-center gap-6 text-xs text-[#3E2723]/80 font-mono">
              <span>160 Hwy 20 W Unit 3</span>
              <span>•</span>
              <span>Est. Community Haven</span>
            </div>
          </motion.div>

          {/* Right Arch-Vaulted Image Composition (Reference layout style) */}
          <motion.div
            style={{ scale: imgScale, rotate: imgRotate }}
            className="lg:col-span-6 relative flex justify-center"
          >
            <div className="relative z-10 w-full max-w-md h-[250px] sm:h-[420px] rounded-t-[100px] sm:rounded-t-[140px] rounded-b-3xl overflow-hidden shadow-2xl border-4 border-[#E8DFC8] bg-[#2C1E16]">
              <img
              src={heroImg}
                alt="Fonthill morning coffee culture"
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2C1E16]/60 via-transparent to-transparent" />
            </div>

            {/* Accent Badge overlay */}
            <motion.div
              style={{
                y: useTransform(scrollYProgress, [0.3, 0.7], [30, -10]),
              }}
              className="absolute -bottom-6 -left-2 sm:-left-6 z-20 bg-[#2C1E16] text-[#FBF8F3] p-5 rounded-2xl shadow-2xl max-w-xs border border-[#51D1C5]/40 hidden sm:block"
            >
              <div className="flex items-center gap-2 text-[#51D1C5] text-xs font-bold uppercase tracking-wider mb-1">
                <Heart className="w-3.5 h-3.5 fill-current" />
                <span>Local Pride</span>
              </div>
              <p className="text-xs text-[#E8DFC8]/90 font-sans leading-snug">
                Hand-crafted in the heart of Pelham & Fonthill.
              </p>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </motion.section>
  );
};

