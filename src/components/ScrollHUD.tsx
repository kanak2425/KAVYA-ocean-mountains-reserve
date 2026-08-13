import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Compass, Sparkles } from 'lucide-react';

interface Chapter {
  id: string;
  num: string;
  name: string;
  targetId: string;
}

const CHAPTERS: Chapter[] = [
  { id: 'opening', num: '01', name: 'Arrival Portal', targetId: 'cinematic-opening' },
  { id: 'hero', num: '02', name: 'Horizon & Availability', targetId: 'hero' },
  { id: 'intro', num: '03', name: 'Philosophy', targetId: 'introduction' },
  { id: 'tour', num: '04', name: '3D Virtual Tour', targetId: 'resort-tour' },
  { id: 'villas', num: '05', name: 'Sanctuary Villas', targetId: 'villas' },
  { id: 'experiences', num: '06', name: 'Curated Encounters', targetId: 'experiences' },
  { id: 'reviews', num: '07', name: 'Guest Chronicles', targetId: 'reviews' },
  { id: 'lighting', num: '08', name: 'Atmosphere Cycle', targetId: 'transformation' },
  { id: 'estate', num: '09', name: 'Peninsula Map', targetId: 'location' },
];

export const ScrollHUD: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const [activeChapterIndex, setActiveChapterIndex] = useState(0);
  const [scrollPct, setScrollPct] = useState(0);
  const [isNavVisible, setIsNavVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      const pct = Math.min(100, Math.max(0, Math.round((currentScroll / totalHeight) * 100)));
      setScrollPct(pct);

      // Determine active chapter by section bounds
      let currentActive = 0;
      CHAPTERS.forEach((ch, idx) => {
        const el = document.getElementById(ch.targetId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.45 && rect.bottom >= window.innerHeight * 0.15) {
            currentActive = idx;
          }
        }
      });
      setActiveChapterIndex(currentActive);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToChapter = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* 1. Ultra-slim Gold Laser Progress Beam at the Top */}
      <div className="fixed top-0 left-0 right-0 h-[2px] z-50 pointer-events-none bg-white/5">
        <motion.div
          className="h-full bg-gradient-to-r from-[#c5a059] via-[#dfc59f] to-[#c5a059] shadow-[0_0_10px_#c5a059]"
          style={{ scaleX, transformOrigin: '0%' }}
        />
      </div>

      {/* 2. Floating Luxury Side Chapter Navigator (Desktop) */}
      <div
        id="scroll-chapter-nav"
        className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-end space-y-4 pointer-events-auto"
      >
        <div className="bg-[#0a0a0a]/80 backdrop-blur-xl border border-white/10 p-3 rounded-none shadow-2xl flex flex-col space-y-2">
          <div className="flex items-center space-x-1.5 pb-2 mb-1 border-b border-white/10 text-[9px] font-mono tracking-widest text-[#c5a059] uppercase px-1">
            <Compass className="w-3 h-3 animate-spin" style={{ animationDuration: '20s' }} />
            <span>{scrollPct}% ESTATE</span>
          </div>

          {CHAPTERS.map((ch, idx) => {
            const isActive = idx === activeChapterIndex;
            return (
              <button
                key={ch.id}
                onClick={() => scrollToChapter(ch.targetId)}
                data-cursor="GOTO"
                className="group relative flex items-center justify-end space-x-3 py-1 px-1 focus:outline-none transition-all duration-300"
              >
                {/* Floating Chapter Label on Hover or when Active */}
                <span
                  className={`text-[10px] font-sans tracking-[0.15em] uppercase whitespace-nowrap transition-all duration-300 ${
                    isActive
                      ? 'opacity-100 text-[#c5a059] font-medium translate-x-0'
                      : 'opacity-0 group-hover:opacity-100 text-[#f5f2ed] -translate-x-1 group-hover:translate-x-0'
                  }`}
                >
                  {ch.num} · {ch.name}
                </span>

                {/* Chapter Dot / Indicator */}
                <div
                  className={`h-1.5 transition-all duration-300 ${
                    isActive
                      ? 'w-6 bg-[#c5a059] shadow-[0_0_8px_#c5a059]'
                      : 'w-2 bg-white/30 group-hover:w-4 group-hover:bg-white/70'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Bottom-Left Telemetry & Scroll Status HUD */}
      <div className="fixed bottom-6 left-6 sm:left-10 z-40 hidden md:flex items-center space-x-3 pointer-events-none">
        <div className="flex items-center space-x-2 bg-[#0a0a0a]/85 backdrop-blur-md border border-white/10 px-3.5 py-1.5 text-[9px] font-mono tracking-widest text-[#f5f2ed]">
          <div className="w-1.5 h-1.5 rounded-full bg-[#c5a059] animate-ping" />
          <span className="text-[#c5a059] uppercase">{CHAPTERS[activeChapterIndex]?.name}</span>
          <span className="opacity-40">|</span>
          <span className="opacity-70">CHAPTER {CHAPTERS[activeChapterIndex]?.num} OF 09</span>
        </div>
      </div>
    </>
  );
};
