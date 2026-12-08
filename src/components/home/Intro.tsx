import campHeroImg from '../../assets/hero-section -nioche.png';
import { ArrowRight, Tent, Snowflake, Compass, Flower2 } from 'lucide-react';

const services = [
  { icon: Tent, title: '18 AC Swiss Tents' },
  { icon: Snowflake, title: '10 Mini Fridge Tents' },
  { icon: Compass, title: 'Camel & Jeep Safari' },
];

export function Intro() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white pt-14 sm:pt-16 md:pt-20 lg:pt-24 pb-14 sm:pb-16 md:pb-20 lg:pb-24"
    >
      <div className="relative w-[90%] sm:w-[88%] max-w-[1240px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-3 mb-3">
              <span className="w-9 sm:w-12 h-px bg-[#C99A5B]/40" />
              <Flower2 size={18} strokeWidth={1.2} className="text-[#C99A5B]" />
              <span className="w-9 sm:w-12 h-px bg-[#C99A5B]/40" />
            </div>

            <span className="block font-sans text-[10px] tracking-[0.28em] uppercase font-semibold text-[#C99A5B] mb-3">
              RELAX IN OUR CAMP • SAM SAND DUNES
            </span>

            <h2 className="font-serif font-normal text-[#241C17] text-[30px] sm:text-[38px] md:text-[44px] leading-[1.15] mb-4">
              Relax in Our Desert Camp at Sam Sand Dunes
            </h2>

            <p className="font-sans text-[#666] text-[13px] sm:text-[14px] leading-[1.8] font-light max-w-[560px] mx-auto lg:mx-0">
              Nestled amidst the golden dunes of Sam, Jaisalmer, Velvet Sand Resort
              offers 18 spacious Air-Conditioned Swiss Tents designed with traditional
              Rajasthani warmth — 10 Luxury AC Tents with Mini Fridge and 8 Classic AC
              Swiss Tents — paired with hotel-like comfort and courteous hospitality.
            </p>

            {/* Mobile Image */}
            <div className="lg:hidden relative flex justify-center mt-8 mb-8">
              <div className="relative w-full max-w-[420px]">
                <div className="relative aspect-[1.08] overflow-hidden shadow-[0_18px_45px_rgba(36,28,23,0.14)] rounded-lg">
                  <img
                    src={campHeroImg}
                    alt="Relax at Velvet Sand Resort Sam Sand Dunes"
                    className="w-full h-full object-cover block"
                    loading="lazy"
                  />
                  <div className="absolute inset-3 border border-white/90 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* 3 Highlights */}
            <div className="flex justify-center lg:justify-start items-start gap-6 sm:gap-10 mt-8">
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <div key={service.title} className="flex flex-col items-center lg:items-start text-center lg:text-left group">
                    <div className="w-11 h-11 rounded-full border border-[#C99A5B]/40 bg-[#FAF5EC] flex items-center justify-center text-[#C99A5B] transition-all duration-300 group-hover:bg-[#C99A5B] group-hover:text-white">
                      <Icon size={17} strokeWidth={1.4} />
                    </div>
                    <span className="mt-2 font-sans text-[9.5px] sm:text-[10px] font-semibold uppercase tracking-[0.12em] text-[#241C17] whitespace-nowrap">
                      {service.title}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="flex justify-center lg:justify-start mt-8">
              <a
                href="#stay"
                className="inline-flex items-center gap-2 text-[10px] font-sans font-semibold tracking-[0.22em] uppercase text-[#241C17] hover:text-[#C99A5B] transition-colors border-b border-[#C99A5B] pb-1.5"
              >
                <span>EXPLORE 18 SWISS TENTS</span>
                <ArrowRight size={13} strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Right Column Desktop Image */}
          <div className="hidden lg:flex lg:col-span-6 justify-end">
            <div className="relative w-full max-w-[520px]">
              <div className="relative aspect-[1.06] overflow-hidden shadow-[0_20px_55px_rgba(36,28,23,0.16)] rounded-xl">
                <img
                  src={campHeroImg}
                  alt="Velvet Sand Resort Sam Sand Dunes"
                  className="w-full h-full object-cover block transition-transform duration-700 hover:scale-[1.02]"
                  loading="lazy"
                />
                <div className="absolute inset-4 border border-white/90 rounded-lg pointer-events-none" />
              </div>
              <div className="absolute left-1/2 -translate-x-1/2 -bottom-2.5 w-24 h-[2px] bg-[#C99A5B]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
