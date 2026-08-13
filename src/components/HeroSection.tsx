import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Sparkles, Calendar, ChevronRight, Compass, ShieldCheck } from 'lucide-react';
import { RESORT_METRICS, RESORT_VILLAS } from '../data/resortData';

interface HeroSectionProps {
  onOpenBooking: () => void;
  onExploreTour: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenBooking, onExploreTour }) => {
  const [selectedVilla, setSelectedVilla] = useState(RESORT_VILLAS[1].id);
  const [guestCount, setGuestCount] = useState(2);
  const [checkIn, setCheckIn] = useState('2026-10-14');
  const [checkOut, setCheckOut] = useState('2026-10-21');

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen w-full bg-[#0a0a0a] flex flex-col justify-between pt-28 pb-16 px-6 sm:px-12 overflow-hidden"
    >
      {/* Background Cinematic Visual with Parallax Transform */}
      <motion.div className="absolute inset-0 z-0" style={{ y: bgY }}>
        <img
          src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=2400&q=90"
          alt="KAVYA luxury open-air ocean pavilion at twilight"
          className="w-full h-full object-cover object-center scale-110 opacity-70"
          loading="eager"
          referrerPolicy="no-referrer"
        />
        {/* Cinematic Vignette & Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-[#0a0a0a]/70" />
      </motion.div>

      {/* Top Accolade Bar */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative z-10 max-w-7xl mx-auto w-full flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6"
      >
        <div className="flex items-center space-x-3 text-[11px] tracking-[0.25em] text-[#c5a059] uppercase font-sans">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{RESORT_METRICS.subname}</span>
          <span className="text-white/20">|</span>
          <span className="text-[#f5f2ed] opacity-60 hidden sm:inline">{RESORT_METRICS.location}</span>
        </div>

        <div className="flex items-center space-x-6 text-[10px] tracking-[0.2em] uppercase opacity-70 font-sans">
          <div className="flex items-center space-x-1.5 text-[#c5a059]">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Michelin Key Distinction</span>
          </div>
          <span className="text-white/20 hidden md:inline">·</span>
          <div className="hidden md:flex items-center space-x-1.5 opacity-80">
            <span>{RESORT_METRICS.temperature}</span>
          </div>
        </div>
      </motion.div>

      {/* Center Cinematic Main Titles with Motion Split Reveal */}
      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-10 max-w-5xl mx-auto w-full my-auto text-center py-12 sm:py-16"
      >
        <div className="flex flex-col items-center gap-4 mb-6 sm:mb-8">
          <motion.span
            initial={{ opacity: 0, letterSpacing: '0.2em' }}
            animate={{ opacity: 1, letterSpacing: '0.5em' }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="text-[#c5a059] text-xs uppercase"
          >
            Beyond the Horizon
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-[56px] sm:text-[84px] md:text-[104px] lg:text-[116px] leading-[0.9] tracking-tighter text-[#f5f2ed] drop-shadow-2xl"
          >
            ESCAPE<br />
            <span className="italic font-normal text-[#dfc59f]">ORDINARY.</span>
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 0.85, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="max-w-2xl mx-auto font-light text-base sm:text-lg md:text-xl text-[#f5f2ed] leading-relaxed mb-10 sm:mb-12"
        >
          Where nature, luxury and unforgettable experiences become one. Kavya is a sanctuary designed for those who seek the profound beauty of silence and the exquisite comfort of refined design.
        </motion.p>

        {/* Primary Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
        >
          <button
            id="hero-explore-cta"
            data-cursor="TOUR"
            onClick={onExploreTour}
            className="w-full sm:w-auto bg-[#f5f2ed] text-black px-10 py-5 text-xs uppercase tracking-[0.2em] font-semibold hover:bg-white transition-all duration-300 shadow-2xl flex items-center justify-center space-x-3 group hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Explore the Resort</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            id="hero-book-cta"
            data-cursor="RESERVE"
            onClick={onOpenBooking}
            className="w-full sm:w-auto border border-white/20 hover:border-[#c5a059]/60 px-10 py-5 text-xs uppercase tracking-[0.2em] hover:bg-white/5 text-[#f5f2ed] transition-all duration-300 flex items-center justify-center space-x-3 group hover:scale-[1.02] active:scale-[0.98]"
          >
            <Calendar className="w-4 h-4 text-[#c5a059]" />
            <span>Virtual Tour & Booking</span>
          </button>
        </motion.div>
      </motion.div>

      {/* Floating Availability Search Console */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.9 }}
        className="relative z-10 max-w-6xl mx-auto w-full"
      >
        <div className="bg-[#111111]/90 backdrop-blur-xl border border-white/10 p-5 sm:p-7 shadow-2xl transition-all duration-500 hover:border-[#c5a059]/40">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-center">
            {/* Dates Selection */}
            <div className="flex flex-col border-b sm:border-b-0 sm:border-r border-white/10 pb-3 sm:pb-0 sm:pr-4">
              <span className="text-[9px] uppercase tracking-widest text-[#c5a059] font-sans mb-1.5 opacity-90">
                Dates of Sanctuary
              </span>
              <div className="flex items-center space-x-2 text-xs text-[#f5f2ed]">
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="bg-transparent text-[#f5f2ed] text-xs focus:outline-none cursor-pointer"
                />
                <span className="text-white/40">→</span>
                <input
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="bg-transparent text-[#f5f2ed] text-xs focus:outline-none cursor-pointer"
                />
              </div>
            </div>

            {/* Villa Selection */}
            <div className="flex flex-col border-b sm:border-b-0 lg:border-r border-white/10 pb-3 sm:pb-0 sm:pr-4">
              <span className="text-[9px] uppercase tracking-widest text-[#c5a059] font-sans mb-1.5 opacity-90">
                Sanctuary Collection
              </span>
              <select
                value={selectedVilla}
                onChange={(e) => setSelectedVilla(e.target.value)}
                className="bg-transparent text-xs text-[#f5f2ed] font-serif focus:outline-none cursor-pointer"
              >
                {RESORT_VILLAS.map((villa) => (
                  <option key={villa.id} value={villa.id} className="bg-[#111111] text-[#f5f2ed]">
                    {villa.name} (from ${villa.startingRate.toLocaleString()})
                  </option>
                ))}
              </select>
            </div>

            {/* Guests Selection */}
            <div className="flex flex-col border-b sm:border-b-0 lg:border-r border-white/10 pb-3 sm:pb-0 sm:pr-4">
              <span className="text-[9px] uppercase tracking-widest text-[#c5a059] font-sans mb-1.5 opacity-90">
                Travel Party
              </span>
              <div className="flex items-center justify-between text-xs text-[#f5f2ed]">
                <span className="opacity-90">{guestCount} Guests · Bespoke Concierge</span>
                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={() => setGuestCount(Math.max(1, guestCount - 1))}
                    className="w-5 h-5 flex items-center justify-center border border-white/20 hover:border-[#c5a059] text-xs transition-colors"
                  >
                    -
                  </button>
                  <button
                    type="button"
                    onClick={() => setGuestCount(Math.min(12, guestCount + 1))}
                    className="w-5 h-5 flex items-center justify-center border border-white/20 hover:border-[#c5a059] text-xs transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Inquire Button */}
            <div className="pt-2 sm:pt-0">
              <button
                onClick={onOpenBooking}
                data-cursor="CHECK"
                className="w-full py-3.5 border border-[#c5a059]/50 text-[#c5a059] hover:bg-[#c5a059] hover:text-black font-sans text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center space-x-2 active:scale-[0.98]"
              >
                <span>Check Availability</span>
              </button>
            </div>
          </div>
        </div>

        {/* Scroll down prompt with animated motion */}
        <div className="mt-8 text-center flex flex-col items-center justify-center space-y-2">
          <span className="text-[10px] tracking-[0.3em] uppercase opacity-40">
            SCROLL TO TRAVEL THROUGH THE ESTATE
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-px h-8 bg-gradient-to-b from-[#c5a059] to-transparent"
          />
        </div>
      </motion.div>
    </section>
  );
};
