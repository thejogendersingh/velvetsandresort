import { useState } from 'react';
import heroDesktopImg from '../../assets/places/velvet-hero-desktop.jpg';
import heroMobileImg from '../../assets/places/velvet-hero-mobile.jpg';
import { getWhatsAppUrl, RESORT } from '../../config/resort';

export function Hero() {
  const [name, setName] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [tentType, setTentType] = useState('Luxury AC Tent (Mini Fridge)');
  const [phone, setPhone] = useState('');

  const handleQuickEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hello ${RESORT.name}, Quick Booking Enquiry:\nName: ${name || 'Guest'}\nPhone: ${phone || 'Not provided'}\nCheck-in: ${checkIn || 'Flexible'}\nTent: ${tentType}`;
    window.open(getWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="relative w-full min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[#FAF5EC] z-10">
      {/* Background Image */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="hidden md:block absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url("${heroDesktopImg}")`,
            backgroundPosition: 'center 45%',
          }}
        />
        <div
          className="block md:hidden absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url("${heroMobileImg}")`,
            backgroundPosition: 'center center',
          }}
        />
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/35 via-black/15 to-black/50" />
      </div>

      {/* Top Spacer for Fixed Header */}
      <div className="h-20 sm:h-24" />

      {/* Centered Minimalist Title */}
      <div className="relative z-20 w-full px-5 sm:px-8 text-center my-auto py-8">
        <div className="w-full max-w-[920px] mx-auto">
          <span className="block font-sans text-[9.5px] sm:text-[10.5px] tracking-[0.3em] uppercase font-semibold text-white/95 drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] mb-2">
            SAM SAND DUNES • JAISALMER, RAJASTHAN
          </span>

          <h1 className="font-serif font-normal uppercase text-white leading-[1.12] tracking-[0.03em] drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)] text-[30px] sm:text-[40px] md:text-[48px] lg:text-[54px]">
            Velvet Sand Resort
          </h1>

          <p className="mt-2.5 font-sans font-light text-white/95 text-[12.5px] sm:text-[14px] md:text-[15px] tracking-[0.02em] leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] max-w-[540px] mx-auto">
            18 Luxury AC Swiss Tents in Sam Sand Dunes — Camel &amp; Jeep Safari, Folk Dance &amp; Bonfire.
          </p>
        </div>
      </div>

      {/* Clean Light Quick Enquiry Bar (nkdesertcamp.com style in our theme) */}
      <div className="relative z-20 w-full px-4 sm:px-6 pb-6 sm:pb-8">
        <form
          onSubmit={handleQuickEnquiry}
          className="mx-auto max-w-[1140px] rounded-xl border border-[#C99A5B]/35 bg-[#FAF5EC]/95 backdrop-blur-md p-3.5 sm:p-4 shadow-[0_14px_40px_rgba(36,28,23,0.18)]"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
            <div>
              <label className="block font-sans text-[9px] font-semibold uppercase tracking-[0.18em] text-[#8A6A4A] mb-1">
                Your Name
              </label>
              <input
                type="text"
                placeholder="Enter name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-[#C99A5B]/30 bg-white px-3 py-2 font-sans text-[12.5px] text-[#241C17] outline-none focus:border-[#C99A5B]"
              />
            </div>

            <div>
              <label className="block font-sans text-[9px] font-semibold uppercase tracking-[0.18em] text-[#8A6A4A] mb-1">
                Check-In Date
              </label>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full rounded-lg border border-[#C99A5B]/30 bg-white px-3 py-2 font-sans text-[12.5px] text-[#241C17] outline-none focus:border-[#C99A5B]"
              />
            </div>

            <div>
              <label className="block font-sans text-[9px] font-semibold uppercase tracking-[0.18em] text-[#8A6A4A] mb-1">
                Swiss Tent Type
              </label>
              <select
                value={tentType}
                onChange={(e) => setTentType(e.target.value)}
                className="w-full rounded-lg border border-[#C99A5B]/30 bg-white px-3 py-2 font-sans text-[12.5px] text-[#241C17] outline-none focus:border-[#C99A5B]"
              >
                <option value="Luxury AC Tent (Mini Fridge)">Luxury AC + Mini Fridge (10 Tents)</option>
                <option value="Classic AC Swiss Tent">Classic AC Tent (8 Tents)</option>
              </select>
            </div>

            <div>
              <label className="block font-sans text-[9px] font-semibold uppercase tracking-[0.18em] text-[#8A6A4A] mb-1">
                Mobile Number
              </label>
              <input
                type="tel"
                placeholder="+91 98..."
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-lg border border-[#C99A5B]/30 bg-white px-3 py-2 font-sans text-[12.5px] text-[#241C17] outline-none focus:border-[#C99A5B]"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-[#C99A5B] hover:bg-[#A95F3D] text-white py-2.5 px-4 font-sans text-[10.5px] font-semibold uppercase tracking-[0.2em] transition-colors cursor-pointer"
            >
              Check Availability
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
