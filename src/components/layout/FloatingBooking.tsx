import { useState, useEffect } from 'react';
import { Compass, PhoneCall, Tent, Flame, Package, Image as ImageIcon, MessageCircle, X } from 'lucide-react';
import { RESORT, getWhatsAppUrl } from '../../config/resort';

export function FloatingBooking() {
  const [exploreOpen, setExploreOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsVisible(window.scrollY > 180);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const exploreLinks = [
    { label: 'Relax in Our Camp', href: '/#about', icon: Compass },
    { label: '18 AC Swiss Tents', href: '/#stay', icon: Tent },
    { label: 'Book Online Partners', href: '/#book-on', icon: Package },
    { label: 'Folk Night & Safari', href: '/#entertainment', icon: Flame },
    { label: 'Camp Gallery', href: '/#gallery', icon: ImageIcon },
  ];

  const whatsappUrl = getWhatsAppUrl(
    `Hello ${RESORT.name}, I would like to book an AC Swiss Tent at Sam Sand Dunes, Jaisalmer.`
  );

  return (
    <div
      className={`fixed bottom-4 left-1/2 -translate-x-1/2 z-[60] transition-all duration-400 ${
        isVisible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-6 pointer-events-none'
      }`}
    >
      {/* Quick Explore Popover above bottom nav */}
      {exploreOpen && (
        <div className="mb-3 w-[250px] sm:w-[270px] mx-auto rounded-2xl border border-[#C99A5B]/35 bg-white/95 backdrop-blur-xl p-3 shadow-[0_18px_45px_rgba(36,28,23,0.16)] text-[#241C17]">
          <div className="flex items-center justify-between px-2 pb-2 mb-2 border-b border-[#241C17]/10">
            <span className="font-sans text-[9.5px] font-semibold uppercase tracking-[0.22em] text-[#C99A5B]">
              Explore Resort
            </span>
            <button
              type="button"
              onClick={() => setExploreOpen(false)}
              aria-label="Close explore menu"
              className="text-[#241C17]/60 hover:text-[#241C17]"
            >
              <X size={14} />
            </button>
          </div>
          <div className="space-y-1">
            {exploreLinks.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setExploreOpen(false)}
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2 font-sans text-[12px] text-[#241C17]/85 hover:bg-[#FAF5EC] hover:text-[#C99A5B] transition-colors"
                >
                  <Icon size={14} className="text-[#C99A5B]" />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </div>
        </div>
      )}

      {/* 2-Button Bottom Floating Bar: Explore + Contact */}
      <div className="inline-flex items-center gap-1.5 rounded-full border border-[#C99A5B]/40 bg-white/95 backdrop-blur-xl p-1.5 shadow-[0_12px_34px_rgba(36,28,23,0.16)]">
        <button
          type="button"
          onClick={() => setExploreOpen((prev) => !prev)}
          className={`inline-flex items-center gap-2 rounded-full px-4 sm:px-5 py-2.5 font-sans text-[10.5px] font-semibold uppercase tracking-[0.18em] transition-all ${
            exploreOpen
              ? 'bg-[#C99A5B] text-white'
              : 'text-[#241C17] hover:bg-[#FAF5EC]'
          }`}
        >
          <Compass size={14} />
          <span>Explore</span>
        </button>

        <div className="h-5 w-px bg-[#241C17]/15" />

        <a
          href="#contact"
          onClick={() => setExploreOpen(false)}
          className="inline-flex items-center gap-2 rounded-full bg-[#241C17] hover:bg-[#C99A5B] text-white px-4 sm:px-5 py-2.5 font-sans text-[10.5px] font-semibold uppercase tracking-[0.18em] transition-colors"
        >
          <PhoneCall size={14} />
          <span>Contact</span>
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp Booking"
          className="inline-flex items-center justify-center rounded-full bg-[#C99A5B] hover:bg-[#A95F3D] text-white p-2.5 transition-colors"
          title="Instant WhatsApp Booking"
        >
          <MessageCircle size={15} />
        </a>
      </div>
    </div>
  );
}
