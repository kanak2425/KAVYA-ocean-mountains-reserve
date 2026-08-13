import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { CinematicOpening } from './components/CinematicOpening';
import { HeroSection } from './components/HeroSection';
import { ResortIntroduction } from './components/ResortIntroduction';
import { ScrollingResortTour } from './components/ScrollingResortTour';
import { RoomsAndVillas } from './components/RoomsAndVillas';
import { Experiences } from './components/Experiences';
import { ReviewsSection } from './components/ReviewsSection';
import { DayNightTransformation } from './components/DayNightTransformation';
import { EstateLocation } from './components/EstateLocation';
import { FinalCtaAndFooter } from './components/FinalCtaAndFooter';
import { BookingModal } from './components/BookingModal';
import { VillaDetailModal } from './components/VillaDetailModal';
import { CustomCursor } from './components/CustomCursor';
import { ScrollHUD } from './components/ScrollHUD';
import { AmbientParticles } from './components/AmbientParticles';
import { Villa } from './types';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedVillaIdForBooking, setSelectedVillaIdForBooking] = useState<string | undefined>(undefined);
  const [activeDetailVilla, setActiveDetailVilla] = useState<Villa | null>(null);

  const handleOpenBooking = (villaId?: string) => {
    setSelectedVillaIdForBooking(villaId);
    setIsBookingOpen(true);
  };

  const handleExploreTour = () => {
    const tourEl = document.getElementById('resort-tour');
    if (tourEl) {
      tourEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-[#0a0a0a] text-[#f5f2ed] font-sans selection:bg-[#c5a059] selection:text-black">
      {/* Luxury Trailing Custom Pointer Cursor (Desktop) */}
      <CustomCursor />

      {/* Floating Scroll HUD Progress & Section Navigator */}
      <ScrollHUD onOpenBooking={() => handleOpenBooking()} />

      {/* Ambient Stardust Particle Mesh */}
      <AmbientParticles />

      {/* Floating Main Navigation */}
      <Navigation
        onOpenBooking={() => handleOpenBooking()}
      />

      <main className="w-full">
        {/* 1. Cinematic Opening: 3D Camera Travel & Door Transformation */}
        <CinematicOpening />

        {/* 2. Hero Section: Escape Ordinary & Availability Engine */}
        <HeroSection
          onOpenBooking={() => handleOpenBooking()}
          onExploreTour={handleExploreTour}
        />

        {/* 3. Resort Introduction: A Place Beyond Expectation */}
        <ResortIntroduction />

        {/* 4. Scrolling Resort Tour: 6-Scene Cinematic Virtual Journey */}
        <ScrollingResortTour />

        {/* 5. Rooms & Villas: Editorial Magazine Accommodations */}
        <RoomsAndVillas
          onSelectVillaForBooking={(id) => handleOpenBooking(id)}
          onOpenVillaDetails={(villa) => setActiveDetailVilla(villa)}
        />

        {/* 6. Experiences: More Than A Stay */}
        <Experiences />

        {/* 7. Review Experience: Guest Chronicles & Critical Acclaim */}
        <ReviewsSection />

        {/* 8. Day to Night Transformation: From Arrival to Unforgettable */}
        <DayNightTransformation />

        {/* 9. Location & Estate Map */}
        <EstateLocation />

        {/* 10. Final Cinematic CTA & Luxury Footer */}
        <FinalCtaAndFooter
          onOpenBooking={() => handleOpenBooking()}
          onExploreTour={handleExploreTour}
        />
      </main>

      {/* Interactive Reservation Concierge Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        preselectedVillaId={selectedVillaIdForBooking}
      />

      {/* Architectural Villa Dossier Modal */}
      <VillaDetailModal
        villa={activeDetailVilla}
        onClose={() => setActiveDetailVilla(null)}
        onBookVilla={(villaId) => {
          setActiveDetailVilla(null);
          handleOpenBooking(villaId);
        }}
      />
    </div>
  );
}
