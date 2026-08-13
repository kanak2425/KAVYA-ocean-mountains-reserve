import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Sparkles, Calendar, Compass, ArrowUp, Mail, Phone, Shield, Award } from 'lucide-react';
import { RESORT_METRICS } from '../data/resortData';

interface FinalCtaAndFooterProps {
  onOpenBooking: () => void;
  onExploreTour: () => void;
}

export const FinalCtaAndFooter: React.FC<FinalCtaAndFooterProps> = ({
  onOpenBooking,
  onExploreTour,
}) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end end'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['-15%', '10%']);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setNewsletterEmail('');
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer ref={containerRef} className="relative w-full bg-[#0a0a0a] text-[#f5f2ed] overflow-hidden border-t border-white/10">
      
      {/* 10. FINAL CINEMATIC CTA BANNER */}
      <div className="relative min-h-[85vh] flex flex-col justify-center items-center text-center px-6 sm:px-12 py-24 sm:py-32 overflow-hidden">
        {/* Background Sunset/Night Visual with Parallax */}
        <motion.div className="absolute inset-0 z-0 scale-110" style={{ y: bgY }}>
          <img
            src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=2400&q=90"
            alt="KAVYA Peninsula Estate at starlit dusk"
            className="w-full h-full object-cover object-center opacity-70"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/70 to-[#0a0a0a]/85" />
        </motion.div>

        {/* Content Container with Motion Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-4xl mx-auto space-y-8"
        >
          <div className="inline-flex items-center space-x-2 text-xs tracking-[0.4em] text-[#c5a059] uppercase font-sans">
            <Sparkles className="w-3.5 h-3.5" />
            <span>THE PACIFIC SANCTUARY AWAITS</span>
          </div>

          <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-[#f5f2ed] tracking-tight leading-[0.98]">
            YOUR ESCAPE <br />
            <span className="italic text-[#dfc59f]">AWAITS.</span>
          </h2>

          <p className="font-serif italic text-xl sm:text-3xl text-[#f5f2ed] opacity-90 font-light max-w-xl mx-auto">
            “Leave the ordinary behind.”
          </p>

          {/* Action CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 pt-6">
            <button
              id="final-book-stay"
              data-cursor="RESERVE"
              onClick={onOpenBooking}
              className="w-full sm:w-auto px-10 py-4 border border-[#c5a059] bg-[#c5a059] hover:bg-[#dfc59f] text-black font-sans text-xs font-semibold tracking-[0.25em] uppercase transition-all duration-300 shadow-2xl flex items-center justify-center space-x-3 hover:scale-[1.02] active:scale-[0.98]"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Your Stay</span>
            </button>

            <button
              id="final-explore-resort"
              data-cursor="TOUR"
              onClick={onExploreTour}
              className="w-full sm:w-auto px-10 py-4 border border-white/30 hover:border-[#c5a059] bg-[#111111]/80 hover:bg-[#161616] backdrop-blur-md text-[#f5f2ed] font-sans text-xs font-medium tracking-[0.25em] uppercase transition-all duration-300 flex items-center justify-center space-x-3 hover:scale-[1.02] active:scale-[0.98]"
            >
              <Compass className="w-4 h-4 text-[#c5a059]" />
              <span>Explore The Resort</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* LUXURY EDITORIAL FOOTER */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 py-16 sm:py-20 border-t border-white/10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 sm:gap-16">
          
          {/* Col 1: Brand & Coordinates */}
          <div className="md:col-span-4 space-y-6">
            <div className="flex flex-col items-start">
              <span className="font-serif text-2xl tracking-[0.3em] text-[#f5f2ed]">
                K A V Y A
              </span>
              <span className="text-[9px] uppercase tracking-[0.35em] text-[#c5a059] font-sans">
                Ocean & Mountain Reserve
              </span>
            </div>

            <p className="text-xs text-[#f5f2ed] opacity-70 font-light leading-relaxed">
              A private 450-acre Pacific biosphere reserve combining sustainable master architecture with bespoke three-star Michelin gastronomy and restorative holistic therapies.
            </p>

            <div className="text-[11px] font-mono opacity-50 space-y-1">
              <div>LAT/LONG: {RESORT_METRICS.coordinates}</div>
              <div>PENINSULA: Guanacaste Coast · Costa Rica</div>
            </div>
          </div>

          {/* Col 2: Navigation & Experiences */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-[10px] font-mono tracking-[0.25em] text-[#c5a059] uppercase">
              SANCTUARY
            </h4>
            <ul className="space-y-2 text-xs font-serif text-[#f5f2ed] opacity-80">
              <li><a href="#hero" className="hover:text-[#c5a059] transition-colors">The Arrival</a></li>
              <li><a href="#villas" className="hover:text-[#c5a059] transition-colors">Villas & Estates</a></li>
              <li><a href="#experiences" className="hover:text-[#c5a059] transition-colors">Curated Journeys</a></li>
              <li><a href="#resort-tour" className="hover:text-[#c5a059] transition-colors">Cinematic Tour</a></li>
              <li><a href="#location" className="hover:text-[#c5a059] transition-colors">Helipad & Marina</a></li>
            </ul>
          </div>

          {/* Col 3: Concierge & Accolades */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-[10px] font-mono tracking-[0.25em] text-[#c5a059] uppercase">
              PRIVATE CONCIERGE
            </h4>
            <div className="space-y-2 text-xs opacity-80 font-mono">
              <div className="flex items-center space-x-2">
                <Phone className="w-3.5 h-3.5 text-[#c5a059]" />
                <span>+506 2690 8800 (Direct VIP)</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-3.5 h-3.5 text-[#c5a059]" />
                <span>concierge@kavyareserve.com</span>
              </div>
            </div>

            <div className="pt-2">
              <div className="flex items-center space-x-2 text-[10px] font-mono text-[#c5a059]">
                <Award className="w-3.5 h-3.5" />
                <span>Michelin Key Distinction · 3 Keys</span>
              </div>
              <p className="text-[10px] opacity-50 mt-1">
                Condé Nast Traveler Gold List #1 Resort 2026
              </p>
            </div>
          </div>

          {/* Col 4: Private Gazette / Newsletter */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-[10px] font-mono tracking-[0.25em] text-[#c5a059] uppercase">
              THE RESERVE GAZETTE
            </h4>
            <p className="text-xs text-[#f5f2ed] opacity-70 font-light">
              Receive private invitations to seasonal guest chef residencies and rare celestial events.
            </p>

            {subscribed ? (
              <div className="p-3 bg-[#111111] border border-[#c5a059]/40 text-[#c5a059] text-xs">
                You have been inscribed into the private guest register.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col space-y-2">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter private email"
                  className="bg-[#111111] border border-white/20 px-3 py-2 text-xs text-[#f5f2ed] placeholder:opacity-40 focus:outline-none focus:border-[#c5a059]"
                />
                <button
                  type="submit"
                  data-cursor="JOIN"
                  className="py-2.5 bg-[#c5a059] hover:bg-[#dfc59f] text-black text-[10px] font-semibold tracking-[0.2em] uppercase transition-all active:scale-95"
                >
                  Inscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom copyright & back to top */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono opacity-50">
          <div>
            © {new Date().getFullYear()} KAVYA RESERVE & SANCTUARY. ALL RIGHTS RESERVED.
          </div>

          <div className="flex items-center space-x-6">
            <a href="#hero" className="hover:text-[#c5a059]">PRIVACY SANCTUARY</a>
            <a href="#hero" className="hover:text-[#c8a97e]">TERMS OF RESIDENCE</a>
            <button
              onClick={scrollToTop}
              data-cursor="TOP"
              className="flex items-center space-x-1 hover:text-[#c5a059] opacity-70"
            >
              <span>TOP</span>
              <ArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
