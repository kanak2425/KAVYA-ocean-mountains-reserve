import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { Sparkles, ChevronLeft, ChevronRight, Clock, MapPin, Quote } from 'lucide-react';
import { RESORT_EXPERIENCES } from '../data/resortData';

export const Experiences: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -450, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 450, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="experiences"
      className="relative w-full bg-[#0a0a0a] text-[#f5f2ed] py-28 sm:py-36 border-t border-white/10 overflow-hidden"
      aria-label="Resort Curated Experiences"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8"
        >
          <div>
            <div className="inline-flex items-center space-x-2 text-xs tracking-[0.4em] text-[#c5a059] uppercase mb-4 font-sans">
              <Sparkles className="w-3.5 h-3.5" />
              <span>CURATED PENINSULAR ENCOUNTERS</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl font-light text-[#f5f2ed] leading-[1.02] tracking-tight">
              MORE THAN <br />
              <span className="italic text-[#dfc59f]">A STAY.</span>
            </h2>
          </div>

          <div className="flex items-center space-x-4">
            <p className="text-xs sm:text-sm text-[#f5f2ed] opacity-60 max-w-xs text-right hidden lg:block">
              Bespoke itineraries tailored exclusively to your rhythm by your private estate naturalist.
            </p>
            {/* Scroll Navigation Arrows */}
            <div className="flex items-center space-x-2">
              <button
                onClick={scrollLeft}
                aria-label="Scroll experiences left"
                data-cursor="PREV"
                className="w-12 h-12 flex items-center justify-center border border-white/20 hover:border-[#c5a059] text-[#f5f2ed] hover:text-[#c5a059] transition-colors active:scale-95"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={scrollRight}
                aria-label="Scroll experiences right"
                data-cursor="NEXT"
                className="w-12 h-12 flex items-center justify-center border border-white/20 hover:border-[#c5a059] text-[#f5f2ed] hover:text-[#c5a059] transition-colors active:scale-95"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Horizontal Cinematic Carousel Film Strip with Motion */}
      <div
        ref={scrollContainerRef}
        data-cursor="DRAG"
        className="w-full overflow-x-auto flex space-x-6 sm:space-x-8 px-6 sm:px-12 pb-8 scrollbar-none snap-x snap-mandatory select-none cursor-grab active:cursor-grabbing"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {RESORT_EXPERIENCES.map((exp, idx) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: idx * 0.1 }}
            className="flex-shrink-0 w-[88vw] sm:w-[520px] md:w-[600px] bg-[#111111] border border-white/10 group overflow-hidden shadow-2xl snap-start flex flex-col justify-between hover:border-[#c5a059]/40 transition-colors"
          >
            {/* Hero Image with Zoom and Category Badge */}
            <div className="relative h-[320px] sm:h-[380px] w-full overflow-hidden">
              <img
                src={exp.imageUrl}
                alt={exp.title}
                className="w-full h-full object-cover object-center transform transition-transform duration-1000 group-hover:scale-105 opacity-90"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-black/40" />

              {/* Category Pill */}
              <div className="absolute top-5 left-5 px-3 py-1.5 bg-[#0a0a0a]/85 backdrop-blur-md border border-[#c5a059]/40 text-[#c5a059] text-[10px] font-mono tracking-widest uppercase">
                {exp.category}
              </div>

              {/* Time & Duration on image */}
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-[#f5f2ed] opacity-90 font-mono">
                <div className="flex items-center space-x-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#c5a059]" />
                  <span>{exp.timeSlot}</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#c5a059]" />
                  <span>{exp.location}</span>
                </div>
              </div>
            </div>

            {/* Content Area */}
            <div className="p-6 sm:p-8 space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <h3 className="font-serif text-2xl sm:text-3xl font-light text-[#f5f2ed] group-hover:text-[#c5a059] transition-colors">
                  {exp.title}
                </h3>
                <p className="font-serif italic text-sm sm:text-base text-[#dfc59f]">
                  {exp.tagline}
                </p>
                <p className="text-xs sm:text-sm text-[#f5f2ed] opacity-75 font-light leading-relaxed pt-2">
                  {exp.description}
                </p>
              </div>

              {/* Optional Quote / Accolade */}
              {exp.quote && (
                <div className="mt-4 pt-4 border-t border-white/10 flex items-start space-x-2">
                  <Quote className="w-4 h-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs italic text-[#f5f2ed] opacity-80 font-serif">
                      “{exp.quote.text}”
                    </p>
                    <span className="text-[10px] font-mono tracking-wider text-[#c5a059] uppercase block mt-1">
                      — {exp.quote.source}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
