import React, { useState } from 'react';
import { SEASONAL_THEMES } from '../data/menu';
import { Season, MenuItem } from '../types';
import { Sparkles, Calendar, ArrowRight, Plus } from 'lucide-react';

interface SeasonalExperienceProps {
  onSelectItemForOrder: (item: MenuItem) => void;
}

export const SeasonalExperience: React.FC<SeasonalExperienceProps> = ({
  onSelectItemForOrder,
}) => {
  const [activeSeason, setActiveSeason] = useState<Season>('Spring');

  const currentTheme = SEASONAL_THEMES.find((t) => t.id === activeSeason) || SEASONAL_THEMES[0];

  return (
    <section
      id="seasonal"
      className={`py-24 px-4 sm:px-6 lg:px-8 relative transition-colors duration-1000 bg-gradient-to-b ${currentTheme.bgGradient} bg-grain text-[#FBF8F3]`}
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1A100C]/80 border border-[#3E2723] text-xs font-semibold uppercase tracking-widest mb-4">
            <Calendar className="w-3.5 h-3.5 text-[#51D1C5]" />
            <span>Seasonal Harvest Rotations</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-[#FBF8F3] mb-4">
            SEASONAL DISCOVERIES
          </h2>
          <p className="text-sm sm:text-base text-[#E8DFC8]/80 font-sans">
            Limited batch infusions and cold foams inspired by the changing climate of the Niagara fruit belt.
          </p>
        </div>

        {/* Season Selector Pills */}
        <div className="flex justify-center gap-3 mb-12 flex-wrap">
          {SEASONAL_THEMES.map((theme) => {
            const isActive = activeSeason === theme.id;
            return (
              <button
                key={theme.id}
                onClick={() => setActiveSeason(theme.id)}
                className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 border ${
                  isActive
                    ? 'bg-[#1A100C] text-[#FBF8F3] border-[#51D1C5] shadow-lg scale-105'
                    : 'bg-[#1A100C]/40 text-[#E8DFC8]/70 border-[#3E2723] hover:text-[#FBF8F3] hover:border-[#8A9A86]'
                }`}
                style={isActive ? { borderColor: theme.colorHex } : undefined}
              >
                <span>{theme.id}</span>
              </button>
            );
          })}
        </div>

        {/* Season Theme Banner */}
        <div className="bg-[#1A100C]/90 border border-[#3E2723] rounded-3xl p-8 sm:p-12 mb-12 relative overflow-hidden shadow-2xl">
          <div className="max-w-2xl relative z-10 space-y-4">
            <span
              className="text-xs uppercase tracking-widest font-mono font-bold"
              style={{ color: currentTheme.colorHex }}
            >
              {currentTheme.name}
            </span>
            <h3 className="font-serif text-3xl sm:text-5xl font-bold text-[#FBF8F3]">
              {currentTheme.subtitle}
            </h3>
            <p className="text-sm sm:text-base text-[#E8DFC8]/90 font-sans leading-relaxed">
              {currentTheme.description}
            </p>
          </div>

          {/* Ambient Glow in theme color */}
          <div
            className="absolute -bottom-12 -right-12 w-80 h-80 rounded-full opacity-25 blur-3xl pointer-events-none"
            style={{ backgroundColor: currentTheme.colorHex }}
          />
        </div>

        {/* Featured Seasonal Drinks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {currentTheme.featuredDrinks.map((drink) => (
            <div
              key={drink.id}
              onClick={() => onSelectItemForOrder(drink)}
              className="group bg-[#1A100C]/80 border border-[#3E2723] rounded-2xl p-6 flex flex-col sm:flex-row gap-6 hover:border-[#51D1C5] transition-all duration-300 cursor-pointer shadow-xl"
            >
              {drink.image && (
                <div className="w-full sm:w-40 h-40 rounded-xl overflow-hidden shrink-0 bg-[#2C1E16] relative">
                  <img
                    src={drink.image}
                    alt={drink.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-[#1A100C]/90 text-[#51D1C5] text-[9px] font-bold uppercase tracking-wider border border-[#51D1C5]/30">
                    Seasonal Special
                  </span>
                </div>
              )}

              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h4 className="font-serif text-2xl font-bold text-[#FBF8F3] group-hover:text-[#51D1C5] transition-colors">
                      {drink.name}
                    </h4>
                    <span className="font-mono text-base font-bold text-[#51D1C5]">
                      {drink.price}
                    </span>
                  </div>
                  <p className="text-xs text-[#E8DFC8]/80 leading-relaxed font-sans mb-3">
                    {drink.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#3E2723] flex items-center justify-between text-xs">
                  <span className="text-[#8A9A86] font-mono text-[11px]">
                    {drink.tempOptions?.join(' / ')}
                  </span>
                  <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#3E2723] text-[#FBF8F3] hover:bg-[#51D1C5] hover:text-[#1A100C] text-xs font-bold uppercase transition-all">
                    <Plus className="w-3.5 h-3.5" />
                    <span>Order Drink</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
