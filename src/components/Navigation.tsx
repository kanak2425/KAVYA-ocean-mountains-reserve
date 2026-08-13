import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Menu, X, Calendar, Sparkles } from 'lucide-react';
import { soundscape } from '../services/soundscape';
import { RESORT_METRICS } from '../data/resortData';

interface NavigationProps {
  onOpenBooking: () => void;
  activeSection?: string;
}

export const Navigation: React.FC<NavigationProps> = ({ onOpenBooking, activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleSound = async () => {
    const playing = soundscape.toggle();
    setIsAudioPlaying(playing);
  };

  const navLinks = [
    { label: 'HOME', href: '#hero' },
    { label: 'ABOUT', href: '#introduction' },
    { label: 'TOUR', href: '#resort-tour' },
    { label: 'STAY', href: '#villas' },
    { label: 'EXPERIENCES', href: '#experiences' },
    { label: 'REVIEWS', href: '#reviews' },
    { label: 'TRANSFORMATION', href: '#transformation' },
    { label: 'LOCATION', href: '#location' },
  ];

  return (
    <header
      id="main-navigation"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ${
        isScrolled
          ? 'bg-[#0a0a0a]/90 backdrop-blur-md border-b border-white/10 py-3.5 shadow-2xl'
          : 'bg-gradient-to-b from-[#0a0a0a]/90 via-[#0a0a0a]/40 to-transparent py-5 sm:py-6 border-b border-white/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12 flex items-center justify-between">
        {/* Left: Brand Identity */}
        <a
          href="#hero"
          className="group flex flex-col items-start focus:outline-none"
          id="nav-logo"
        >
          <span className="font-serif text-xl sm:text-2xl tracking-[0.2em] text-[#f5f2ed] group-hover:text-[#c5a059] transition-colors duration-300">
            K A V Y A
          </span>
          <span className="text-[9px] uppercase tracking-[0.35em] text-[#c5a059] font-sans -mt-0.5 opacity-80">
            Reserve & Sanctuary
          </span>
        </a>

        {/* Center: Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-8 xl:space-x-10" aria-label="Main Navigation">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace('#', '');
            return (
              <a
                key={link.label}
                href={link.href}
                className={`text-[11px] uppercase tracking-[0.2em] transition-all duration-300 relative py-1 ${
                  isActive
                    ? 'text-[#c5a059] opacity-100'
                    : 'text-[#f5f2ed] opacity-70 hover:opacity-100'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#c5a059]" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Audio Toggle & Reserve CTA */}
        <div className="flex items-center space-x-3 sm:space-x-4">
          {/* Ambient Soundscape Controller */}
          <button
            id="nav-audio-toggle"
            onClick={toggleSound}
            aria-label={isAudioPlaying ? 'Mute ambient soundscape' : 'Enable ambient soundscape'}
            className="flex items-center space-x-2 px-3 py-1.5 border border-white/10 bg-[#111111]/80 backdrop-blur-sm text-xs text-[#f5f2ed] opacity-80 hover:opacity-100 hover:border-[#c5a059]/50 transition-all duration-300"
            title="Audio: Ocean waves & acoustic breeze"
          >
            {isAudioPlaying ? (
              <>
                <Volume2 className="w-3.5 h-3.5 text-[#c5a059]" />
                <span className="hidden sm:inline-flex items-center space-x-0.5 h-2.5">
                  <span className="w-0.5 h-2 bg-[#c5a059] animate-pulse" />
                  <span className="w-0.5 h-3 bg-[#c5a059] animate-pulse delay-75" />
                  <span className="w-0.5 h-1.5 bg-[#c5a059] animate-pulse delay-150" />
                </span>
                <span className="text-[10px] tracking-widest uppercase text-[#c5a059]">Sound On</span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5 opacity-60" />
                <span className="text-[10px] tracking-widest uppercase hidden sm:inline opacity-70">Audio</span>
              </>
            )}
          </button>

          {/* Reserve Button in Luxury / Prestige theme: border border-[#c5a059]/50 px-8 py-3 text-[10px] uppercase tracking-widest text-[#c5a059] hover:bg-[#c5a059] hover:text-black */}
          <button
            id="nav-book-button"
            onClick={onOpenBooking}
            className="border border-[#c5a059]/50 px-6 sm:px-8 py-2.5 sm:py-3 text-[10px] uppercase tracking-widest text-[#c5a059] hover:bg-[#c5a059] hover:text-black transition-all duration-300 font-sans"
          >
            <span className="flex items-center space-x-2">
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Your Stay</span>
            </span>
          </button>

          {/* Mobile Menu Trigger */}
          <button
            id="nav-mobile-menu-trigger"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#f5f2ed] hover:text-[#c5a059] transition-colors focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[68px] bg-[#0a0a0a]/98 backdrop-blur-2xl z-40 px-8 py-10 flex flex-col justify-between border-t border-white/10 animate-fadeIn">
          <nav className="flex flex-col space-y-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-serif tracking-[0.2em] uppercase text-[#f5f2ed] opacity-80 hover:opacity-100 hover:text-[#c5a059] transition-colors pb-2 border-b border-white/10"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="pt-8 border-t border-white/10 flex flex-col space-y-4">
            <div className="flex items-center justify-between text-xs opacity-60">
              <span>{RESORT_METRICS.location}</span>
              <span>{RESORT_METRICS.temperature}</span>
            </div>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full py-4 border border-[#c5a059]/50 text-[#c5a059] hover:bg-[#c5a059] hover:text-black font-sans text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center space-x-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Book Your Stay</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
