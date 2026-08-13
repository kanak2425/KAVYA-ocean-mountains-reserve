import React, { useState } from 'react';
import { Sparkles, MapPin, Compass, Plane, Anchor, Trees, Mountain } from 'lucide-react';
import { ESTATE_POINTS, RESORT_METRICS } from '../data/resortData';
import { EstatePoint } from '../types';

export const EstateLocation: React.FC = () => {
  const [activePoint, setActivePoint] = useState<EstatePoint>(ESTATE_POINTS[1]);

  const travelConnections = [
    {
      mode: 'Private Helicopter',
      icon: Plane,
      time: '15 min',
      route: 'Liberia Intl. Airport (LIR) → Helipad Alpha',
      detail: 'Direct private transfer with expedited customs clearance on tarmac.',
    },
    {
      mode: 'Superyacht Tender',
      icon: Anchor,
      time: '25 min',
      route: 'Marina Papagayo → Private KAVYA Deepwater Jetty',
      detail: 'Cruising the volcanic coastline with champagne reception on board.',
    },
    {
      mode: 'Private Chauffeur',
      icon: Compass,
      time: '45 min',
      route: 'Guanacaste Peninsula → Estate Stone Gate',
      detail: 'Chauffeured in custom Range Rover SV with dedicated concierge.',
    },
  ];

  return (
    <section
      id="location"
      className="relative w-full bg-[#0a0a0a] text-[#f5f2ed] py-28 sm:py-36 px-6 sm:px-12 border-t border-white/10 overflow-hidden"
      aria-label="Resort Estate & Location Map"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8 border-b border-white/10 pb-8">
          <div>
            <div className="inline-flex items-center space-x-2 text-xs tracking-[0.4em] text-[#c5a059] uppercase mb-4 font-sans">
              <Sparkles className="w-3.5 h-3.5" />
              <span>THE PENINSULAR SANCTUARY</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl font-light text-[#f5f2ed] leading-[1.02] tracking-tight">
              A REMOTE ESTATE, <br />
              <span className="italic text-[#dfc59f]">EFFORTLESSLY REACHED.</span>
            </h2>
          </div>

          <div className="text-right">
            <span className="text-xs font-mono text-[#c5a059] block">
              COORDINATES: {RESORT_METRICS.coordinates}
            </span>
            <span className="text-xs text-[#f5f2ed] opacity-60 mt-1 block">
              Guanacaste Biosphere Reserve · Pacific Coast
            </span>
          </div>
        </div>

        {/* Main Grid: Stylized Interactive Architectural Map & Point Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-20">
          
          {/* Stylized Architectural Map Canvas */}
          <div className="lg:col-span-8 bg-[#111111] border border-white/10 relative rounded-none overflow-hidden shadow-2xl p-4 sm:p-8 min-h-[480px] sm:min-h-[580px] flex flex-col justify-between">
            {/* Architectural Grid & Topographic lines overlay */}
            <div
              className="absolute inset-0 opacity-10 pointer-events-none"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 50% 50%, #c5a059 1px, transparent 1px), linear-gradient(to right, #f5f2ed 1px, transparent 1px), linear-gradient(to bottom, #f5f2ed 1px, transparent 1px)',
                backgroundSize: '40px 40px, 80px 80px, 80px 80px',
              }}
            />

            {/* Stylized Peninsula Outline Illustration SVG */}
            <svg
              className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
              viewBox="0 0 1000 600"
              preserveAspectRatio="none"
            >
              {/* Coastline Contour */}
              <path
                d="M 50 300 Q 200 150 450 200 T 850 150 Q 950 280 850 450 T 450 500 Q 200 550 50 300 Z"
                fill="none"
                stroke="#c5a059"
                strokeWidth="1.5"
                strokeDasharray="6 6"
              />
              {/* Inner Topographic Ring */}
              <path
                d="M 120 320 Q 250 220 480 260 T 780 230 Q 840 330 760 420 T 450 440 Q 240 460 120 320 Z"
                fill="none"
                stroke="#f5f2ed"
                strokeWidth="0.75"
                strokeDasharray="4 4"
              />
              {/* Connecting animated path line */}
              <path
                d="M 220 468 L 380 330 L 460 288 L 500 360 L 580 210 L 740 420 L 860 168"
                fill="none"
                stroke="#c5a059"
                strokeWidth="1"
                className="animate-pulse"
              />
            </svg>

            {/* Top Map Labels */}
            <div className="relative z-10 flex items-center justify-between">
              <span className="text-[10px] font-mono tracking-[0.25em] text-[#c5a059] uppercase bg-[#0a0a0a]/90 px-3 py-1 border border-[#c5a059]/30 backdrop-blur-sm">
                PENINSULA ARCHITECTURAL TOPOLOGY
              </span>
              <div className="flex items-center space-x-4 text-[10px] font-mono text-[#f5f2ed] opacity-60">
                <span className="flex items-center space-x-1">
                  <Trees className="w-3 h-3 text-[#c5a059]" />
                  <span>450 Protected Acres</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Mountain className="w-3 h-3 text-[#c5a059]" />
                  <span>Elevation: 0 - 140m</span>
                </span>
              </div>
            </div>

            {/* Interactive Points of Interest overlay */}
            <div className="relative w-full h-[360px] sm:h-[420px] my-auto">
              {ESTATE_POINTS.map((pt) => {
                const isSelected = activePoint.id === pt.id;
                return (
                  <button
                    key={pt.id}
                    onClick={() => setActivePoint(pt)}
                    style={{ left: `${pt.coordinates.x}%`, top: `${pt.coordinates.y}%` }}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 group focus:outline-none z-20"
                    title={pt.name}
                  >
                    <div className="relative flex items-center justify-center">
                      {isSelected && (
                        <span className="w-10 h-10 rounded-full bg-[#c5a059]/30 animate-ping absolute" />
                      )}
                      <div
                        className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center border transition-all duration-300 ${
                          isSelected
                            ? 'bg-[#c5a059] text-black border-[#f5f2ed] scale-125 shadow-2xl'
                            : 'bg-[#0a0a0a]/90 text-[#c5a059] border-[#c5a059]/40 hover:border-[#c5a059] hover:scale-110'
                        }`}
                      >
                        <MapPin className="w-3.5 h-3.5" />
                      </div>
                    </div>
                    {/* Floating Label */}
                    <span
                      className={`absolute top-9 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] font-mono tracking-wider uppercase px-2 py-0.5 border backdrop-blur-md transition-all ${
                        isSelected
                          ? 'bg-[#c5a059] text-black border-[#f5f2ed] font-semibold z-30'
                          : 'bg-[#0a0a0a]/80 text-[#f5f2ed] border-white/10 group-hover:text-white'
                      }`}
                    >
                      {pt.name.split(' ')[0]} {pt.name.split(' ')[1]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Bottom Map Legend */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-white/10 text-[10px] font-mono text-[#f5f2ed] opacity-60">
              <span>SELECT ANY POINT TO VIEW ARCHITECTURAL POSITION</span>
              <span>SCALE: 1:5,000 ARCHITECTURAL CAD</span>
            </div>
          </div>

          {/* Point Inspector Sidebar */}
          <div className="lg:col-span-4 bg-[#111111] border border-white/10 p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="border-b border-white/10 pb-4 flex items-center justify-between">
              <span className="text-[10px] font-mono tracking-[0.25em] text-[#c5a059] uppercase">
                SELECTED ESTATE ZONE
              </span>
              <span className="text-xs font-mono opacity-60">
                Elev. {activePoint.elevation}
              </span>
            </div>

            <div className="relative h-48 sm:h-56 w-full overflow-hidden shadow-lg border border-white/10">
              <img
                src={activePoint.image}
                alt={activePoint.name}
                className="w-full h-full object-cover"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            </div>

            <div className="space-y-2">
              <span className="text-[10px] font-mono tracking-widest text-[#c5a059] uppercase">
                ZONE TYPE: {activePoint.type}
              </span>
              <h3 className="font-serif text-2xl font-light text-[#f5f2ed]">
                {activePoint.name}
              </h3>
              <p className="text-xs sm:text-sm text-[#f5f2ed] opacity-80 font-light leading-relaxed pt-2">
                {activePoint.description}
              </p>
            </div>
          </div>
        </div>

        {/* Global Connection Routes */}
        <div className="border-t border-white/10 pt-16">
          <div className="mb-8">
            <span className="text-[10px] font-mono tracking-[0.3em] text-[#c5a059] uppercase block">
              SEAMLESS ARRIVAL LOGISTICS
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#f5f2ed] mt-1">
              Private Arrival Logistics & Transfers
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {travelConnections.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-[#111111] border border-white/10 p-6 space-y-4 hover:border-[#c5a059]/50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="p-2.5 bg-[#161616] border border-white/10 text-[#c5a059]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono font-semibold text-[#c5a059]">
                      {item.time}
                    </span>
                  </div>

                  <h4 className="font-serif text-lg text-[#f5f2ed]">{item.mode}</h4>
                  <p className="text-xs text-[#c5a059] font-mono">{item.route}</p>
                  <p className="text-xs text-[#f5f2ed] opacity-60 font-light leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
