import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, MapPin, Coffee, Menu as MenuIcon, X, Sparkles } from 'lucide-react';
import { SceneId } from '../types';

interface NavigationProps {
  activeScene: SceneId;
  cartCount: number;
  onOpenOrder: () => void;
  onNavigateToScene: (sceneId: SceneId) => void;
  isDocked?: boolean;
  isDockingStarted?: boolean;
}

export const Navigation: React.FC<NavigationProps> = ({
  activeScene,
  cartCount,
  onOpenOrder,
  onNavigateToScene,
  isDocked = true,
  isDockingStarted = true,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showHighlight, setShowHighlight] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Trigger soft celadon highlight pulse when logo docks
  useEffect(() => {
    if (isDocked) {
      setShowHighlight(true);
      const timer = setTimeout(() => setShowHighlight(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [isDocked]);

  const navLinks: { label: string; sceneId: SceneId; icon?: React.ReactNode }[] = [
    { label: 'Our Journey', sceneId: 'fonthill' },
    { label: 'Menu', sceneId: 'menu' },
    { label: 'Visit', sceneId: 'visit' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
        isScrolled
          ? 'py-3 bg-[#1A100C]/85 backdrop-blur-md border-b border-[#3E2723]/40 shadow-xl'
          : 'py-6 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* FONT Brand Logo — Shared Layout Element from Intro */}
        <motion.button
          layoutId="font-brand-logo"
          transition={{
            type: 'spring',
            stiffness: 120,
            damping: 18,
            mass: 0.9,
          }}
          onClick={() => onNavigateToScene('hero')}
          className="group relative flex items-center gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5E9B8B] rounded-lg p-1 cursor-pointer"
          aria-label="Font Coffee Bar Home"
        >
          {/* Subtle Celadon Docking Highlight Bloom */}
          {showHighlight && (
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: [0, 1, 0], scale: [0.7, 1.3, 1.1] }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
              className="absolute -inset-2 bg-[#5E9B8B]/30 rounded-full blur-md pointer-events-none"
            />
          )}

          <div className="w-9 h-9 rounded-full bg-[#3E2723] border border-[#5E9B8B]/30 flex items-center justify-center text-[#5E9B8B] group-hover:scale-105 group-hover:border-[#5E9B8B] transition-all duration-300 shadow-inner">
            <Coffee className="w-4 h-4" />
          </div>
          <div>
            <span className="font-serif text-2xl font-bold tracking-wider text-[#FBF8F3] group-hover:text-[#5E9B8B] transition-colors block leading-none">
              FONT
            </span>
            <span className="text-[10px] uppercase tracking-widest text-[#8A9A86] block mt-0.5 font-medium">
              Coffee Bar • Fonthill
            </span>
          </div>
        </motion.button>

        {/* Desktop Nav Links */}
        <motion.nav
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: isDockingStarted ? 1 : 0, y: isDockingStarted ? 0 : -10 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="hidden md:flex items-center gap-1 bg-[#2C1E16]/80 p-1.5 rounded-full border border-[#3E2723]/60 backdrop-blur-sm shadow-inner"
        >
          {navLinks.map((link) => {
            const isActive =
              (link.sceneId === 'fonthill' && ['fonthill', 'fruit-belt', 'coffee-plant', 'farmers', 'roasters', 'baristas', 'your-cup'].includes(activeScene)) ||
              activeScene === link.sceneId;

            return (
              <button
                key={link.sceneId}
                onClick={() => onNavigateToScene(link.sceneId)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium uppercase tracking-wider transition-all duration-300 ${
                  isActive
                    ? 'bg-[#3E2723] text-[#5E9B8B] shadow-sm border border-[#5E9B8B]/30'
                    : 'text-[#E8DFC8]/80 hover:text-[#FBF8F3] hover:bg-[#3E2723]/40'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </motion.nav>

        {/* Action CTAs: Order Overlay */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: isDockingStarted ? 1 : 0, y: isDockingStarted ? 0 : -10 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex items-center gap-3"
        >
          <button
            onClick={onOpenOrder}
            className="group relative inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#5E9B8B] text-[#1A100C] text-xs font-bold uppercase tracking-wider hover:bg-[#72B0A0] transition-all duration-300 shadow-md hover:shadow-[#5E9B8B]/20 active:scale-95"
            aria-label="Order Coffee and Food"
          >
            <ShoppingBag className="w-4 h-4 transition-transform group-hover:scale-110" />
            <span>Order Now</span>
            {cartCount > 0 && (
              <span className="ml-1 w-5 h-5 rounded-full bg-[#1A100C] text-[#5E9B8B] text-[10px] font-bold flex items-center justify-center animate-pulse">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-[#E8DFC8] hover:text-[#FBF8F3] hover:bg-[#3E2723]/50 focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </motion.div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#1A100C]/95 backdrop-blur-xl border-b border-[#3E2723] px-4 pt-4 pb-6 space-y-3 animate-fadeIn">
          <div className="text-xs uppercase tracking-widest text-[#8A9A86] font-semibold mb-2">
            Navigate Font
          </div>
          {navLinks.map((link) => (
            <button
              key={link.sceneId}
              onClick={() => {
                onNavigateToScene(link.sceneId);
                setMobileMenuOpen(false);
              }}
              className="w-full text-left px-4 py-3 rounded-lg text-sm font-serif text-[#FBF8F3] hover:bg-[#3E2723]/60 flex items-center justify-between border border-[#3E2723]/30"
            >
              <span>{link.label}</span>
              <Sparkles className="w-3.5 h-3.5 text-[#5E9B8B]/60" />
            </button>
          ))}
          <div className="pt-2 border-t border-[#3E2723]/50 flex items-center justify-between text-xs text-[#8A9A86]">
            <span>160 Hwy 20 W, Fonthill</span>
            <span>8 AM – 4 PM Daily</span>
          </div>
        </div>
      )}
    </header>
  );
};

