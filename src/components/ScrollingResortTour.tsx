import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, Sparkles, ChevronRight, ChevronLeft, MapPin, Eye, Volume2 } from 'lucide-react';
import { RESORT_SCENES } from '../data/resortData';
import { ResortScene } from '../types';

export const ScrollingResortTour: React.FC = () => {
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);
  const [isManualSelecting, setIsManualSelecting] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLDivElement>(null);

  const activeScene: ResortScene = RESORT_SCENES[activeSceneIndex];

  // Scroll listener to update active scene as the user travels down the section
  useEffect(() => {
    const handleScroll = () => {
      if (isManualSelecting || !sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const totalHeight = rect.height - window.innerHeight;
      if (totalHeight <= 0) return;

      const progress = Math.max(0, Math.min(1, -rect.top / totalHeight));
      const calculatedIndex = Math.min(
        RESORT_SCENES.length - 1,
        Math.floor(progress * RESORT_SCENES.length)
      );

      setActiveSceneIndex(calculatedIndex);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isManualSelecting]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = (clientX / innerWidth - 0.5) * 20; // -10 to +10px
    const y = (clientY / innerHeight - 0.5) * 20;
    setMousePos({ x, y });
  };

  const goToScene = (index: number) => {
    setIsManualSelecting(true);
    setActiveSceneIndex(index);
    setActiveHotspot(null);

    // Scroll to the proportional position in the tour track
    if (sectionRef.current) {
      const sectionTop = sectionRef.current.offsetTop;
      const sectionHeight = sectionRef.current.offsetHeight - window.innerHeight;
      const targetScroll = sectionTop + (index / RESORT_SCENES.length) * sectionHeight;
      window.scrollTo({ top: targetScroll, behavior: 'smooth' });
    }

    setTimeout(() => {
      setIsManualSelecting(false);
    }, 800);
  };

  const nextScene = () => {
    if (activeSceneIndex < RESORT_SCENES.length - 1) {
      goToScene(activeSceneIndex + 1);
    }
  };

  const prevScene = () => {
    if (activeSceneIndex > 0) {
      goToScene(activeSceneIndex - 1);
    }
  };

  return (
    <section
      id="resort-tour"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative w-full h-[550vh] bg-[#0a0a0a] text-[#f5f2ed]"
      aria-label="Scrolling Cinematic Resort Tour"
    >
      {/* Sticky Fullscreen Cinematic Viewport */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden flex flex-col justify-between select-none">
        
        {/* Background Visual Crossfade Canvas with 3D Tilt */}
        <div
          className="absolute inset-0 z-0 transition-transform duration-700 ease-out"
          style={{
            transform: `translate3d(${mousePos.x * -0.5}px, ${mousePos.y * -0.5}px, 0)`,
          }}
        >
          {RESORT_SCENES.map((scene, idx) => {
            const isCurrent = idx === activeSceneIndex;
            return (
              <div
                key={scene.id}
                className={`absolute inset-0 w-full h-full transition-all duration-1000 ease-in-out ${
                  isCurrent ? 'opacity-100 z-10 scale-100' : 'opacity-0 z-0 scale-105 pointer-events-none'
                }`}
              >
                <img
                  src={scene.imageUrl}
                  alt={scene.imageAlt}
                  className="w-full h-full object-cover object-center transform transition-transform duration-[10000ms] ease-out hover:scale-105 opacity-80"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />

                {/* Subtle depth vignettes & lighting filters */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/40 to-[#0a0a0a]/70" />

                {/* Interactive Hotspots on the scene image */}
                {isCurrent &&
                  scene.hotspots?.map((spot) => {
                    const isOpen = activeHotspot === spot.id;
                    return (
                      <div
                        key={spot.id}
                        data-cursor="POINT"
                        className="absolute z-30 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                        style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveHotspot(isOpen ? null : spot.id);
                        }}
                      >
                        {/* Pulsing indicator pin */}
                        <div className="relative flex items-center justify-center">
                          <span className="w-8 h-8 rounded-full bg-[#c5a059]/30 animate-ping absolute" />
                          <span className="w-6 h-6 rounded-full bg-[#0a0a0a]/90 border border-[#c5a059] text-[#c5a059] flex items-center justify-center shadow-2xl group-hover:scale-125 transition-transform">
                            <Sparkles className="w-3 h-3" />
                          </span>
                        </div>

                        {/* Popover Callout */}
                        <AnimatePresence>
                          {isOpen && (
                            <motion.div
                              initial={{ opacity: 0, y: 10, scale: 0.95 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: 5, scale: 0.95 }}
                              className="absolute bottom-9 left-1/2 -translate-x-1/2 w-64 bg-[#111111]/95 backdrop-blur-xl border border-white/10 p-4 shadow-2xl z-40 text-left"
                            >
                              <div className="flex items-center justify-between border-b border-white/10 pb-1 mb-2">
                                <span className="text-[10px] font-mono tracking-widest text-[#c5a059] uppercase">
                                  ARCHITECTURAL DETAIL
                                </span>
                                <span className="text-[9px] opacity-50">✕</span>
                              </div>
                              <h4 className="font-serif text-sm font-medium text-[#f5f2ed]">
                                {spot.title}
                              </h4>
                              <p className="text-xs text-[#f5f2ed] opacity-80 font-light mt-1 leading-relaxed">
                                {spot.description}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
              </div>
            );
          })}
        </div>

        {/* Top Tour Navigation HUD */}
        <div className="relative z-20 max-w-7xl mx-auto w-full px-6 sm:px-12 pt-20 sm:pt-24 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="px-3 py-1 bg-[#111111]/80 border border-white/10 text-[#c5a059] text-[10px] tracking-[0.3em] uppercase font-mono backdrop-blur-md">
              VIRTUAL RESORT JOURNEY
            </span>
            <span className="text-xs text-[#f5f2ed] opacity-60 font-mono hidden sm:inline">
              {activeScene.stepNumber} of 06
            </span>
          </div>

          {/* Scene Switcher Buttons */}
          <div className="flex items-center space-x-2 bg-[#111111]/80 backdrop-blur-md border border-white/10 p-1">
            <button
              onClick={prevScene}
              disabled={activeSceneIndex === 0}
              aria-label="Previous scene"
              data-cursor="PREV"
              className="p-1.5 text-[#f5f2ed] hover:text-[#c5a059] disabled:opacity-30 disabled:hover:text-[#f5f2ed] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-mono px-2 text-[#c5a059]">
              0{activeSceneIndex + 1} / 06
            </span>
            <button
              onClick={nextScene}
              disabled={activeSceneIndex === RESORT_SCENES.length - 1}
              aria-label="Next scene"
              data-cursor="NEXT"
              className="p-1.5 text-[#f5f2ed] hover:text-[#c5a059] disabled:opacity-30 disabled:hover:text-[#f5f2ed] transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Center Editorial Narrative Box with Smooth Motion */}
        <div className="relative z-20 max-w-7xl mx-auto w-full px-6 sm:px-12 my-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          
          {/* Main Story & Headline */}
          <motion.div
            key={activeScene.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-8 space-y-4"
          >
            <div className="inline-flex items-center space-x-2 text-[11px] font-mono tracking-[0.25em] text-[#c5a059] uppercase">
              <MapPin className="w-3.5 h-3.5" />
              <span>{activeScene.tagline}</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-[#f5f2ed] leading-[1.02] tracking-tight drop-shadow-2xl">
              {activeScene.title}
            </h2>

            <p className="font-serif italic text-lg sm:text-2xl text-[#dfc59f] font-light max-w-2xl">
              “{activeScene.subtitle}”
            </p>

            <p className="text-xs sm:text-base text-[#f5f2ed] opacity-80 font-light leading-relaxed max-w-2xl bg-[#111111]/70 backdrop-blur-sm p-4 sm:p-5 border-l-2 border-[#c5a059]">
              {activeScene.description}
            </p>
          </motion.div>

          {/* Right Column: Architectural Metrics & Atmosphere */}
          <motion.div
            key={`metrics-${activeScene.id}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-4 bg-[#111111]/90 backdrop-blur-xl border border-white/10 p-5 sm:p-6 space-y-4 shadow-2xl"
          >
            <div className="border-b border-white/10 pb-3 flex items-center justify-between">
              <span className="text-[10px] font-mono tracking-[0.25em] text-[#c5a059] uppercase">
                SCENE SPECIFICATIONS
              </span>
              <Eye className="w-3.5 h-3.5 text-[#c5a059]" />
            </div>

            <div className="space-y-3">
              {activeScene.details.map((det, i) => (
                <div key={i} className="flex flex-col">
                  <span className="text-[9px] uppercase tracking-widest text-[#f5f2ed] opacity-50 font-sans">
                    {det.label}
                  </span>
                  <span className="text-xs sm:text-sm font-serif text-[#f5f2ed] font-normal">
                    {det.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-white/10">
              <span className="text-[9px] uppercase tracking-widest text-[#c5a059] block mb-1">
                Atmosphere & Acoustics
              </span>
              <p className="text-xs text-[#f5f2ed] opacity-70 italic">
                {activeScene.atmosphere}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bottom Scene Progress Rail */}
        <div className="relative z-20 max-w-7xl mx-auto w-full px-6 sm:px-12 pb-8">
          <div className="border-t border-white/10 pt-4">
            <div className="grid grid-cols-6 gap-2 sm:gap-4">
              {RESORT_SCENES.map((sc, idx) => {
                const isCurrent = idx === activeSceneIndex;
                return (
                  <button
                    key={sc.id}
                    onClick={() => goToScene(idx)}
                    data-cursor="JUMP"
                    className={`group text-left transition-all duration-300 py-1 focus:outline-none ${
                      isCurrent ? 'opacity-100' : 'opacity-40 hover:opacity-80'
                    }`}
                  >
                    <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden mb-2">
                      <div
                        className={`h-full transition-all duration-500 ${
                          isCurrent ? 'bg-[#c5a059] w-full' : 'bg-transparent w-0'
                        }`}
                      />
                    </div>
                    <span className="block text-[9px] sm:text-[10px] font-mono tracking-widest text-[#c5a059]">
                      {sc.stepNumber}
                    </span>
                    <span className="hidden md:block text-xs font-serif text-[#f5f2ed] truncate">
                      {sc.title.replace('The ', '')}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
