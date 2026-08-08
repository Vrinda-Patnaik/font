import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Sun, Leaf } from 'lucide-react';
import { AnimatedHeadline } from '../AnimatedHeadline';
import fruitBeltImg from '../../assets/images/niagara_fruit_belt_1786133856764.jpg';

export const FruitBeltScene: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Motion transforms
  const textX = useTransform(scrollYProgress, [0.1, 0.4, 0.8], [50, 0, -20]);
  const textOpacity = useTransform(scrollYProgress, [0.1, 0.35, 0.85, 1.0], [0, 1, 1, 1]);

  const imgScale = useTransform(scrollYProgress, [0.2, 0.5, 0.8], [0.9, 1.08, 0.95]);
  const imgX = useTransform(scrollYProgress, [0.2, 0.6], [-40, 0]);

  const leafRotate = useTransform(scrollYProgress, [0.1, 0.9], [0, 45]);

  const bgInterpolation = useTransform(
    scrollYProgress,
    [0, 0.3, 0.7, 1],
    ['#1e3523', '#18301f', '#122718', '#0f2416']
  );

  return (
    <motion.section
      ref={containerRef}
      id="fruit-belt"
      style={{ backgroundColor: bgInterpolation }}
      className="relative h-[135vh] transition-colors duration-200 text-[#FBF8F3] overflow-hidden"
    >
      <div className="sticky top-0 h-screen w-full flex items-center justify-center py-16 px-4 sm:px-8 lg:px-12 bg-grain">
        
        {/* Rotated Vertical Section Header Label (Reference layout feature) */}
        <div className="absolute left-4 sm:left-12 top-1/2 -translate-y-1/2 hidden lg:block pointer-events-none z-10">
          <span className="[writing-mode:vertical-rl] select-none text-2xl xl:text-4xl font-serif font-light tracking-[0.2em] text-[#8A9A86]/20 uppercase">
            FRUIT BELT
          </span>
        </div>

        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
          
          {/* Left Visual Column with Arch Vaulted Frame (Ref layout style) */}
          <motion.div
            style={{ scale: imgScale, x: imgX }}
            className="lg:col-span-6 order-2 lg:order-1 relative flex justify-center"
          >
            <div className="relative z-10 w-full max-w-md h-[250px] sm:h-[420px] rounded-t-[100px] sm:rounded-t-[140px] rounded-b-3xl overflow-hidden shadow-2xl border border-[#8A9A86]/40 bg-[#1A100C]">
              <img
                src={fruitBeltImg}
                alt="Niagara Region Fruit Belt landscape"
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111c13]/60 via-transparent to-transparent" />
            </div>

            <motion.div
              style={{ rotate: leafRotate }}
              className="absolute -top-10 -left-10 z-0 text-[#8A9A86]/20 pointer-events-none hidden sm:block"
            >
              <Leaf className="w-40 h-40" />
            </motion.div>

            <div className="absolute -top-6 -right-2 sm:-right-6 z-20 bg-[#1A100C]/90 backdrop-blur-md p-4 rounded-2xl border border-[#8A9A86]/40 text-xs text-[#8A9A86] hidden sm:flex items-center gap-2.5 shadow-xl">
              <Sun className="w-4 h-4 text-[#C86D51]" />
              <span className="font-sans font-medium text-[#E8DFC8]">Niagara Glacial Soil Microclimate</span>
            </div>
          </motion.div>

          {/* Right Editorial Text Column */}
          <motion.div
            style={{ x: textX, opacity: textOpacity }}
            className="lg:col-span-6 order-1 lg:order-2 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#8A9A86]/20 border border-[#8A9A86]/40 text-[#8A9A86] text-xs uppercase tracking-widest font-semibold backdrop-blur-sm">
              <Leaf className="w-3.5 h-3.5 text-[#51D1C5]" />
              <span>03 — Niagara Fruit Belt</span>
            </div>

            <AnimatedHeadline
              as="h2"
              className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#FBF8F3] leading-[1.05]"
              segments={[
                { text: 'Nurtured by the ' },
                { text: 'Glacial Ridge Soil.', className: 'italic font-light text-[#8A9A86]' },
              ]}
            />

            <p className="text-base sm:text-xl text-[#E8DFC8]/90 leading-relaxed max-w-xl font-sans font-light">
              The Niagara Fruit Belt is renowned for its fertile soils and delicate weather currents. We bring that same respect for agricultural patience into every bean we source and serve.
            </p>

            <p className="font-cursive text-2xl sm:text-3xl text-[#51D1C5]">
              "Fresh ingredients, organic seasonal fruit preserves, and local soul."
            </p>

            <div className="pt-4 border-t border-[#8A9A86]/30 grid grid-cols-2 gap-4 text-xs font-mono text-[#8A9A86]">
              <div>
                <span className="block text-[#FBF8F3] font-bold">Local Orchards</span>
                <span>Fresh Berry Compotes</span>
              </div>
              <div>
                <span className="block text-[#FBF8F3] font-bold">Niagara Terroir</span>
                <span>Rich Soil Inspiration</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </motion.section>
  );
};

