import React from 'react';
import { Coffee, MapPin, Phone, Clock, Instagram, Heart } from 'lucide-react';
import { SceneId } from '../types';

interface FooterProps {
  onNavigateToScene: (sceneId: SceneId) => void;
  onOpenOrder: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigateToScene,
  onOpenOrder,
}) => {
  const directionsUrl = 'https://www.google.com/maps/search/?api=1&query=Font+Coffee+Bar+160+Hwy+20+W+Unit+3+Fonthill+ON+L0S+1E5';

  return (
    <footer className="bg-[#1A100C] text-[#E8DFC8] border-t border-[#3E2723] pt-16 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-[#3E2723]/60">
        
        {/* Brand Column (5 Cols) */}
        <div className="md:col-span-5 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#3E2723] text-[#51D1C5] flex items-center justify-center">
              <Coffee className="w-5 h-5" />
            </div>
            <div>
              <span className="font-serif text-3xl font-bold tracking-wider text-[#FBF8F3] block">
                FONT COFFEE BAR
              </span>
              <span className="text-[10px] uppercase tracking-widest text-[#8A9A86] block font-mono">
                Fonthill, Ontario • Canada
              </span>
            </div>
          </div>

          <p className="text-xs text-[#E8DFC8]/80 leading-relaxed max-w-sm font-sans pt-2">
            Real farmers. Real roasters. Real baristas. Built on community & caffeine in the heart of Fonthill and the Niagara fruit belt.
          </p>

          <div className="pt-2 flex items-center gap-2 text-xs text-[#8A9A86] font-mono">
            <Heart className="w-3.5 h-3.5 text-[#C86D51] fill-current" />
            <span>Hand-crafted with Niagara Pride</span>
          </div>
        </div>

        {/* Navigation Quick Links (3 Cols) */}
        <div className="md:col-span-3 space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-[#51D1C5] font-bold block mb-2">
            Explore Experience
          </span>
          <ul className="space-y-2 text-xs font-medium">
            <li>
              <button
                onClick={() => onNavigateToScene('hero')}
                className="hover:text-[#FBF8F3] transition-colors"
              >
                01 — Arrival
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigateToScene('fonthill')}
                className="hover:text-[#FBF8F3] transition-colors"
              >
                02 — Fonthill Story
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigateToScene('menu')}
                className="hover:text-[#FBF8F3] transition-colors"
              >
                03 — Current Menu
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigateToScene('seasonal')}
                className="hover:text-[#FBF8F3] transition-colors"
              >
                04 — Seasonal Rotations
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigateToScene('visit')}
                className="hover:text-[#FBF8F3] transition-colors"
              >
                05 — Visit Fonthill
              </button>
            </li>
          </ul>
        </div>

        {/* Details & Address (4 Cols) */}
        <div className="md:col-span-4 space-y-3 font-mono text-xs text-[#8A9A86]">
          <span className="text-xs uppercase tracking-widest text-[#51D1C5] font-bold block mb-2 font-mono">
            Café Information
          </span>
          <p className="text-[#FBF8F3] font-bold">160 Hwy 20 W Unit 3, Fonthill, ON</p>
          <p>Hours: 8:00 AM – 4:00 PM Every Day</p>
          <p>Phone: +1 289-897-9088</p>
          <div className="pt-2 flex flex-wrap gap-3">
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#51D1C5] underline transition-colors"
            >
              Get Directions
            </a>
            <span>•</span>
            <a
              href="https://www.instagram.com/fontcoffeebar/?hl=en"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#51D1C5] underline transition-colors"
            >
              Instagram
            </a>
          </div>
        </div>

      </div>

      {/* Copyright Bar */}
      <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-[#8A9A86] gap-4">
        <p>© {new Date().getFullYear()} Font Coffee Bar. All rights reserved.</p>
        <p>Fonthill, Ontario • Canadian Specialty Coffee</p>
      </div>
    </footer>
  );
};
