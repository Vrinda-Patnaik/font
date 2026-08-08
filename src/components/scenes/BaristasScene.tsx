import React from 'react';
import { Coffee, Droplets } from 'lucide-react';
import baristaImg from '../../assets/images/barista_espresso_pour_1786133900290.jpg';

export const BaristasScene: React.FC = () => {
  return (
    <section
      id="baristas"
      className="relative min-h-[90vh] flex items-center justify-center py-24 px-4 sm:px-6 lg:px-8 bg-[#E8DFC8] text-[#1A100C] overflow-hidden transition-colors duration-1000"
    >
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Visual Asset */}
        <div className="lg:col-span-6 relative">
          <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-4 border-[#FBF8F3]">
            <img
              src={baristaImg}
              alt="Barista pouring latte art at Font Coffee Bar"
              className="w-full h-[450px] object-cover hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="absolute -bottom-6 -left-6 z-20 bg-[#2C1E16] text-[#FBF8F3] p-4 rounded-xl border border-[#51D1C5]/30 text-xs shadow-xl hidden sm:flex items-center gap-2">
            <Droplets className="w-4 h-4 text-[#51D1C5]" />
            <span>Micro-foam Texture 65°C</span>
          </div>
        </div>

        {/* Right Editorial Text */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3E2723] text-[#FBF8F3] text-xs uppercase tracking-widest font-semibold">
            <Coffee className="w-3.5 h-3.5 text-[#51D1C5]" />
            <span>07 — Baristas</span>
          </div>

          <h2 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-[#2C1E16] leading-tight">
            Real Baristas. <br />
            <span className="italic font-light text-[#C86D51]">Precision & Hospitality.</span>
          </h2>

          <p className="text-base sm:text-lg text-[#3E2723]/90 leading-relaxed max-w-xl font-sans">
            18 grams in, 36 grams out in 28 seconds. Pressure, grind size, and water mineral balance calibrated every morning before we open our doors at 8 AM.
          </p>

          <p className="font-cursive text-2xl text-[#8A9A86]">
            "Crafted with genuine warmth, call you by name."
          </p>

          <div className="pt-4 border-t border-[#3E2723]/20 grid grid-cols-3 gap-4 text-xs font-mono text-[#3E2723]">
            <div>
              <span className="block font-bold text-[#C86D51]">9 Bar</span>
              <span>Pressure</span>
            </div>
            <div>
              <span className="block font-bold text-[#C86D51]">28 Sec</span>
              <span>Extraction</span>
            </div>
            <div>
              <span className="block font-bold text-[#C86D51]">100%</span>
              <span>Care</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
