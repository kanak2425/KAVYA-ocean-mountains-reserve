import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, Compass, Eye, Sparkles } from 'lucide-react';
import { RESORT_METRICS } from '../data/resortData';

interface CinematicOpeningProps {
  onCompleteOpening?: () => void;
}

export const CinematicOpening: React.FC<CinematicOpeningProps> = ({ onCompleteOpening }) => {
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      // Calculate how far we've scrolled inside the 300vh track
      const totalScrollable = rect.height - windowHeight;
      const currentScroll = -rect.top;
      const rawProgress = currentScroll / totalScrollable;
      const clamped = Math.max(0, Math.min(1, rawProgress));
      setScrollProgress(clamped);

      if (clamped >= 0.95 && onCompleteOpening) {
        onCompleteOpening();
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [onCompleteOpening]);

  // Interpolated stages
  // Phase 1 (0.00 - 0.28): Approaching exterior from sea & mountain
  // Phase 2 (0.28 - 0.58): Gliding through the grand bamboo portal & reflecting pool
  // Phase 3 (0.58 - 0.85): Approaching the monumental villa doors
  // Phase 4 (0.85 - 1.00): Teak doors swing open into the website hero world

  const zoomScale = 1 + scrollProgress * 1.8; // 1 -> 2.8
  const cameraZ = scrollProgress * 120; // 0 -> 120
  const doorAngle = Math.min(90, Math.max(0, (scrollProgress - 0.70) / 0.25 * 90)); // 0 -> 90 deg
  const doorOpacity = Math.max(0, 1 - (scrollProgress - 0.85) * 6);
  const overlayDarkness = Math.max(0.15, Math.min(0.7, scrollProgress * 0.7));

  // Determine stage title & guidance
  let currentStageText = 'APPROACHING THE PENINSULA';
  let stageDescription = 'Pacific ocean vista & golden sunset lighting';
  if (scrollProgress >= 0.25 && scrollProgress < 0.55) {
    currentStageText = 'PASSING THROUGH PORTAL';
    stageDescription = 'Volcanic stone gates & tranquil reflecting pools';
  } else if (scrollProgress >= 0.55 && scrollProgress < 0.82) {
    currentStageText = 'ENTERING PRIVATE VILLA RESIDENCE';
    stageDescription = 'Cathedral teak arches & ocean-facing architectural frame';
  } else if (scrollProgress >= 0.82) {
    currentStageText = 'SANCTUARY UNLOCKED';
    stageDescription = 'Welcome to KAVYA — The Website Unfolds';
  }

  const handleSkipToHero = () => {
    const heroEl = document.getElementById('hero');
    if (heroEl) {
      heroEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="cinematic-opening"
      ref={containerRef}
      className="relative w-full h-[320vh] bg-[#0a0a0a] z-20"
      aria-label="Cinematic Resort Opening Experience"
    >
      {/* Sticky Cinematic Viewport */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden flex items-center justify-center select-none">
        
        {/* Layer 1: Base Cinematic Resort Aerial & Exterior View */}
        <div
          className="absolute inset-0 w-full h-full will-change-transform transition-transform duration-75 ease-out"
          style={{
            transform: `scale(${zoomScale}) translateZ(${cameraZ}px)`,
            filter: `brightness(${1.05 - scrollProgress * 0.15}) contrast(1.08)`,
          }}
        >
          {/* Panoramic High-Res Resort Exterior Image */}
          <img
            src="https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=2400&q=90"
            alt="Cinematic luxury resort peninsula at sunset"
            className="w-full h-full object-cover object-center opacity-85"
            loading="eager"
            referrerPolicy="no-referrer"
          />

          {/* Sun Ray & Atmospheric Glow Effect */}
          <div
            className="absolute inset-0 pointer-events-none mix-blend-screen opacity-70 transition-opacity duration-500"
            style={{
              background: 'radial-gradient(ellipse 60% 50% at 75% 25%, rgba(245, 185, 110, 0.45), rgba(10, 10, 10, 0) 80%)',
            }}
          />

          {/* Water reflection shimmer simulation */}
          <div
            className="absolute bottom-0 left-0 w-full h-1/3 opacity-30 pointer-events-none mix-blend-overlay animate-pulse"
            style={{
              background: 'linear-gradient(to top, rgba(197, 160, 89, 0.4), transparent)',
            }}
          />
        </div>

        {/* Layer 2: Middle Architectural Foreground */}
        <div
          className="absolute inset-0 pointer-events-none transition-all duration-100 ease-out"
          style={{
            opacity: scrollProgress < 0.85 ? Math.min(1, scrollProgress * 2.2) : Math.max(0, 1 - (scrollProgress - 0.85) * 8),
            transform: `scale(${1 + scrollProgress * 0.8}) translateY(${scrollProgress * 20}px)`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/90 via-transparent to-[#0a0a0a]/50" />
        </div>

        {/* Layer 3: 3D Monumental Teak Doors that swing open as you reach Villa interior */}
        {scrollProgress > 0.45 && doorOpacity > 0.01 && (
          <div
            className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden z-10"
            style={{ opacity: doorOpacity, perspective: '1200px' }}
          >
            {/* Left Door Leaf */}
            <div
              className="w-1/2 h-full bg-[#121212] border-r border-[#c5a059]/40 shadow-2xl relative transition-transform duration-100 origin-left flex items-center justify-end pr-8"
              style={{
                transform: `rotateY(-${doorAngle}deg)`,
                backgroundImage: 'repeating-linear-gradient(90deg, rgba(255,255,255,0.01) 0px, rgba(255,255,255,0.01) 20px, transparent 20px, transparent 40px)',
              }}
            >
              <div className="w-1.5 h-32 bg-[#c5a059]/70 rounded-full shadow-lg" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent" />
            </div>

            {/* Right Door Leaf */}
            <div
              className="w-1/2 h-full bg-[#121212] border-l border-[#c5a059]/40 shadow-2xl relative transition-transform duration-100 origin-right flex items-center justify-start pl-8"
              style={{
                transform: `rotateY(${doorAngle}deg)`,
                backgroundImage: 'repeating-linear-gradient(90deg, rgba(255,255,255,0.01) 0px, rgba(255,255,255,0.01) 20px, transparent 20px, transparent 40px)',
              }}
            >
              <div className="w-1.5 h-32 bg-[#c5a059]/70 rounded-full shadow-lg" />
              <div className="absolute inset-0 bg-gradient-to-l from-black/70 to-transparent" />
            </div>

            {/* Door Arch Framing */}
            <div className="absolute top-0 left-0 w-full h-24 border-b border-white/10 bg-gradient-to-b from-[#0a0a0a]/90 to-transparent" />
          </div>
        )}

        {/* Atmospheric Vignette & Depth Mask */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            backgroundColor: `rgba(10, 10, 10, ${overlayDarkness})`,
          }}
        />

        {/* Telemetry / Cinematic HUD Overlay */}
        <div className="absolute top-8 left-8 sm:left-12 z-30 pointer-events-none flex items-center space-x-3">
          <div className="w-2 h-2 rounded-full bg-[#c5a059] animate-ping" />
          <span className="text-[10px] tracking-[0.3em] font-mono text-[#c5a059] uppercase">
            CINEMATIC TOUR · {Math.round(scrollProgress * 100)}% TRAVEL
          </span>
        </div>

        <div className="absolute top-8 right-8 sm:right-12 z-30 pointer-events-none hidden sm:flex flex-col items-end text-right text-[10px] tracking-[0.25em] font-mono opacity-60">
          <span>{RESORT_METRICS.coordinates}</span>
          <span className="text-[#c5a059]">{RESORT_METRICS.sunsetToday}</span>
        </div>

        {/* Center Dynamic Narrative */}
        <div className="relative z-30 max-w-4xl mx-auto px-6 text-center flex flex-col items-center justify-center">
          {scrollProgress < 0.85 ? (
            <div className="space-y-4 sm:space-y-6 transition-all duration-500">
              <div className="inline-flex items-center space-x-2 px-4 py-1.5 border border-[#c5a059]/40 bg-[#0a0a0a]/80 backdrop-blur-md text-[#c5a059] text-[11px] tracking-[0.3em] uppercase">
                <Compass className="w-3.5 h-3.5" />
                <span>{currentStageText}</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-[#f5f2ed] leading-[1.08] tracking-tight drop-shadow-2xl">
                {scrollProgress < 0.35 && 'The Sanctuary from Above'}
                {scrollProgress >= 0.35 && scrollProgress < 0.65 && 'Crossing The Water Portal'}
                {scrollProgress >= 0.65 && 'Unveiling Private Architecture'}
              </h2>

              <p className="max-w-xl mx-auto text-sm sm:text-base md:text-lg text-[#f5f2ed] opacity-80 font-light leading-relaxed">
                {stageDescription}
              </p>

              {/* Interaction Hint */}
              <div className="pt-6 sm:pt-10 flex flex-col items-center space-y-3">
                <div className="flex items-center space-x-2 text-xs uppercase tracking-[0.25em] text-[#c5a059]">
                  <span>Scroll to advance camera</span>
                  <ChevronDown className="w-4 h-4 animate-bounce" />
                </div>

                {/* Progress bar */}
                <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#c5a059] to-[#dfc59f] transition-all duration-150"
                    style={{ width: `${Math.max(5, scrollProgress * 100)}%` }}
                  />
                </div>
              </div>
            </div>
          ) : (
            /* Opening Transformation Finale Transition */
            <div className="space-y-6 animate-fadeIn text-center">
              <div className="inline-flex items-center space-x-2 px-4 py-1 bg-[#c5a059]/10 border border-[#c5a059]/40 text-[#c5a059] text-xs tracking-[0.3em] uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Threshold Crossed</span>
              </div>
              <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl text-[#f5f2ed] leading-tight tracking-tight">
                Welcome to KAVYA.
              </h2>
              <p className="text-sm sm:text-lg text-[#f5f2ed] opacity-80 max-w-md mx-auto">
                The reserve is now open. Explore the architecture, private sanctuaries, and living oceanscape.
              </p>
            </div>
          )}
        </div>

        {/* Bottom Quick Skip Control */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center space-x-4">
          <button
            onClick={handleSkipToHero}
            className="px-6 py-2.5 bg-[#111111]/80 hover:bg-[#c5a059] text-[#f5f2ed] hover:text-black border border-white/20 text-[10px] uppercase tracking-[0.2em] backdrop-blur-md transition-all duration-300 flex items-center space-x-2"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Enter Resort Now</span>
          </button>
        </div>
      </div>
    </section>
  );
};
