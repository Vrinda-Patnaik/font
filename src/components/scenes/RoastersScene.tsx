import React from 'react';
import { Flame, Sparkles, ArrowRight } from 'lucide-react';
import roasterImg from '../../assets/images/coffee_roaster_craft_1786133882579.jpg';

export const RoastersScene: React.FC = () => {
  return (
    <section
      id="roasters"
      className="relative min-h-[90vh] flex flex-col justify-center py-24 px-4 sm:px-6 lg:px-8 bg-[#1A100C] text-[#FBF8F3] overflow-hidden transition-colors duration-1000 bg-grain"
    >
      <div className="max-w-6xl mx-auto w-full mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3E2723] text-[#D97706] text-xs uppercase tracking-widest font-semibold mb-4">
          <Flame className="w-3.5 h-3.5" />
          <span>06 — Roasters</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <h2 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-[#FBF8F3] leading-tight">
              Real Roasters. <br />
              <span className="italic font-light text-[#D97706]">The Alchemy of First Crack.</span>
            </h2>
          </div>
          <div className="lg:col-span-4 text-sm text-[#E8DFC8]/80 leading-relaxed font-sans">
            Green beans enter the cast-iron drum. Precision heat control unlocks caramelization, subtle jasmine aromatics, and rich chocolate undertones.
          </div>
        </div>
      </div>

      {/* Horizontal Scroll / Feature Cards Carousel for Roasting Craft */}
      <div className="max-w-7xl mx-auto w-full overflow-x-auto no-scrollbar pb-6">
        <div className="flex gap-6 min-w-max px-2">
          
          {/* Card 1 */}
          <div className="w-80 sm:w-96 bg-[#2C1E16] border border-[#3E2723] rounded-2xl p-6 flex flex-col justify-between hover:border-[#D97706]/50 transition-all duration-300 group">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#3E2723] text-[#D97706] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Flame className="w-6 h-6" />
              </div>
              <span className="text-xs font-mono uppercase text-[#8A9A86] block mb-1">Phase 01</span>
              <h3 className="font-serif text-2xl font-bold text-[#FBF8F3] mb-2">Convection Flame</h3>
              <p className="text-xs text-[#E8DFC8]/80 leading-relaxed">
                Gentle warm air dehydrates the green moisture, preparing the bean structure for essential oil expansion.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#3E2723] text-[11px] font-mono text-[#D97706]">
              Temp: 180°C • Moisture Lock
            </div>
          </div>

          {/* Card 2 with Image */}
          <div className="w-80 sm:w-96 rounded-2xl overflow-hidden relative group border border-[#3E2723]">
            <img
              src={roasterImg}
              alt="Drum coffee roaster tumbling beans"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 min-h-[280px]"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A100C] via-transparent to-transparent p-6 flex flex-col justify-end">
              <span className="text-xs font-mono uppercase text-[#D97706] block">Phase 02</span>
              <h3 className="font-serif text-2xl font-bold text-[#FBF8F3]">The First Crack</h3>
              <p className="text-xs text-[#E8DFC8] mt-1">Caramelizing complex sugars & origins.</p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="w-80 sm:w-96 bg-[#2C1E16] border border-[#3E2723] rounded-2xl p-6 flex flex-col justify-between hover:border-[#51D1C5]/50 transition-all duration-300 group">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#3E2723] text-[#51D1C5] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Sparkles className="w-6 h-6" />
              </div>
              <span className="text-xs font-mono uppercase text-[#8A9A86] block mb-1">Phase 03</span>
              <h3 className="font-serif text-2xl font-bold text-[#FBF8F3] mb-2">Degassing & Rest</h3>
              <p className="text-xs text-[#E8DFC8]/80 leading-relaxed">
                Beans rest for 7 days in vacuum-sealed valve bags, stabilizing aromatic oils before reaching Fonthill baristas.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#3E2723] text-[11px] font-mono text-[#51D1C5]">
              Peak Aromatics • Fresh Batch
            </div>
          </div>

        </div>
      </div>

      <div className="max-w-6xl mx-auto w-full text-right text-xs text-[#8A9A86] font-mono pt-4 flex items-center justify-end gap-2">
        <span>Swipe horizontal sequence</span>
        <ArrowRight className="w-3.5 h-3.5 text-[#D97706]" />
      </div>
    </section>
  );
};
