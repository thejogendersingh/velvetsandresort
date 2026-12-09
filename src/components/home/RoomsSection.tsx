import {
  BedDouble,
  Wind,
  Snowflake,
  Droplets,
  Coffee,
  CheckCircle2,
  ArrowUpRight,
  Tent,
  Wifi,
} from 'lucide-react';
import luxuryTentImg from '../../assets/room.jpeg';
import campStayImg from '../../assets/room2.jpeg';
import { RESORT, getWhatsAppUrl } from '../../config/resort';

const tentCategories = [
  {
    id: 'luxury-mini-fridge',
    badge: '10 Tents Available',
    pill: 'AC + Mini Fridge',
    title: 'Luxury AC Swiss Tent (With Mini Fridge)',
    image: luxuryTentImg,
    description:
      'Spacious Swiss tent at Sam Sand Dunes featuring Air Conditioning, a personal in-tent Mini Fridge, king-size bedding, attached modern washroom, and private sit-out.',
    amenities: [
      { icon: Wind, label: 'Air Conditioning (AC)' },
      { icon: Snowflake, label: 'In-Tent Mini Fridge' },
      { icon: BedDouble, label: 'King Size Double Bed' },
      { icon: Droplets, label: 'Hot & Cold Water Bath' },
      { icon: Coffee, label: 'Private Sit-Out & Tea' },
      { icon: Wifi, label: 'Camp Wi-Fi & Service' },
    ],
  },
  {
    id: 'classic-ac',
    badge: '8 Tents Available',
    pill: 'Standard AC • No Fridge',
    title: 'Classic AC Swiss Tent',
    image: campStayImg,
    description:
      'Authentic Rajasthani Swiss tent equipped with Air Conditioning, comfortable double bedding, attached clean washroom with hot & cold water, and traditional decor (without Mini Fridge).',
    amenities: [
      { icon: Wind, label: 'Air Conditioning (AC)' },
      { icon: Tent, label: 'No Mini Fridge' },
      { icon: BedDouble, label: 'Comfortable Double Bed' },
      { icon: Droplets, label: 'Hot & Cold Water Bath' },
      { icon: Coffee, label: 'Evening Snacks & Tea' },
      { icon: Wifi, label: '24/7 Camp Caretaker' },
    ],
  },
];

const stayInclusions = [
  'Traditional Tikka & Aarti Welcome',
  'Evening Tea, Coffee & Veg Snacks',
  'Live Kalbeliya Folk Dance & Bonfire',
  'Authentic Rajasthani Buffet Dinner & Breakfast',
];

export function RoomsSection() {
  return (
    <section
      id="stay"
      className="relative overflow-hidden bg-[#F7F2E8] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-[92%] max-w-[1380px]">
        {/* Section Header */}
        <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="mb-2.5 block font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-[#C99A5B]">
              VELVET SAND RESORT • 18 SWISS TENTS
            </span>
            <h2 className="font-serif text-[34px] sm:text-[42px] md:text-[48px] font-normal leading-[1.1] text-[#241C17]">
              Our 18 AC Swiss Tents
            </h2>
            <p className="mt-2.5 font-sans text-[13.5px] font-light leading-[1.75] text-[#666]">
              All 18 Swiss Tents at Sam Sand Dunes come with Air Conditioning — 10 luxury tents include a personal Mini Fridge, and 8 are Classic AC Swiss Tents.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <span className="rounded-full border border-[#C99A5B]/35 bg-white px-4 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-[#241C17]">
              18 Total AC Tents
            </span>
            <span className="rounded-full border border-[#C99A5B]/35 bg-white px-4 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A95F3D]">
              10 With Mini Fridge
            </span>
            <span className="rounded-full border border-[#241C17]/15 bg-white px-4 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-[#666]">
              8 Classic AC
            </span>
          </div>
        </div>

        {/* Side-by-Side 2-Card Visual Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {tentCategories.map((tent) => (
            <div
              key={tent.id}
              className="group overflow-hidden rounded-2xl border border-[#C99A5B]/20 bg-white shadow-[0_14px_40px_rgba(36,28,23,0.06)] flex flex-col justify-between transition-all duration-300 hover:border-[#C99A5B]/55"
            >
              <div>
                <div className="relative h-[270px] sm:h-[320px] overflow-hidden bg-[#241C17]">
                  <img
                    src={tent.image}
                    alt={tent.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10" />

                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-white/95 px-3.5 py-1 font-sans text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#241C17] shadow-sm">
                      {tent.badge}
                    </span>
                    <span className="rounded-full bg-[#C99A5B] px-3.5 py-1 font-sans text-[9.5px] font-semibold uppercase tracking-[0.16em] text-white shadow-sm">
                      {tent.pill}
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <h3 className="font-serif text-[28px] sm:text-[31px] font-normal leading-tight text-[#241C17]">
                    {tent.title}
                  </h3>
                  <p className="mt-2.5 font-sans text-[13px] font-light leading-[1.75] text-[#666]">
                    {tent.description}
                  </p>

                  <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-[#241C17]/10 pt-5">
                    {tent.amenities.map((amenity) => {
                      const Icon = amenity.icon;
                      return (
                        <div key={amenity.label} className="flex items-center gap-2.5">
                          <Icon size={15} className="shrink-0 text-[#C99A5B]" />
                          <span className="font-sans text-[11.5px] text-[#4A4038]">
                            {amenity.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 sm:px-8 sm:pb-8">
                <a
                  href={getWhatsAppUrl(
                    `Hello ${RESORT.name}, I would like to book the ${tent.title} at Sam Sand Dunes, Jaisalmer.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#241C17] hover:bg-[#C99A5B] text-white py-3.5 font-sans text-[10.5px] font-semibold uppercase tracking-[0.2em] transition-colors"
                >
                  <span>Book {tent.id === 'luxury-mini-fridge' ? 'Luxury Mini-Fridge Tent' : 'Classic AC Tent'}</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Included with Every Stay Strip */}
        <div className="mt-8 rounded-2xl border border-[#C99A5B]/25 bg-white px-6 py-5 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <span className="font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-[#C99A5B]">
              INCLUDED WITH EVERY TENT STAY:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 flex-1">
              {stayInclusions.map((inc) => (
                <div key={inc} className="flex items-center gap-2 font-sans text-[11.5px] text-[#241C17]">
                  <CheckCircle2 size={14} className="shrink-0 text-[#C99A5B]" />
                  <span>{inc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
