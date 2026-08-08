import React from 'react';
import { Users, Handshake } from 'lucide-react';

export const FarmersScene: React.FC = () => {
  return (
    <section
      id="farmers"
      className="relative min-h-[90vh] flex items-center justify-center py-24 px-4 sm:px-6 lg:px-8 bg-[#2C1E16] text-[#FBF8F3] overflow-hidden transition-colors duration-1000 bg-grain"
    >
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Visual Asset */}
        <div className="lg:col-span-6 order-2 lg:order-1 relative">
          <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border border-[#3E2723]">
            <img
              src="https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1200&q=80"
              alt="Sustainable coffee farming family micro-lot"
              className="w-full h-[420px] object-cover hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="absolute -top-6 -left-6 z-20 bg-[#1A100C]/90 p-4 rounded-xl border border-[#51D1C5]/30 text-xs text-[#51D1C5] hidden sm:flex items-center gap-2">
            <Handshake className="w-4 h-4" />
            <span>Direct Fair Trade Micro-lots</span>
          </div>
        </div>

        {/* Text Editorial */}
        <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3E2723] border border-[#51D1C5]/30 text-[#51D1C5] text-xs uppercase tracking-widest font-semibold">
            <Users className="w-3.5 h-3.5" />
            <span>05 — Farmers</span>
          </div>

          <h2 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-[#FBF8F3] leading-tight">
            Real Farmers. <br />
            <span className="italic font-light text-[#E8DFC8]">Generational Guardians.</span>
          </h2>

          <p className="text-base sm:text-lg text-[#E8DFC8]/90 leading-relaxed max-w-xl font-sans">
            Behind every espresso shot at Font are dedicated farming families across Colombia, Ethiopia, and Guatemala. We pay premium premiums directly to smallholders who practice regenerative land care.
          </p>

          <p className="font-cursive text-2xl text-[#8A9A86]">
            "Dignified partnerships rooted in mutual trust."
          </p>

          <div className="pt-4 border-t border-[#3E2723] flex items-center gap-8 text-xs font-mono text-[#8A9A86]">
            <div>
              <span className="text-[#FBF8F3] font-bold block">100% Traceable</span>
              <span>Single Farm Origin</span>
            </div>
            <div>
              <span className="text-[#FBF8F3] font-bold block">Fair Wages</span>
              <span>Above Commodity Market</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
