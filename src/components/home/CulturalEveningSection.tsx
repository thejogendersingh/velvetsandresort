import { Flame, Music, UtensilsCrossed, Sparkles, ArrowUpRight } from 'lucide-react';
import folkDanceImg from '../../assets/places/velvet-folk-dance.jpg';
import campNightImg from '../../assets/places/hero-camp-night-desktop.webp';
import dinnerDunesImg from '../../assets/places/dinner-dunes.webp';
import { RESORT, getWhatsAppUrl } from '../../config/resort';

const entertainmentHighlights = [
  {
    icon: Music,
    title: 'Live Kalbeliya & Folk Dance',
    desc: 'Authentic Rajasthani folk musicians and Kalbeliya dancers performing live every evening in our central courtyard.',
  },
  {
    icon: Flame,
    title: 'Warm Desert Bonfire',
    desc: 'Gather around a glowing campfire under the clear, starlit Thar Desert sky with warm evening hospitality.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Rajasthani Buffet & Snacks',
    desc: 'Welcome tea, coffee & veg snacks followed by authentic Dal Baati Churma & multi-cuisine dinner.',
  },
  {
    icon: Sparkles,
    title: 'DJ & Group Celebrations',
    desc: 'Lively folk-to-DJ evening atmosphere perfect for couples, families, and group celebrations.',
  },
];

export function CulturalEveningSection() {
  return (
    <section
      id="entertainment"
      className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-[92%] max-w-[1380px]">
        {/* Centered Header */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mb-2.5 block font-sans text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C99A5B]">
            BEST ENTERTAINMENT CAMP
          </span>
          <h2 className="font-serif text-[34px] sm:text-[44px] md:text-[50px] font-normal leading-[1.1] text-[#241C17]">
            Rajasthani Folk Night, Bonfire &amp; Dining
          </h2>
          <p className="mt-3 font-sans text-[13.5px] font-light leading-[1.75] text-[#666]">
            As sunset paints the Sam Sand Dunes gold, Velvet Sand Resort comes alive with traditional Marwari music, Kalbeliya dance, bonfire warmth, and authentic desert dining.
          </p>
        </div>

        {/* Full-Height Aligned Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Stretches to match right panel height exactly */}
          <div className="lg:col-span-7 flex flex-col gap-4 h-full">
            <div className="relative overflow-hidden rounded-2xl shadow-[0_18px_45px_rgba(36,28,23,0.12)] min-h-[280px] sm:min-h-[340px] flex-[1.35]">
              <img
                src={folkDanceImg}
                alt="Live Kalbeliya Folk Dance and Bonfire at Velvet Sand Resort"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <span className="block font-sans text-[9px] font-semibold uppercase tracking-[0.22em] text-[#E8D3AE]">
                  EVERY EVENING AT THE CAMP
                </span>
                <p className="font-serif text-[22px] sm:text-[26px] text-white leading-tight">
                  Live Cultural Show &amp; Starlit Bonfire
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 flex-1 min-h-[190px] sm:min-h-[220px]">
              <div className="overflow-hidden rounded-2xl shadow-sm h-full">
                <img
                  src={campNightImg}
                  alt="Velvet Sand Resort Illuminated at Night"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="overflow-hidden rounded-2xl shadow-sm h-full">
                <img
                  src={dinnerDunesImg}
                  alt="Rajasthani Desert Dining at Sam Sand Dunes"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* Right: Structured Highlights Panel */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-[#C99A5B]/25 bg-[#FAF5EC] p-6 sm:p-8 h-full">
            <div>
              <span className="block font-sans text-[9.5px] font-semibold uppercase tracking-[0.25em] text-[#C99A5B] mb-2">
                EVENING SCHEDULE &amp; HIGHLIGHTS
              </span>
              <h3 className="font-serif text-[28px] sm:text-[32px] font-normal text-[#241C17] leading-tight mb-6">
                An Unforgettable Thar Evening
              </h3>

              <div className="space-y-4">
                {entertainmentHighlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-4 rounded-xl bg-white p-4 border border-[#C99A5B]/15 shadow-sm"
                    >
                      <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FAF5EC] text-[#C99A5B]">
                        <Icon size={17} />
                      </div>
                      <div>
                        <h4 className="font-serif text-[19px] text-[#241C17] leading-snug">
                          {item.title}
                        </h4>
                        <p className="mt-1 font-sans text-[12px] font-light leading-relaxed text-[#666]">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#C99A5B]/20">
              <a
                href={getWhatsAppUrl(
                  `Hello ${RESORT.name}, I would like to book an AC Swiss Tent stay with Cultural Folk Dance & Dinner.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#241C17] hover:bg-[#C99A5B] text-white px-6 py-3.5 font-sans text-[10.5px] font-semibold uppercase tracking-[0.2em] transition-colors"
              >
                <span>Reserve Evening Camp Stay</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
