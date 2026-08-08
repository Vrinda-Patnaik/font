import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Mountain, TreeDeciduous } from 'lucide-react';
import { AnimatedHeadline } from '../AnimatedHeadline';
import coffeePlantImg from '../../assets/images/coffee_plant_cherries_1786133870537.jpg';

export const CoffeePlantScene: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Scroll transforms
  const textY = useTransform(scrollYProgress, [0.1, 0.4, 0.8], [50, 0, -20]);
  const textOpacity = useTransform(scrollYProgress, [0.1, 0.35, 0.85, 1.0], [0, 1, 1, 1]);

  const imgScale = useTransform(scrollYProgress, [0.2, 0.5, 0.8], [0.88, 1.06, 0.96]);
  const imgY = useTransform(scrollYProgress, [0.2, 0.6], [40, 0]);

  const badgeScale = useTransform(scrollYProgress, [0.3, 0.6], [0.8, 1]);

  const bgInterpolation = useTransform(
    scrollYProgress,
    [0, 0.3, 0.7, 1],
    ['#0f2416', '#132117', '#1a100c', '#24160e']
  );

  return (
    <motion.section
      ref={containerRef}
      id="coffee-plant"
      style={{ backgroundColor: bgInterpolation }}
      className="relative h-[135vh] transition-colors duration-200 text-[#FBF8F3] overflow-hidden"
    >
      <div className="sticky top-0 h-screen w-full flex items-center justify-center py-16 px-4 sm:px-8 lg:px-12 bg-grain">
        
        {/* Rotated Vertical Section Header Label (Reference layout feature) */}
        <div className="absolute right-4 sm:right-12 top-1/2 -translate-y-1/2 hidden lg:block pointer-events-none z-10">
          <span className="[writing-mode:vertical-rl] select-none text-2xl xl:text-4xl font-serif font-light tracking-[0.2em] text-[#C86D51]/20 uppercase">
            ORIGINS
          </span>
        </div>

        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
          
          {/* Editorial Text Column */}
          <motion.div
            style={{ y: textY, opacity: textOpacity }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1E3523] border border-[#51D1C5]/30 text-[#51D1C5] text-xs uppercase tracking-widest font-semibold backdrop-blur-sm">
              <TreeDeciduous className="w-3.5 h-3.5" />
              <span>04 — Coffee Plant</span>
            </div>

            <AnimatedHeadline
              as="h2"
              className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#FBF8F3] leading-[1.05]"
              segments={[
                { text: 'High Altitude ' },
                { text: 'Shade-Grown Cherries.', className: 'italic font-light text-[#C86D51]' },
              ]}
            />

            <p className="text-base sm:text-xl text-[#E8DFC8]/90 leading-relaxed max-w-xl font-sans font-light">
              It starts on misty mountain slopes. Bright crimson coffee cherries mature slowly under dense tropical foliage, concentrating natural sugars and complex floral brightness.
            </p>

            <p className="font-cursive text-lg sm:text-xl text-[#8A9A86]">
              "Selective hand-picking at peak ripeness."
            </p>

            <div className="pt-4 border-t border-[#1E3523] flex items-center gap-8 text-xs font-mono text-[#8A9A86]">
              <div>
                <span className="text-[#51D1C5] font-bold block text-base">1,600m+</span>
                <span>Elevation</span>
              </div>
              <div>
                <span className="text-[#C86D51] font-bold block text-base">100% Arabica</span>
                <span>Single Origin Varieties</span>
              </div>
            </div>
          </motion.div>

          {/* Visual Asset Column with Arch Vaulted Frame (Reference layout feature) */}
          <motion.div
            style={{ scale: imgScale, y: imgY }}
            className="lg:col-span-6 relative flex justify-center"
          >
            <div className="relative z-10 w-full max-w-md h-[250px] sm:h-[420px] rounded-t-[100px] sm:rounded-t-[140px] rounded-b-3xl overflow-hidden shadow-2xl border border-[#51D1C5]/30 bg-[#0d0a09]">
              <img
                src={coffeePlantImg}
                alt="Ripe coffee cherries on tropical shade-grown plant"
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a140d]/70 via-transparent to-transparent" />
            </div>

            <motion.div
              style={{ scale: badgeScale }}
              className="absolute -bottom-6 -right-2 sm:-right-6 z-20 bg-[#1A100C]/90 backdrop-blur-md p-5 rounded-2xl border border-[#C86D51]/40 text-xs text-[#E8DFC8] hidden sm:flex items-center gap-3 shadow-2xl"
            >
              <div className="w-10 h-10 rounded-xl bg-[#C86D51]/20 flex items-center justify-center text-[#C86D51]">
                <Mountain className="w-5 h-5" />
              </div>
              <div>
                <span className="font-bold text-[#FBF8F3] block">Slow Sugar Ripening</span>
                <span className="text-[#8A9A86] text-[11px]">Volcanic Shade Ecosystem</span>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </motion.section>
  );
};

