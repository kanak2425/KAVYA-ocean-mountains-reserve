import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Maximize2, Users, Waves, ChevronRight, Eye, BedDouble } from 'lucide-react';
import { RESORT_VILLAS } from '../data/resortData';
import { Villa } from '../types';

interface RoomsAndVillasProps {
  onSelectVillaForBooking: (villaId: string) => void;
  onOpenVillaDetails: (villa: Villa) => void;
}

export const RoomsAndVillas: React.FC<RoomsAndVillasProps> = ({
  onSelectVillaForBooking,
  onOpenVillaDetails,
}) => {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [hoveredVilla, setHoveredVilla] = useState<string | null>(null);

  const categories = ['All', 'Ocean', 'Garden', 'Overwater', 'Estate'];

  const filteredVillas = activeFilter === 'All'
    ? RESORT_VILLAS
    : RESORT_VILLAS.filter((v) => v.category === activeFilter);

  return (
    <section
      id="villas"
      className="relative w-full bg-[#0a0a0a] text-[#f5f2ed] py-28 sm:py-36 px-6 sm:px-12 border-t border-white/10"
      aria-label="Rooms & Private Sanctuaries"
    >
      <div className="max-w-7xl mx-auto">
        {/* Magazine Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8 border-b border-white/10 pb-8"
        >
          <div>
            <div className="inline-flex items-center space-x-2 text-xs tracking-[0.4em] text-[#c5a059] uppercase mb-4 font-sans">
              <Sparkles className="w-3.5 h-3.5" />
              <span>THE SANCTUARY COLLECTION</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl font-light text-[#f5f2ed] leading-[1.02] tracking-tight">
              PRIVATE RESIDENCES & <br />
              <span className="italic text-[#dfc59f]">CLIFFSIDE VILLAS.</span>
            </h2>
          </div>

          {/* Category Filter Chips with Animated Layout Indicator */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const isSelected = activeFilter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  data-cursor="FILTER"
                  className={`relative px-5 py-2.5 text-[11px] tracking-[0.2em] uppercase font-sans transition-all duration-300 ${
                    isSelected
                      ? 'text-black font-semibold shadow-lg'
                      : 'bg-[#111111] text-[#f5f2ed] opacity-70 hover:opacity-100 hover:bg-[#161616] border border-white/10'
                  }`}
                >
                  {isSelected && (
                    <motion.div
                      layoutId="villaCategoryTabIndicator"
                      className="absolute inset-0 bg-[#c5a059] border border-[#c5a059]"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Magazine Editorial Layout - Alternating Large Feature Spreads */}
        <div className="space-y-24 sm:space-y-32">
          <AnimatePresence mode="popLayout">
            {filteredVillas.map((villa, index) => {
              const isEven = index % 2 === 0;

              return (
                <motion.article
                  key={villa.id}
                  layout
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  onMouseEnter={() => setHoveredVilla(villa.id)}
                  onMouseLeave={() => setHoveredVilla(null)}
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center group transition-all duration-700`}
                >
                  {/* Large Editorial Visual Container */}
                  <div
                    className={`lg:col-span-7 relative overflow-hidden shadow-2xl border border-white/10 ${
                      isEven ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="relative h-[420px] sm:h-[540px] md:h-[600px] w-full overflow-hidden">
                      <img
                        src={villa.heroImage}
                        alt={villa.name}
                        className="w-full h-full object-cover object-center transform transition-transform duration-1000 ease-out group-hover:scale-105 opacity-90"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />

                      {/* Subtle Gradient & Vignette */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/90 via-transparent to-transparent opacity-70 group-hover:opacity-40 transition-opacity duration-500" />

                      {/* Badge Category */}
                      <div className="absolute top-6 left-6 px-3 py-1.5 bg-[#0a0a0a]/90 backdrop-blur-md border border-[#c5a059]/40 text-[#c5a059] text-[10px] font-mono tracking-widest uppercase">
                        {villa.category} Collection
                      </div>

                      {/* Hover Floating Action: "Explore Villa" */}
                      <div className="absolute inset-0 flex items-center justify-center p-6 bg-[#0a0a0a]/50 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        <div className="flex flex-col sm:flex-row items-center gap-3">
                          <button
                            onClick={() => onOpenVillaDetails(villa)}
                            data-cursor="SPECS"
                            className="px-6 py-3.5 bg-[#f5f2ed] text-black font-sans text-xs font-semibold tracking-[0.2em] uppercase hover:bg-white transition-all flex items-center space-x-2 shadow-2xl active:scale-[0.98]"
                          >
                            <Eye className="w-4 h-4" />
                            <span>Explore Architecture</span>
                          </button>
                          <button
                            onClick={() => onSelectVillaForBooking(villa.id)}
                            data-cursor="RESERVE"
                            className="px-6 py-3.5 border border-[#c5a059] bg-[#c5a059] text-black font-sans text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#dfc59f] transition-all flex items-center space-x-2 shadow-2xl active:scale-[0.98]"
                          >
                            <span>Reserve Sanctuary</span>
                          </button>
                        </div>
                      </div>

                      {/* Bottom Specs Bar on Image */}
                      <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-xs text-[#f5f2ed] pointer-events-none">
                        <span className="font-mono text-[11px] text-[#c5a059]">
                          {villa.sqm} m² · {villa.sqft} sq ft
                        </span>
                        <span className="font-serif italic text-sm opacity-80">
                          {villa.poolLength}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Editorial Content Container */}
                  <div
                    className={`lg:col-span-5 space-y-6 ${
                      isEven ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="space-y-2">
                      <span className="text-[10px] font-mono tracking-[0.3em] text-[#c5a059] uppercase">
                        SANCTUARY NO. 0{index + 1}
                      </span>
                      <h3 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-[#f5f2ed] leading-tight">
                        {villa.name}
                      </h3>
                      <p className="font-serif italic text-base sm:text-lg text-[#dfc59f]">
                        {villa.subtitle}
                      </p>
                    </div>

                    <p className="text-sm sm:text-base text-[#f5f2ed] opacity-80 font-light leading-relaxed">
                      {villa.description}
                    </p>

                    {/* Architectural Specs List */}
                    <div className="grid grid-cols-2 gap-4 py-4 border-y border-white/10 text-xs">
                      <div className="flex items-center space-x-2 text-[#f5f2ed] opacity-80">
                        <BedDouble className="w-4 h-4 text-[#c5a059]" />
                        <span>{villa.bedrooms} Master Suites</span>
                      </div>
                      <div className="flex items-center space-x-2 text-[#f5f2ed] opacity-80">
                        <Users className="w-4 h-4 text-[#c5a059]" />
                        <span>Up to {villa.maxGuests} Guests</span>
                      </div>
                      <div className="flex items-center space-x-2 text-[#f5f2ed] opacity-80">
                        <Waves className="w-4 h-4 text-[#c5a059]" />
                        <span>{villa.view}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-[#f5f2ed] opacity-80">
                        <Maximize2 className="w-4 h-4 text-[#c5a059]" />
                        <span>Private Butler 24/7</span>
                      </div>
                    </div>

                    {/* Pricing & Dual Action */}
                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <div>
                        <span className="text-[9px] uppercase tracking-widest opacity-50 block text-[#c5a059]">
                          Exclusive Sanctuary Rate
                        </span>
                        <div className="flex items-baseline space-x-1">
                          <span className="text-2xl sm:text-3xl font-serif text-[#f5f2ed]">
                            ${villa.startingRate.toLocaleString()}
                          </span>
                          <span className="text-xs font-mono opacity-60">/ night</span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-3">
                        <button
                          onClick={() => onOpenVillaDetails(villa)}
                          data-cursor="SPECS"
                          className="px-5 py-3 border border-white/20 hover:border-[#c5a059] text-[#f5f2ed] text-xs uppercase tracking-[0.15em] transition-colors flex items-center space-x-1.5"
                        >
                          <span>Details</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => onSelectVillaForBooking(villa.id)}
                          data-cursor="RESERVE"
                          className="px-6 py-3 border border-[#c5a059]/50 text-[#c5a059] hover:bg-[#c5a059] hover:text-black text-xs font-semibold uppercase tracking-[0.2em] transition-all shadow-md active:scale-[0.98]"
                        >
                          Reserve
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
