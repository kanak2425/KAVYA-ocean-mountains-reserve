import React, { useState, useEffect, useRef } from 'react';
import { Sun, Moon, Sparkles, Flame, Clock, Compass } from 'lucide-react';
import { DAY_NIGHT_PHASES } from '../data/resortData';
import { DayNightPhase } from '../types';

export const DayNightTransformation: React.FC = () => {
  const [phaseIndex, setPhaseIndex] = useState(1); // Default to midday
  const [scrollProgress, setScrollProgress] = useState(0.33);
  const sectionRef = useRef<HTMLDivElement>(null);

  // Scroll listener for smooth time transformation through the day/night cycle
  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const totalHeight = rect.height - window.innerHeight;
      if (totalHeight <= 0) return;

      const progress = Math.max(0, Math.min(1, -rect.top / totalHeight));
      setScrollProgress(progress);

      const calculatedPhase = Math.min(
        DAY_NIGHT_PHASES.length - 1,
        Math.floor(progress * DAY_NIGHT_PHASES.length)
      );
      setPhaseIndex(calculatedPhase);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const currentPhase: DayNightPhase = DAY_NIGHT_PHASES[phaseIndex];

  const handleSelectPhase = (index: number) => {
    setPhaseIndex(index);
    if (sectionRef.current) {
      const sectionTop = sectionRef.current.offsetTop;
      const sectionHeight = sectionRef.current.offsetHeight - window.innerHeight;
      const targetScroll = sectionTop + (index / DAY_NIGHT_PHASES.length) * sectionHeight;
      window.scrollTo({ top: targetScroll, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="transformation"
      ref={sectionRef}
      className="relative w-full h-[400vh] bg-[#0a0a0a] text-[#f5f2ed]"
      aria-label="Day to Night Architectural Transformation"
    >
      {/* Sticky Fullscreen Transformation Stage */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden flex flex-col justify-between select-none">
        
        {/* Dynamic Image & Lighting Layers */}
        <div className="absolute inset-0 z-0">
          {DAY_NIGHT_PHASES.map((phase, idx) => {
            const isCurrent = idx === phaseIndex;
            return (
              <div
                key={phase.id}
                className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
                  isCurrent ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
                }`}
              >
                <img
                  src={phase.resortImage}
                  alt={phase.label}
                  className="w-full h-full object-cover object-center opacity-85"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />

                {/* Sky & Atmospheric Ambient Tint */}
                <div
                  className={`absolute inset-0 bg-gradient-to-b ${phase.skyGradient} mix-blend-overlay transition-all duration-1000`}
                />

                {/* Pool & Window Illumination Simulator for Sunset/Night */}
                {phase.poolGlow > 0 && (
                  <div
                    className="absolute inset-0 pointer-events-none transition-opacity duration-1000"
                    style={{
                      background: `radial-gradient(ellipse 40% 25% at 50% 70%, rgba(66, 153, 225, ${
                        phase.poolGlow * 0.4
                      }), transparent 70%)`,
                      mixBlendMode: 'screen',
                    }}
                  />
                )}

                {phase.windowGlow > 0 && (
                  <div
                    className="absolute inset-0 pointer-events-none transition-opacity duration-1000"
                    style={{
                      background: `radial-gradient(circle at 65% 55%, rgba(246, 173, 85, ${
                        phase.windowGlow * 0.45
                      }), transparent 50%), radial-gradient(circle at 35% 60%, rgba(246, 173, 85, ${
                        phase.windowGlow * 0.35
                      }), transparent 40%)`,
                      mixBlendMode: 'screen',
                    }}
                  />
                )}

                {/* Deep Vignette & Darkening at night */}
                <div
                  className="absolute inset-0 bg-black transition-opacity duration-1000"
                  style={{ opacity: 0.2 + phaseIndex * 0.15 }}
                />
              </div>
            );
          })}
        </div>

        {/* Top Header & Sun Tracker HUD */}
        <div className="relative z-20 max-w-7xl mx-auto w-full px-6 sm:px-12 pt-20 sm:pt-24 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <span className="px-3 py-1 bg-[#111111]/80 border border-white/10 text-[#c5a059] text-[10px] tracking-[0.3em] uppercase font-mono backdrop-blur-md">
              TIME & LIGHTING TRANSFORMATION
            </span>
            <div className="hidden sm:flex items-center space-x-2 text-xs font-mono text-[#f5f2ed] opacity-80">
              <Clock className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>{currentPhase.time} CST</span>
            </div>
          </div>

          {/* Time Phase Pill Selector */}
          <div className="flex items-center space-x-1 sm:space-x-2 bg-[#111111]/80 backdrop-blur-md border border-white/10 p-1">
            {DAY_NIGHT_PHASES.map((p, idx) => {
              const isSelected = idx === phaseIndex;
              return (
                <button
                  key={p.id}
                  onClick={() => handleSelectPhase(idx)}
                  className={`px-3 py-1.5 text-[10px] font-mono tracking-wider uppercase transition-all ${
                    isSelected
                      ? 'bg-[#c5a059] text-black font-semibold shadow'
                      : 'text-[#f5f2ed] opacity-60 hover:opacity-100'
                  }`}
                >
                  {p.time}
                </button>
              );
            })}
          </div>
        </div>

        {/* Center Narrative on Lighting Shift */}
        <div className="relative z-20 max-w-7xl mx-auto w-full px-6 sm:px-12 my-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center space-x-2 text-[11px] font-mono tracking-[0.25em] text-[#c5a059] uppercase">
              {phaseIndex >= 2 ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
              <span>{currentPhase.vibe}</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-[#f5f2ed] leading-[1.02] tracking-tight drop-shadow-2xl">
              FROM ARRIVAL TO <br />
              <span className="italic text-[#dfc59f]">UNFORGETTABLE.</span>
            </h2>

            <p className="font-serif italic text-lg sm:text-2xl text-[#dfc59f] font-light max-w-2xl">
              {currentPhase.label}
            </p>

            <p className="text-xs sm:text-base text-[#f5f2ed] opacity-80 font-light leading-relaxed max-w-2xl bg-[#111111]/70 backdrop-blur-md p-4 sm:p-5 border-l-2 border-[#c5a059]">
              {currentPhase.lightingDescription}
            </p>
          </div>

          {/* Right Info Box */}
          <div className="lg:col-span-4 bg-[#111111]/90 backdrop-blur-xl border border-white/10 p-6 space-y-4 shadow-2xl">
            <div className="border-b border-white/10 pb-3 flex items-center justify-between">
              <span className="text-[10px] font-mono tracking-[0.25em] text-[#c5a059] uppercase">
                LIGHTING TELEMETRY
              </span>
              <Sparkles className="w-3.5 h-3.5 text-[#c5a059]" />
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between">
                <span className="opacity-50 uppercase text-[9px] tracking-wider">Sun Position:</span>
                <span className="font-mono text-[#f5f2ed]">{currentPhase.sunPosition}</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-50 uppercase text-[9px] tracking-wider">Window Lanterns:</span>
                <span className="font-mono text-[#c5a059]">
                  {Math.round(currentPhase.windowGlow * 100)}% Intensity
                </span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-50 uppercase text-[9px] tracking-wider">Submerged LEDs:</span>
                <span className="font-mono text-[#c5a059]">
                  {Math.round(currentPhase.poolGlow * 100)}% Lumens
                </span>
              </div>
            </div>

            <div className="pt-2 border-t border-white/10 flex items-center space-x-2 text-[10px] opacity-70">
              <Flame className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Fire pits and pathway braziers ignite at dusk.</span>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Progress Slider Bar */}
        <div className="relative z-20 max-w-7xl mx-auto w-full px-6 sm:px-12 pb-8">
          <div className="border-t border-white/10 pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-4 w-full sm:w-auto">
              <span className="text-[10px] font-mono uppercase tracking-widest opacity-60 whitespace-nowrap">
                SCROLL TO ADVANCE TIME
              </span>
              <div className="flex-1 sm:w-64 h-1 bg-white/20 rounded-none overflow-hidden">
                <div
                  className="h-full bg-[#c5a059] transition-all duration-150"
                  style={{ width: `${Math.max(5, scrollProgress * 100)}%` }}
                />
              </div>
            </div>

            <div className="flex items-center space-x-6 text-[10px] font-mono tracking-widest text-[#c5a059] uppercase">
              <span>06:30 DAWN</span>
              <span>→</span>
              <span>13:00 DAY</span>
              <span>→</span>
              <span>18:15 SUNSET</span>
              <span>→</span>
              <span>22:30 NIGHT</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
