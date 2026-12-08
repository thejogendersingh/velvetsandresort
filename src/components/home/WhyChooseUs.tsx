import { ShieldCheck, Sparkles, Flame, UtensilsCrossed, Star, MapPin } from 'lucide-react';

const highlights = [
  {
    icon: MapPin,
    title: 'Prime Sam Sand Dunes Location',
    desc: 'Set right beside the golden dunes of Sam with peaceful desert views, away from crowded highway noise.',
  },
  {
    icon: Sparkles,
    title: '18 Sanitized AC Swiss Tents',
    desc: 'All 18 tents are air-conditioned with attached modern bathrooms — 10 with personal Mini Fridge and 8 Classic AC Tents.',
  },
  {
    icon: Flame,
    title: 'Kalbeliya Folk Dance & Bonfire',
    desc: 'Every evening comes alive with traditional Rajasthani music, Kalbeliya dance, and a warm bonfire under the stars.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Authentic Rajasthani Dining',
    desc: 'Enjoy evening tea & snacks, traditional Dal Baati Churma buffet dinner, and fresh morning breakfast.',
  },
  {
    icon: ShieldCheck,
    title: 'Safe for Couples & Families',
    desc: '24/7 camp caretaker, gated camp perimeter, ample private parking, and warm family-friendly hospitality.',
  },
];

const reviews = [
  {
    name: 'Aarav & Meera Sharma',
    trip: 'Couple Stay · Luxury AC Tent',
    quote:
      'Clean AC Swiss tent with mini fridge, unforgettable sunset camel safari, and the folk dance evening by the bonfire was magical.',
  },
  {
    name: 'Vikramjit Singh',
    trip: 'Family Trip · Sam Sand Dunes',
    quote:
      'Velvet Sand Resort felt warm and safe for our whole family. Food was delicious and the staff arranged our jeep dune bashing smoothly.',
  },
  {
    name: 'Neha Kulkarni',
    trip: 'Group Tour · 6 Tents Booked',
    quote:
      'Great location near Sam Sand Dunes, spotless washrooms, and super responsive hospitality from booking to checkout.',
  },
];

export function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-[92%] max-w-[1380px]">
        {/* Header */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mb-3 block font-sans text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C99A5B]">
            WHY VELVET SAND RESORT
          </span>
          <h2 className="font-serif text-[34px] font-normal leading-[1.12] text-[#241C17] sm:text-[42px] md:text-[48px]">
            Hospitality Crafted for the Thar Desert
          </h2>
          <p className="mt-3 font-sans text-[13px] font-light leading-[1.75] text-[#666]">
            Trusted by couples, families, and group travellers visiting Sam Sand Dunes, Jaisalmer.
          </p>
        </div>

        {/* Perks Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-xl border border-[#C99A5B]/20 bg-[#FAF5EC] p-6 transition-all duration-300 hover:border-[#C99A5B]/55 hover:shadow-[0_12px_32px_rgba(36,28,23,0.06)]"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#C99A5B]/35 bg-white text-[#C99A5B]">
                  <Icon size={18} strokeWidth={1.4} />
                </div>
                <h3 className="font-serif text-[20px] font-normal leading-snug text-[#241C17]">
                  {item.title}
                </h3>
                <p className="mt-2 font-sans text-[12px] font-light leading-[1.7] text-[#666]">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Guest Reviews */}
        <div className="mt-14 border-t border-[#241C17]/10 pt-12">
          <div className="mb-8 flex flex-col items-center justify-between gap-3 sm:flex-row">
            <div>
              <span className="block font-sans text-[9.5px] font-semibold uppercase tracking-[0.28em] text-[#C99A5B]">
                GUEST EXPERIENCES
              </span>
              <h3 className="mt-1 font-serif text-[28px] font-normal text-[#241C17] sm:text-[32px]">
                Words from Our Desert Guests
              </h3>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C99A5B]/30 bg-[#FAF5EC] px-4 py-2">
              <div className="flex text-[#C99A5B]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={13} fill="#C99A5B" />
                ))}
              </div>
              <span className="font-sans text-[11px] font-medium text-[#241C17]">
                4.9 / 5 Guest Rating
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {reviews.map((rev) => (
              <div
                key={rev.name}
                className="rounded-xl border border-[#241C17]/10 bg-[#FAF5EC]/70 p-6"
              >
                <div className="mb-3 flex text-[#C99A5B]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} fill="#C99A5B" />
                  ))}
                </div>
                <p className="font-serif text-[16px] italic leading-relaxed text-[#241C17]/85">
                  &ldquo;{rev.quote}&rdquo;
                </p>
                <div className="mt-4 border-t border-[#241C17]/10 pt-3">
                  <p className="font-sans text-[12px] font-semibold text-[#241C17]">
                    {rev.name}
                  </p>
                  <p className="font-sans text-[10px] uppercase tracking-[0.15em] text-[#C99A5B]">
                    {rev.trip}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
