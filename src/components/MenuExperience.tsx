import React, { useState } from 'react';
import { MENU_ITEMS } from '../data/menu';
import { MenuCategory, MenuItem } from '../types';
import { Utensils, Coffee, Leaf, Sparkles, Plus, Check } from 'lucide-react';
import { AnimatedHeadline } from './AnimatedHeadline';

interface MenuExperienceProps {
  onSelectItemForOrder: (item: MenuItem) => void;
}

export const MenuExperience: React.FC<MenuExperienceProps> = ({
  onSelectItemForOrder,
}) => {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('food');
  const [addedItemIds, setAddedItemIds] = useState<Record<string, boolean>>({});

  const categoryConfigs: { id: MenuCategory; label: string; icon: React.ReactNode; subtitle: string }[] = [
    { id: 'food', label: 'Food at Font', icon: <Utensils className="w-4 h-4" />, subtitle: 'Toasted sacchiatta, multigrain sourdoughs & capri toasts' },
    { id: 'coffee', label: 'Coffee Bar', icon: <Coffee className="w-4 h-4" />, subtitle: 'Espresso lattes, flat whites & house infusions' },
    { id: 'non-coffee', label: 'Matcha & Chai', icon: <Leaf className="w-4 h-4" />, subtitle: 'Authentic masala, blueberry matcha & hot chocolate' },
    { id: 'seasonal', label: 'Seasonal', icon: <Sparkles className="w-4 h-4" />, subtitle: 'Limited harvest creations & cold foams' },
  ];

  const currentItems = MENU_ITEMS.filter((item) => item.category === activeCategory);

  const handleQuickAdd = (e: React.MouseEvent, item: MenuItem) => {
    e.stopPropagation();
    onSelectItemForOrder(item);
    setAddedItemIds((prev) => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setAddedItemIds((prev) => ({ ...prev, [item.id]: false }));
    }, 1500);
  };

  return (
    <section id="menu" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#2C1E16] text-[#FBF8F3] relative bg-grain overflow-hidden">
      
      {/* Rotated Vertical Side Label (Reference Layout Feature) */}
      <div className="absolute left-4 sm:left-10 top-1/3 hidden xl:block pointer-events-none z-10">
        <span className="[writing-mode:vertical-rl] select-none text-3xl xl:text-5xl font-serif font-light tracking-[0.25em] text-[#5E9B8B]/15 uppercase rotate-180">
          MENU
        </span>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header with Dark Contrast Band (Ref Layout Feature) */}
        <div className="bg-[#1A100C] border border-[#3E2723] rounded-3xl p-8 sm:p-12 mb-12 shadow-2xl relative overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#3E2723] border border-[#5E9B8B]/30 text-[#5E9B8B] text-xs font-semibold uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Curated Daily Offerings</span>
              </div>

              <AnimatedHeadline
                as="h2"
                className="font-serif text-2xl sm:text-4xl font-bold tracking-tight text-[#FBF8F3]"
                text="THE CURRENT MENU"
              />

              <p className="text-sm sm:text-base text-[#E8DFC8]/80 font-sans max-w-xl">
                Crafted daily in Fonthill with fresh local bakery sacchiatta, organic ingredients, and custom roasted beans.
              </p>
            </div>

            {/* Arched Category Previews (Reference layout feature) */}
            <div className="lg:col-span-5 hidden sm:grid grid-cols-4 gap-3">
              {categoryConfigs.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex flex-col items-center gap-2 group cursor-pointer transition-transform ${
                    activeCategory === cat.id ? 'scale-105' : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  <div className={`w-full h-20 rounded-t-full rounded-b-xl overflow-hidden border transition-all ${
                    activeCategory === cat.id ? 'border-[#5E9B8B] ring-2 ring-[#5E9B8B]/30' : 'border-[#3E2723]'
                  }`}>
                    <div className="w-full h-full bg-[#2C1E16] flex items-center justify-center text-[#5E9B8B]">
                      {cat.icon}
                    </div>
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#E8DFC8] text-center">
                    {cat.label.split(' ')[0]}
                  </span>
                </button>
              ))}
            </div>

          </div>

        </div>

        {/* Category Filter Pills (Ref Layout Feature) */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
          {categoryConfigs.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 border cursor-pointer ${
                  isActive
                    ? 'bg-[#5E9B8B] text-[#1A100C] border-[#5E9B8B] shadow-lg glow-aquamarine scale-105'
                    : 'bg-[#1A100C]/80 text-[#E8DFC8] border-[#3E2723] hover:border-[#8A9A86] hover:text-[#FBF8F3]'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Category Subtitle */}
        <div className="text-center text-xs font-mono text-[#8A9A86] mb-10 uppercase tracking-widest">
          — {categoryConfigs.find((c) => c.id === activeCategory)?.subtitle} —
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {currentItems.map((item) => {
            const isAdded = addedItemIds[item.id];
            return (
              <div
                key={item.id}
                onClick={() => onSelectItemForOrder(item)}
                className="group relative bg-[#1A100C]/80 border border-[#3E2723] rounded-2xl p-6 flex flex-col sm:flex-row gap-6 hover:border-[#5E9B8B]/50 transition-all duration-300 cursor-pointer shadow-xl hover:-translate-y-1"
              >
                {/* Item Thumbnail */}
                {item.image && (
                  <div className="w-full sm:w-36 h-36 rounded-xl overflow-hidden shrink-0 relative bg-[#2C1E16]">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    {item.popular && (
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-[#C86D51] text-[#FBF8F3] text-[9px] font-bold uppercase tracking-wider">
                        Font Favorite
                      </span>
                    )}
                  </div>
                )}

                {/* Item Details */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="font-serif text-2xl font-bold text-[#FBF8F3] group-hover:text-[#5E9B8B] transition-colors">
                        {item.name}
                      </h3>
                      <span className="font-mono text-base font-bold text-[#5E9B8B] shrink-0">
                        {item.price || 'Ask in café'}
                      </span>
                    </div>

                    <p className="text-xs text-[#E8DFC8]/80 leading-relaxed font-sans mb-3">
                      {item.description}
                    </p>

                    {item.dietary && (
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#8A9A86]/20 text-[#8A9A86] text-[10px] font-mono font-medium">
                        {item.dietary}
                      </span>
                    )}
                  </div>

                  {/* Add to Order Button */}
                  <div className="pt-4 border-t border-[#3E2723]/60 flex items-center justify-between text-xs mt-3">
                    <span className="text-[#8A9A86] text-[11px] font-mono">
                      {item.tempOptions ? item.tempOptions.join(' / ') : 'Made fresh to order'}
                    </span>

                    <button
                      onClick={(e) => handleQuickAdd(e, item)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                        isAdded
                          ? 'bg-[#8A9A86] text-[#1A100C]'
                          : 'bg-[#3E2723] text-[#FBF8F3] hover:bg-[#76BFA8] hover:text-[#1A100C]'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Added!</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          <span>Customize & Order</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Note */}
        <div className="mt-12 text-center text-xs text-[#8A9A86] font-mono">
          * Ask our baristas in café about gluten-friendly sourdough substitutions & seasonal pastries.
        </div>
      </div>
    </section>
  );
};
