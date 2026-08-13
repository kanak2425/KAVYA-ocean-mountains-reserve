import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Sparkles, Utensils, Waves, Flower2, Home } from 'lucide-react';
import { RESORT_METRICS } from '../data/resortData';

export const ResortIntroduction: React.FC = () => {
  const introRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: introRef,
    offset: ['start end', 'end start'],
  });

  const mainImgY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);
  const insetImgY = useTransform(scrollYProgress, [0, 1], ['25%', '-25%']);
  const watermarkX = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

  const pillars = [
    {
      icon: Home,
      title: 'Private Villas',
      subtitle: '28 secluded cliffside & garden pavilions',
      detail: 'Crafted from volcanic stone and reclaimed teak, with zero visual encroachment.',
    },
    {
      icon: Utensils,
      title: 'Fine Dining',
      subtitle: 'Three Michelin Stars & open-hearth culinary theatre',
      detail: 'Hyper-local foraging from private organic gardens and deep-sea currents.',
    },
    {
      icon: Waves,
      title: 'Infinity Pool',
      subtitle: 'Three-tiered geothermal saltwater horizon',
      detail: 'Submerged daybeds and cantilevered glass rims extending into the Pacific.',
    },
    {
      icon: Flower2,
      title: 'Wellness Spa',
      subtitle: 'Subterranean hydrotherapy & ancient rituals',
      detail: 'Volcanic thermal caverns, ice grottos, and Tibetan singing bowl sound baths.',
    },
  ];

  return (
    <section
      id="introduction"
      ref={introRef}
      className="relative w-full bg-[#0a0a0a] text-[#f5f2ed] py-24 sm:py-36 px-6 sm:px-12 overflow-hidden border-t border-white/10"
      aria-label="Resort Introduction"
    >
      {/* Subtle architectural background watermark with motion */}
      <motion.div
        style={{ x: watermarkX }}
        className="absolute right-0 top-1/2 -translate-y-1/2 select-none pointer-events-none opacity-[0.025] text-[22vw] font-serif leading-none font-light tracking-tighter text-white"
      >
        KAVYA
      </motion.div>

      <div className="max-w-7xl mx-auto">
        {/* Editorial Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-24 gap-8"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center space-x-2 text-xs tracking-[0.4em] text-[#c5a059] uppercase mb-4 font-sans">
              <Sparkles className="w-3.5 h-3.5" />
              <span>THE PHILOSOPHY & HERITAGE</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-[#f5f2ed] leading-[1.05] tracking-tight">
              A PLACE BEYOND <br />
              <span className="italic text-[#dfc59f]">EXPECTATION.</span>
            </h2>
          </div>

          <div className="md:max-w-xs text-right hidden md:block">
            <p className="text-[11px] font-mono tracking-[0.2em] text-[#c5a059] uppercase">
              {RESORT_METRICS.acreage}
            </p>
            <p className="text-xs text-[#f5f2ed] opacity-50 mt-1">
              Guanacaste Peninsula · Costa Rica
            </p>
          </div>
        </motion.div>

        {/* Editorial Asymmetric Story Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Storytelling Narrative & Pillars */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9 }}
            className="lg:col-span-6 space-y-8"
          >
            <div className="space-y-6 text-[#f5f2ed] opacity-80 text-base sm:text-lg leading-relaxed font-light">
              <p className="text-xl sm:text-2xl text-[#f5f2ed] opacity-100 font-normal leading-relaxed font-serif">
                Conceived as a dialogue between untamed wild nature and uncompromising architectural restraint, KAVYA rests on a private 450-acre peninsula where prehistoric rainforest meets the Pacific Ocean.
              </p>
              <p>
                Every villa is oriented according to the solar arc and prevailing trade winds, allowing the structures to breathe passively without mechanical intrusion. Here, the boundaries between the indoors and the wild world dissolve into open-air living.
              </p>
              <blockquote className="text-sm tracking-wide opacity-90 italic border-l-2 border-[#c5a059] pl-4 my-6">
                “We did not build upon the land. We hollowed spaces within the jungle and cliffs so the ocean could inhabit every room.”
                <span className="block mt-2 not-italic text-xs font-mono uppercase text-[#c5a059]">
                  — Mateo Salazar, Lead Architect
                </span>
              </blockquote>
            </div>

            {/* 4 Pillars with Staggered Motion */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8 border-t border-white/10">
              {pillars.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: idx * 0.1 }}
                    className="space-y-2 group p-3 rounded-none hover:bg-white/[0.02] transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="p-2.5 rounded-none bg-[#111111] text-[#c5a059] border border-white/10 group-hover:border-[#c5a059]/60 group-hover:scale-110 transition-all duration-300">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="font-serif text-lg text-[#f5f2ed] tracking-wide group-hover:text-[#c5a059] transition-colors">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-xs text-[#c5a059] font-medium tracking-wide">
                      {item.subtitle}
                    </p>
                    <p className="text-xs text-[#f5f2ed] opacity-60 font-light leading-relaxed">
                      {item.detail}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column: Parallax Large Editorial Imagery with Inset Detail */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1 }}
              className="relative z-10 overflow-hidden shadow-2xl group border border-white/10"
            >
              <motion.div style={{ y: mainImgY }} className="h-[520px] sm:h-[620px] w-full scale-110">
                <img
                  src="https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1600&q=85"
                  alt="Architectural water courtyard at KAVYA resort"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-1000 ease-out"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-60 pointer-events-none" />
              
              {/* Floating Editorial Badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-[#0a0a0a]/90 backdrop-blur-md p-6 border border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#c5a059]">
                    ESTATE BIOSPHERE
                  </span>
                  <h4 className="font-serif text-lg sm:text-xl text-[#f5f2ed]">
                    A Protected Coastal Peninsula
                  </h4>
                </div>
                <div className="text-right">
                  <span className="text-2xl sm:text-3xl font-serif text-[#dfc59f]">92%</span>
                  <span className="block text-[9px] uppercase tracking-widest text-[#f5f2ed] opacity-50">
                    Pristine Biosphere
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Decorative Offset Inset Photo with Opposite Parallax Shift */}
            <motion.div
              style={{ y: insetImgY }}
              className="hidden sm:block absolute -top-8 -left-8 w-48 h-60 z-20 border-2 border-[#0a0a0a] shadow-2xl overflow-hidden group"
            >
              <img
                src="https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=85"
                alt="Detail of handcrafted volcanic stone villa bathtub"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
