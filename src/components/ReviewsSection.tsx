import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Star, ChevronLeft, ChevronRight, Award, Quote } from 'lucide-react';
import { RESORT_REVIEWS } from '../data/resortData';

export const ReviewsSection: React.FC = () => {
  const [activeReviewIndex, setActiveReviewIndex] = useState(0);
  const activeReview = RESORT_REVIEWS[activeReviewIndex];

  return (
    <section
      id="reviews"
      className="relative w-full min-h-screen bg-[#0a0a0a] text-[#f5f2ed] flex flex-col justify-between py-24 sm:py-32 px-6 sm:px-12 overflow-hidden border-t border-white/10"
      aria-label="Guest Memoirs & Critical Acclaim"
    >
      {/* Background Full-bleed Resort Visual Crossfader */}
      <div className="absolute inset-0 z-0">
        {RESORT_REVIEWS.map((rev, idx) => (
          <div
            key={rev.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === activeReviewIndex ? 'opacity-30 scale-100' : 'opacity-0 scale-105 pointer-events-none'
            }`}
          >
            <img
              src={rev.backgroundImage}
              alt="Guest luxury resort atmosphere"
              className="w-full h-full object-cover object-center"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </div>
        ))}
        {/* Deep Atmospheric Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/80 to-[#0a0a0a]/90" />
      </div>

      {/* Top Header */}
      <div className="relative z-10 max-w-7xl mx-auto w-full flex items-center justify-between">
        <div className="inline-flex items-center space-x-2 text-xs tracking-[0.4em] text-[#c5a059] uppercase font-sans">
          <Sparkles className="w-3.5 h-3.5" />
          <span>GUEST CHRONICLES & CRITICAL ACCLAIM</span>
        </div>

        {activeReview.featuredPublication && (
          <div className="hidden sm:flex items-center space-x-2 px-3 py-1.5 bg-[#111111]/90 border border-[#c5a059]/40 text-[#c5a059] text-[10px] tracking-widest uppercase font-mono backdrop-blur-md">
            <Award className="w-3 h-3" />
            <span>{activeReview.featuredPublication}</span>
          </div>
        )}
      </div>

      {/* Center Grand Editorial Memoir with AnimatePresence */}
      <div className="relative z-10 max-w-4xl mx-auto w-full text-center my-auto py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeReview.id}
            initial={{ opacity: 0, y: 25, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            {/* Stars */}
            <div className="flex items-center justify-center space-x-1.5 mb-8">
              {[...Array(activeReview.rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#c5a059] text-[#c5a059]" />
              ))}
            </div>

            {/* The Quote */}
            <blockquote className="font-serif text-2xl sm:text-4xl md:text-5xl lg:text-6xl text-[#f5f2ed] font-light leading-snug tracking-tight mb-10">
              “{activeReview.quote}”
            </blockquote>

            {/* Attribution */}
            <div className="space-y-2">
              <cite className="not-italic font-serif text-base sm:text-lg tracking-[0.2em] text-[#c5a059] uppercase block">
                — {activeReview.author}
              </cite>
              <p className="text-xs text-[#f5f2ed] opacity-70 font-mono tracking-wider uppercase">
                {activeReview.title} · {activeReview.location}
              </p>
              <span className="text-[10px] opacity-40 font-mono block">
                Resided in {activeReview.villaStayed} · {activeReview.stayDate}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Switcher Controls */}
      <div className="relative z-10 max-w-7xl mx-auto w-full flex items-center justify-between border-t border-white/10 pt-6">
        <div className="flex items-center space-x-3">
          {RESORT_REVIEWS.map((rev, idx) => (
            <button
              key={rev.id}
              onClick={() => setActiveReviewIndex(idx)}
              aria-label={`View review by ${rev.author}`}
              data-cursor="MEMOIR"
              className={`h-1.5 transition-all duration-300 rounded-none ${
                idx === activeReviewIndex ? 'w-12 bg-[#c5a059]' : 'w-4 bg-white/20 hover:bg-white/50'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() =>
              setActiveReviewIndex((prev) => (prev > 0 ? prev - 1 : RESORT_REVIEWS.length - 1))
            }
            aria-label="Previous review"
            data-cursor="PREV"
            className="p-3 border border-white/20 hover:border-[#c5a059] text-[#f5f2ed] hover:text-[#c5a059] transition-colors active:scale-95"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() =>
              setActiveReviewIndex((prev) => (prev < RESORT_REVIEWS.length - 1 ? prev + 1 : 0))
            }
            aria-label="Next review"
            data-cursor="NEXT"
            className="p-3 border border-white/20 hover:border-[#c5a059] text-[#f5f2ed] hover:text-[#c5a059] transition-colors active:scale-95"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
