import React, { useState, useEffect } from 'react';
import { SceneId, MenuItem, CartItem } from './types';
import { CinematicIntro } from './components/CinematicIntro';
import { Navigation } from './components/Navigation';
import { JourneyProgress } from './components/JourneyProgress';
import { HeroScene } from './components/HeroScene';
import { FonthillScene } from './components/scenes/FonthillScene';
import { FruitBeltScene } from './components/scenes/FruitBeltScene';
import { CoffeePlantScene } from './components/scenes/CoffeePlantScene';
import { HorizontalCraftJourney } from './components/scenes/HorizontalCraftJourney';
import { CupScene } from './components/scenes/CupScene';
import { MenuExperience } from './components/MenuExperience';
import { OrderingOverlay } from './components/OrderingOverlay';
import { VisitScene } from './components/VisitScene';
import { Footer } from './components/Footer';
import { CursorExperience } from './components/CursorExperience';
import { PageVineDivider } from './components/PageVineDivider';

export default function App() {
  const [activeScene, setActiveScene] = useState<SceneId>('hero');
  const [orderOverlayOpen, setOrderOverlayOpen] = useState(false);
  const [preselectedMenuItem, setPreselectedMenuItem] = useState<MenuItem | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isIntroDockingStarted, setIsIntroDockingStarted] = useState(false);
  const [isIntroDocked, setIsIntroDocked] = useState(false);

  // Observe active section on scroll
  useEffect(() => {
    const sceneIds: SceneId[] = [
      'hero',
      'fonthill',
      'fruit-belt',
      'coffee-plant',
      'farmers',
      'roasters',
      'baristas',
      'your-cup',
      'menu',
      'visit',
    ];

    const observerOptions: IntersectionObserverInit = {
      root: null,
      rootMargin: '-30% 0px -40% 0px',
      threshold: 0.1,
    };

    const handleIntersect: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id as SceneId;
          if (sceneIds.includes(id)) {
            setActiveScene(id);
          }
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);

    sceneIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToScene = (sceneId: SceneId) => {
    const el = document.getElementById(sceneId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectItemForOrder = (item: MenuItem) => {
    setPreselectedMenuItem(item);
    setOrderOverlayOpen(true);
  };

  const totalCartCount = cart.reduce((acc, c) => acc + c.quantity, 0);

  return (
    <div className="relative min-h-screen bg-[#0d0a09] text-[#f5f2ed] font-sans antialiased selection:bg-[#76BFA8] selection:text-[#0d0a09] overflow-x-clip">
      {/* 00 — CINEMATIC FONT BRAND REVEAL INTRO */}
      <CinematicIntro
        onDockingStart={() => setIsIntroDockingStarted(true)}
        onComplete={() => {
          setIsIntroDockingStarted(true);
          setIsIntroDocked(true);
        }}
        isDocked={isIntroDocked}
      />

      {/* Background Ambient Glowing Orbs */}
      <div className="fixed inset-0 opacity-40 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-gradient-to-br from-[#2a1b15] via-[#1a0f0a] to-transparent blur-[120px]"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[70%] h-[70%] rounded-full bg-gradient-to-tl from-[#1b2a26] via-[#2a1b15] to-transparent blur-[150px]"></div>
      </div>
      {/* Custom Desktop Cursor Accent */}
      <CursorExperience />

      {/* Adaptive Navigation Bar */}
      <Navigation
        activeScene={activeScene}
        cartCount={totalCartCount}
        onOpenOrder={() => {
          setPreselectedMenuItem(null);
          setOrderOverlayOpen(true);
        }}
        onNavigateToScene={scrollToScene}
        isDocked={isIntroDocked}
        isDockingStarted={isIntroDockingStarted}
      />

      {/* SVG Journey Progress System (Sticky overlay for story section) */}
      <JourneyProgress
        activeScene={activeScene}
        onSelectScene={scrollToScene}
      />

      {/* Main Single-Page Journey Sequence */}
      <main className="relative z-10">
        {/* 01 — HERO / ARRIVAL */}
        <HeroScene
          onExplore={() => scrollToScene('fonthill')}
          onViewMenu={() => scrollToScene('menu')}
          onOrder={() => {
            setPreselectedMenuItem(null);
            setOrderOverlayOpen(true);
          }}
          onVisit={() => scrollToScene('visit')}
        />

        <PageVineDivider direction="left-to-right" />

        {/* 02 — FONTHILL */}
        <FonthillScene />

        <PageVineDivider direction="right-to-left" />

        {/* 03 — NIAGARA FRUIT BELT */}
        <FruitBeltScene />

        <PageVineDivider direction="left-to-right" />

        {/* 04 — COFFEE PLANT */}
        <CoffeePlantScene />

        <PageVineDivider direction="right-to-left" />

        {/* 05-07 — HORIZONTAL CRAFT JOURNEY (FARMERS, ROASTERS, BARISTAS) */}
        <HorizontalCraftJourney />

        <PageVineDivider direction="left-to-right" />

        {/* 08 — YOUR CUP */}
        <CupScene
          onExploreMenu={() => scrollToScene('menu')}
          onOrderNow={() => {
            setPreselectedMenuItem(null);
            setOrderOverlayOpen(true);
          }}
        />

        <PageVineDivider direction="right-to-left" />

        {/* 09 — CURRENT MENU */}
        <MenuExperience onSelectItemForOrder={handleSelectItemForOrder} />

        <PageVineDivider direction="left-to-right" />

        {/* 10 — VISIT FONT */}
        <VisitScene
          onOpenOrder={() => {
            setPreselectedMenuItem(null);
            setOrderOverlayOpen(true);
          }}
        />
      </main>

      {/* 11 — MOCK ORDERING OVERLAY */}
      <OrderingOverlay
        isOpen={orderOverlayOpen}
        onClose={() => setOrderOverlayOpen(false)}
        preselectedItem={preselectedMenuItem}
        cart={cart}
        setCart={setCart}
      />

      {/* 13 — FOOTER */}
      <Footer
        onNavigateToScene={scrollToScene}
        onOpenOrder={() => {
          setPreselectedMenuItem(null);
          setOrderOverlayOpen(true);
        }}
      />
    </div>
  );
}


