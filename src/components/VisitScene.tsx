import React from 'react';
import { MapPin, Phone, Clock, Instagram, Navigation as NavIcon, ShoppingBag, ArrowUpRight } from 'lucide-react';
import { AnimatedHeadline } from './AnimatedHeadline';
import heroImg from '../assets/images/hero_font_coffeebar_1786133845442.jpg';

interface VisitSceneProps {
  onOpenOrder: () => void;
}

export const VisitScene: React.FC<VisitSceneProps> = ({ onOpenOrder }) => {
  const directionsUrl = 'https://www.google.com/maps/search/?api=1&query=Font+Coffee+Bar+160+Hwy+20+W+Unit+3+Fonthill+ON+L0S+1E5';
  const instagramUrl = 'https://www.instagram.com/fontcoffeebar/?hl=en';

  return (
    <section id="visit" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#1A100C] text-[#FBF8F3] relative bg-grain overflow-hidden">
      
      {/* Rotated Vertical Header (Reference Layout Feature) */}
      <div className="absolute right-4 sm:right-10 top-1/3 hidden xl:block pointer-events-none z-10">
        <span className="[writing-mode:vertical-rl] select-none text-3xl xl:text-5xl font-serif font-light tracking-[0.25em] text-[#C86D51]/15 uppercase">
          VISIT & PICKUP
        </span>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#3E2723] text-[#5E9B8B] text-xs font-semibold uppercase tracking-widest">
            <MapPin className="w-3.5 h-3.5" />
            <span>Fonthill Sanctuary</span>
          </div>
          <AnimatedHeadline
            as="h2"
            className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#FBF8F3]"
            text="VISIT FONT"
          />
          <p className="text-sm sm:text-base text-[#E8DFC8]/80 font-sans">
            Stop by for a quiet morning pour-over or a warm sacchiatta sandwich.
          </p>
        </div>

        {/* Visually Memorable Location Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Info Card (7 Cols) */}
          <div className="md:col-span-7 bg-[#2C1E16] border border-[#3E2723] rounded-3xl p-8 sm:p-12 flex flex-col justify-between space-y-8 shadow-2xl relative overflow-hidden">
            
            <div className="space-y-6">
              {/* Arch-Vaulted Photo Accent (Reference Layout Feature) */}
              <div className="flex items-center justify-between border-b border-[#3E2723] pb-6">
                <div>
                  <span className="font-serif text-3xl font-bold text-[#FBF8F3] block">
                    FONT COFFEE BAR
                  </span>
                  <span className="text-xs font-mono text-[#5E9B8B] uppercase tracking-wider">
                    Independent Café & Bakery
                  </span>
                </div>

                <div className="w-20 h-24 rounded-t-full rounded-b-xl overflow-hidden border border-[#5E9B8B]/30 shrink-0 hidden sm:block bg-[#1A100C]">
                  <img
                    src={heroImg}
                    alt="Font Coffee Bar"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              <div className="space-y-4 text-sm text-[#E8DFC8] font-sans">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#3E2723] text-[#5E9B8B] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-bold text-[#FBF8F3] block">Address</span>
                    <p className="text-[#E8DFC8]/90">160 Hwy 20 W Unit 3</p>
                    <p className="text-[#8A9A86]">Fonthill, ON L0S 1E5, Canada</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#3E2723] text-[#5E9B8B] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-bold text-[#FBF8F3] block">Hours</span>
                    <p className="text-[#5E9B8B] font-mono font-semibold">8:00 AM – 4:00 PM</p>
                    <p className="text-[#8A9A86]">Monday – Sunday (Every Day)</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#3E2723] text-[#5E9B8B] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-bold text-[#FBF8F3] block">Phone</span>
                    <a
                      href="tel:+12898979088"
                      className="text-[#E8DFC8] hover:text-[#5E9B8B] font-mono transition-colors"
                    >
                      +1 289-897-9088
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Action Buttons Grid */}
            <div className="grid grid-cols-2 gap-3 pt-6 border-t border-[#3E2723]">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-4 rounded-full bg-[#5E9B8B] text-[#1A100C] text-xs font-bold uppercase tracking-wider hover:bg-[#72B0A0] transition-all flex items-center justify-center gap-2 shadow-md glow-aquamarine"
              >
                <NavIcon className="w-4 h-4" />
                <span>Get Directions</span>
              </a>

              <a
                href="tel:+12898979088"
                className="py-3 px-4 rounded-full bg-[#3E2723] text-[#FBF8F3] text-xs font-bold uppercase tracking-wider hover:bg-[#5E9B8B] hover:text-[#1A100C] transition-all flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span>Call Font</span>
              </a>
            </div>
          </div>

          {/* Social & Order Callout Card (5 Cols) */}
          <div className="md:col-span-5 bg-[#2C1E16]/80 border border-[#3E2723] rounded-3xl p-8 flex flex-col justify-between space-y-6 shadow-2xl">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#3E2723] text-[#C86D51] flex items-center justify-center mb-6">
                <Instagram className="w-6 h-6" />
              </div>

              <h3 className="font-serif text-3xl font-bold text-[#FBF8F3] mb-2">
                Join our Instagram Community
              </h3>
              <p className="text-xs text-[#E8DFC8]/80 leading-relaxed font-sans mb-6">
                See today's freshly baked treats, seasonal specials, and Fonthill coffee moments.
              </p>

              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1A100C] text-[#E8DFC8] hover:text-[#FBF8F3] hover:bg-[#3E2723] text-xs font-bold uppercase tracking-wider border border-[#3E2723] transition-all w-full justify-between"
              >
                <div className="flex items-center gap-2">
                  <Instagram className="w-4 h-4 text-[#C86D51]" />
                  <span>@fontcoffeebar</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#8A9A86]" />
              </a>
            </div>

            <div className="pt-6 border-t border-[#3E2723]">
              <button
                onClick={onOpenOrder}
                className="w-full py-4 rounded-full bg-[#3E2723] text-[#FBF8F3] hover:bg-[#5E9B8B] hover:text-[#1A100C] text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Order Pick-up Online</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
