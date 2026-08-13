import React, { useState } from 'react';
import { X, Sparkles, BedDouble, Users, Waves, Maximize2, ShieldCheck, ChevronLeft, ChevronRight } from 'lucide-react';
import { Villa } from '../types';

interface VillaDetailModalProps {
  villa: Villa | null;
  onClose: () => void;
  onBookVilla: (villaId: string) => void;
}

export const VillaDetailModal: React.FC<VillaDetailModalProps> = ({
  villa,
  onClose,
  onBookVilla,
}) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  if (!villa) return null;

  const currentImg = villa.gallery[activeImageIndex] || villa.heroImage;

  return (
    <div
      id="villa-detail-modal"
      className="fixed inset-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-8 overflow-y-auto animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-[#111111] border border-[#c5a059]/40 text-[#f5f2ed] shadow-2xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 sm:p-8 border-b border-white/10 bg-[#161616]">
          <div>
            <span className="text-[10px] font-mono tracking-[0.3em] text-[#c5a059] uppercase block">
              ARCHITECTURAL SANCTUARY DOSSIER · {villa.category}
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl text-[#f5f2ed] mt-1">
              {villa.name}
            </h3>
          </div>

          <button
            onClick={onClose}
            aria-label="Close villa details"
            className="p-2 border border-white/20 hover:border-[#c5a059] text-[#f5f2ed] hover:text-[#c5a059] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-8 max-h-[80vh] overflow-y-auto">
          
          {/* Main Gallery Showcase */}
          <div className="relative h-[360px] sm:h-[480px] w-full overflow-hidden border border-white/10">
            <img
              src={currentImg}
              alt={villa.name}
              className="w-full h-full object-cover object-center transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

            {/* Gallery Navigation Buttons */}
            {villa.gallery.length > 1 && (
              <div className="absolute bottom-6 right-6 flex items-center space-x-2 z-10">
                <button
                  onClick={() =>
                    setActiveImageIndex((prev) => (prev > 0 ? prev - 1 : villa.gallery.length - 1))
                  }
                  className="p-2.5 bg-[#0a0a0a]/80 border border-white/20 hover:border-[#c5a059] text-[#f5f2ed]"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-mono px-2 bg-[#0a0a0a]/80 py-1.5 border border-white/10 text-[#c5a059]">
                  0{activeImageIndex + 1} / 0{villa.gallery.length}
                </span>
                <button
                  onClick={() =>
                    setActiveImageIndex((prev) => (prev < villa.gallery.length - 1 ? prev + 1 : 0))
                  }
                  className="p-2.5 bg-[#0a0a0a]/80 border border-white/20 hover:border-[#c5a059] text-[#f5f2ed]"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Quick Specifications Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-[#161616] border border-white/10">
            <div>
              <span className="text-[9px] uppercase tracking-widest opacity-50 block">Dimensions</span>
              <span className="font-mono text-sm text-[#f5f2ed]">{villa.sqm} m² ({villa.sqft} sq ft)</span>
            </div>
            <div>
              <span className="text-[9px] uppercase tracking-widest opacity-50 block">Accommodates</span>
              <span className="font-mono text-sm text-[#f5f2ed]">{villa.maxGuests} Guests · {villa.bedrooms} Suites</span>
            </div>
            <div>
              <span className="text-[9px] uppercase tracking-widest opacity-50 block">Pool Architecture</span>
              <span className="font-mono text-sm text-[#c5a059]">{villa.poolLength}</span>
            </div>
            <div>
              <span className="text-[9px] uppercase tracking-widest opacity-50 block">Horizon Exposure</span>
              <span className="font-mono text-sm text-[#f5f2ed]">{villa.view}</span>
            </div>
          </div>

          {/* Architectural Narrative & Floorplan Notes */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-4">
              <h4 className="text-[10px] font-mono tracking-widest text-[#c5a059] uppercase">
                SANCTUARY PHILOSOPHY & LIVING SPACE
              </h4>
              <p className="text-sm text-[#f5f2ed] opacity-85 font-light leading-relaxed">
                {villa.description}
              </p>

              <div className="pt-4 border-t border-white/10">
                <h5 className="text-[10px] font-mono tracking-widest text-[#c5a059] uppercase mb-2">
                  CURATED INCLUSIONS & AMENITIES
                </h5>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs opacity-80">
                  {villa.features.map((feat, i) => (
                    <li key={i} className="flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 bg-[#c5a059] rounded-full" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#161616] p-6 border border-white/10 space-y-4">
              <h4 className="text-[10px] font-mono tracking-widest text-[#c5a059] uppercase">
                ARCHITECTURAL ENGINEERING
              </h4>
              <div className="space-y-2 text-xs opacity-80 font-light">
                {villa.architecturalHighlights.map((hl, i) => (
                  <p key={i} className="border-l border-[#c5a059] pl-3 py-0.5">
                    {hl}
                  </p>
                ))}
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-col justify-between space-y-4">
                <div>
                  <span className="text-[9px] uppercase tracking-widest opacity-50 block">Nightly Sanctuary Rate</span>
                  <span className="text-2xl font-serif text-[#c5a059]">${villa.startingRate.toLocaleString()} USD</span>
                </div>

                <button
                  onClick={() => {
                    onClose();
                    onBookVilla(villa.id);
                  }}
                  className="w-full py-3.5 bg-[#c5a059] hover:bg-[#dfc59f] text-black font-sans text-xs font-semibold tracking-[0.2em] uppercase transition-all"
                >
                  Reserve {villa.name}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
