import React, { useState } from 'react';
import { X, Sparkles, Calendar, Users, ShieldCheck, CheckCircle2, Phone, Mail, ChevronRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { RESORT_VILLAS, RESORT_METRICS } from '../data/resortData';
import { BookingState } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedVillaId?: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  preselectedVillaId,
}) => {
  const [booking, setBooking] = useState<BookingState>({
    checkIn: '2026-10-14',
    checkOut: '2026-10-21',
    guests: 2,
    selectedVillaId: preselectedVillaId || RESORT_VILLAS[1].id,
    specialRequests: '',
    bespokeAdditions: ['helicopterTransfer', 'spaRitual'],
    guestName: '',
    guestEmail: '',
    guestPhone: '',
    status: 'idle',
  });

  if (!isOpen) return null;

  const currentVilla = RESORT_VILLAS.find((v) => v.id === booking.selectedVillaId) || RESORT_VILLAS[0];

  const bespokeOptions = [
    {
      id: 'helicopterTransfer',
      title: 'Private Helipad Transfer from Airport',
      rate: 1800,
      detail: 'Direct VIP tarmac reception and 15-minute scenic flight.',
    },
    {
      id: 'sommelierTasting',
      title: 'Chef’s Table 10-Course Tasting with Grand Crus',
      rate: 950,
      detail: 'Private sommelier and hearth master pairing at sunset cliff.',
    },
    {
      id: 'privateYachtDay',
      title: 'Full Day Solar Catamaran Charter to Hidden Atolls',
      rate: 3400,
      detail: 'Includes private marine biologist, chef on board, and champagne bar.',
    },
    {
      id: 'spaRitual',
      title: 'Daily Bespoke Ayurvedic & Hydrotherapy Rituals',
      rate: 650,
      detail: 'Unlimited thermal grotto access and customized botanical oils.',
    },
  ];

  // Calculate nights
  const checkInDate = new Date(booking.checkIn);
  const checkOutDate = new Date(booking.checkOut);
  const diffTime = Math.abs(checkOutDate.getTime() - checkInDate.getTime());
  const nights = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24))) || 7;

  // Calculate total
  const villaSubtotal = currentVilla.startingRate * nights;
  const bespokeTotal = booking.bespokeAdditions.reduce((acc, addId) => {
    const found = bespokeOptions.find((o) => o.id === addId);
    return acc + (found ? found.rate : 0);
  }, 0);
  const grandTotal = villaSubtotal + bespokeTotal;

  const toggleBespoke = (id: string) => {
    setBooking((prev) => {
      const exists = prev.bespokeAdditions.includes(id);
      return {
        ...prev,
        bespokeAdditions: exists
          ? prev.bespokeAdditions.filter((item) => item !== id)
          : [...prev.bespokeAdditions, id],
      };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBooking((prev) => ({ ...prev, status: 'confirmed' }));
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#c8a97e', '#dfc59f', '#f4efe8'],
      });
    } catch {
      // ignore
    }
  };

  return (
    <div
      id="booking-modal-overlay"
      className="fixed inset-0 z-50 bg-[#0a0a0a]/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#111111] border border-[#c5a059]/40 text-[#f5f2ed] shadow-2xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 sm:p-8 border-b border-white/10 bg-[#161616]">
          <div className="flex flex-col">
            <div className="flex items-center space-x-2 text-[10px] font-mono tracking-[0.25em] text-[#c5a059] uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>PRIVATE SANCTUARY INQUIRY</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#f5f2ed] mt-1">
              Bespoke Reservation Concierge
            </h3>
          </div>

          <button
            onClick={onClose}
            aria-label="Close booking modal"
            className="p-2 border border-white/20 hover:border-[#c5a059] text-[#f5f2ed] hover:text-[#c5a059] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        {booking.status === 'confirmed' ? (
          <div className="p-8 sm:p-12 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-[#c5a059]/20 border border-[#c5a059] text-[#c5a059] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <span className="text-[11px] font-mono tracking-[0.3em] text-[#c5a059] uppercase">
                RESERVATION REQUEST RECORDED
              </span>
              <h4 className="font-serif text-3xl sm:text-4xl text-[#f5f2ed]">
                We Await Your Sanctuary Arrival.
              </h4>
              <p className="text-sm sm:text-base text-[#f5f2ed] opacity-80 max-w-lg mx-auto font-light leading-relaxed">
                Thank you, {booking.guestName || 'Distinguished Guest'}. Your personal Majordome has been notified and will contact you directly within 2 hours to curate your transfer and bespoke requests.
              </p>
            </div>

            <div className="p-6 bg-[#161616] border border-white/10 max-w-md mx-auto text-left text-xs font-mono space-y-2 text-[#f5f2ed] opacity-90">
              <div className="flex justify-between">
                <span className="opacity-50">Sanctuary:</span>
                <span className="text-[#c5a059]">{currentVilla.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-50">Dates:</span>
                <span>{booking.checkIn} → {booking.checkOut} ({nights} Nights)</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-50">Guests:</span>
                <span>{booking.guests} Guests</span>
              </div>
              <div className="flex justify-between border-t border-white/10 pt-2 font-semibold">
                <span className="text-[#f5f2ed]">Estimated Total:</span>
                <span className="text-[#c5a059]">${grandTotal.toLocaleString()} USD</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="px-8 py-3 bg-[#c5a059] hover:bg-[#dfc59f] text-black font-sans text-xs font-semibold tracking-[0.2em] uppercase transition-all"
            >
              Return to Estate
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              
              {/* Left Form: Parameters */}
              <div className="md:col-span-7 space-y-6">
                
                {/* Villa Choice */}
                <div className="space-y-2">
                  <label className="text-[10px] font-mono tracking-widest text-[#c5a059] uppercase block">
                    1. Select Sanctuary Villa
                  </label>
                  <select
                    value={booking.selectedVillaId}
                    onChange={(e) => setBooking({ ...booking, selectedVillaId: e.target.value })}
                    className="w-full bg-[#161616] border border-white/20 p-3 text-xs sm:text-sm text-[#f5f2ed] focus:border-[#c5a059] focus:outline-none"
                  >
                    {RESORT_VILLAS.map((v) => (
                      <option key={v.id} value={v.id} className="bg-[#161616] text-[#f5f2ed]">
                        {v.name} (${v.startingRate.toLocaleString()} / night · {v.category})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Dates & Guests Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-mono tracking-wider opacity-60 uppercase block">
                      Arrival Date
                    </label>
                    <input
                      type="date"
                      required
                      value={booking.checkIn}
                      onChange={(e) => setBooking({ ...booking, checkIn: e.target.value })}
                      className="w-full bg-[#161616] border border-white/20 p-2 text-xs text-[#f5f2ed] focus:border-[#c5a059] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-mono tracking-wider opacity-60 uppercase block">
                      Departure Date
                    </label>
                    <input
                      type="date"
                      required
                      value={booking.checkOut}
                      onChange={(e) => setBooking({ ...booking, checkOut: e.target.value })}
                      className="w-full bg-[#161616] border border-white/20 p-2 text-xs text-[#f5f2ed] focus:border-[#c5a059] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-mono tracking-wider opacity-60 uppercase block">
                      Guests
                    </label>
                    <select
                      value={booking.guests}
                      onChange={(e) => setBooking({ ...booking, guests: parseInt(e.target.value) })}
                      className="w-full bg-[#161616] border border-white/20 p-2 text-xs text-[#f5f2ed] focus:border-[#c5a059] focus:outline-none"
                    >
                      {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((num) => (
                        <option key={num} value={num} className="bg-[#161616]">
                          {num} {num === 1 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Bespoke Curations Checkboxes */}
                <div className="space-y-3 pt-2">
                  <label className="text-[10px] font-mono tracking-widest text-[#c5a059] uppercase block">
                    2. Bespoke Estate Enhancements
                  </label>
                  <div className="space-y-2">
                    {bespokeOptions.map((opt) => {
                      const isChecked = booking.bespokeAdditions.includes(opt.id);
                      return (
                        <div
                          key={opt.id}
                          onClick={() => toggleBespoke(opt.id)}
                          className={`p-3 border cursor-pointer transition-all flex items-start justify-between gap-3 ${
                            isChecked
                              ? 'bg-[#1e1e1e] border-[#c5a059]'
                              : 'bg-[#161616] border-white/10 hover:border-white/30'
                          }`}
                        >
                          <div className="space-y-0.5">
                            <span className="text-xs font-serif text-[#f5f2ed] block">
                              {opt.title}
                            </span>
                            <span className="text-[10px] opacity-60 font-light block">
                              {opt.detail}
                            </span>
                          </div>
                          <span className="text-xs font-mono text-[#c5a059] whitespace-nowrap">
                            +${opt.rate.toLocaleString()}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Guest Details */}
                <div className="space-y-3 pt-2">
                  <label className="text-[10px] font-mono tracking-widest text-[#c5a059] uppercase block">
                    3. Guest Information
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      placeholder="Full Name & Title"
                      value={booking.guestName}
                      onChange={(e) => setBooking({ ...booking, guestName: e.target.value })}
                      className="bg-[#161616] border border-white/20 p-2.5 text-xs text-[#f5f2ed] focus:border-[#c5a059] focus:outline-none"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Email Address"
                      value={booking.guestEmail}
                      onChange={(e) => setBooking({ ...booking, guestEmail: e.target.value })}
                      className="bg-[#161616] border border-white/20 p-2.5 text-xs text-[#f5f2ed] focus:border-[#c5a059] focus:outline-none"
                    />
                  </div>
                  <input
                    type="tel"
                    placeholder="Direct Phone / WhatsApp for Concierge"
                    value={booking.guestPhone}
                    onChange={(e) => setBooking({ ...booking, guestPhone: e.target.value })}
                    className="w-full bg-[#161616] border border-white/20 p-2.5 text-xs text-[#f5f2ed] focus:border-[#c5a059] focus:outline-none"
                  />
                </div>
              </div>

              {/* Right Summary Column */}
              <div className="md:col-span-5 bg-[#161616] border border-white/10 p-6 space-y-6 flex flex-col justify-between">
                <div className="space-y-4">
                  <span className="text-[10px] font-mono tracking-widest text-[#c5a059] uppercase block border-b border-white/10 pb-2">
                    RESERVATION SUMMARY
                  </span>

                  <div className="relative h-32 w-full overflow-hidden border border-white/10">
                    <img
                      src={currentVilla.heroImage}
                      alt={currentVilla.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <span className="absolute bottom-2 left-2 text-xs font-serif text-[#f5f2ed]">
                      {currentVilla.name}
                    </span>
                  </div>

                  <div className="space-y-2 text-xs font-mono opacity-80">
                    <div className="flex justify-between">
                      <span className="opacity-50">Nightly Rate:</span>
                      <span>${currentVilla.startingRate.toLocaleString()} USD</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="opacity-50">Duration:</span>
                      <span>{nights} Nights</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="opacity-50">Villa Subtotal:</span>
                      <span>${villaSubtotal.toLocaleString()} USD</span>
                    </div>
                    {bespokeTotal > 0 && (
                      <div className="flex justify-between text-[#c5a059]">
                        <span>Bespoke Curations:</span>
                        <span>+${bespokeTotal.toLocaleString()} USD</span>
                      </div>
                    )}
                    <div className="border-t border-white/15 pt-3 flex justify-between items-baseline">
                      <span className="text-xs uppercase tracking-wider text-[#f5f2ed]">Estimated Total:</span>
                      <span className="text-xl font-serif text-[#dfc59f] font-semibold">
                        ${grandTotal.toLocaleString()} USD
                      </span>
                    </div>
                  </div>

                  <div className="p-3 bg-[#111111] border border-white/10 text-[10px] opacity-70 space-y-1">
                    <div className="flex items-center space-x-1.5 text-[#c5a059]">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Complimentary VIP Inclusions</span>
                    </div>
                    <p>• 24/7 Dedicated Estate Majordome & Valet</p>
                    <p>• Daily Champagne Breakfast in Villa</p>
                    <p>• Thermal Spa & Private Marina Access</p>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#c5a059] hover:bg-[#dfc59f] text-black font-sans text-xs font-semibold tracking-[0.25em] uppercase transition-all duration-300 shadow-2xl flex items-center justify-center space-x-2"
                >
                  <span>Submit Inquiry to Majordome</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
