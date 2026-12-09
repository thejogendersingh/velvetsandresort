import { CheckCircle2, MessageCircle, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/common/SEO';
import luxuryTentImg from '../assets/room.jpeg';
import campStayImg from '../assets/room2.jpeg';
import { RESORT, getWhatsAppUrl } from '../config/resort';

const tentCategories = [
  {
    id: 'luxury-ac-mini-fridge',
    name: 'Luxury AC Swiss Tent (With Mini Fridge)',
    image: luxuryTentImg,
    count: '10 Tents Available',
    description:
      'Spacious desert Swiss tent featuring split Air Conditioning and a personal in-tent Mini Fridge for extra comfort at Sam Sand Dunes.',
    features: [
      'Air Conditioning (AC)',
      'In-Tent Mini Fridge',
      'King Size Double Bed with Fresh Linens',
      'Attached Modern Washroom (Hot & Cold Water)',
      'Private Sit-Out & Camp Lawn View',
      'Evening Tea/Snacks, Folk Dance, Bonfire & Dinner',
    ],
    badge: '10 TENTS · WITH MINI FRIDGE',
  },
  {
    id: 'classic-ac-tent',
    name: 'Classic AC Swiss Tent',
    image: campStayImg,
    count: '8 Tents Available',
    description:
      'Traditional Rajasthani Swiss tent with full Air Conditioning and attached modern washroom (without Mini Fridge).',
    features: [
      'Air Conditioning (AC)',
      'Standard AC Tent (No Mini Fridge)',
      'Comfortable Double Bed',
      'Attached Clean Washroom (Hot & Cold Water)',
      'Traditional Desert Camp Interiors',
      'Evening Tea/Snacks, Folk Dance, Bonfire & Dinner',
    ],
    badge: '8 TENTS · STANDARD AC',
  },
];

const stayInclusions = [
  '18 Total AC Swiss Tents at Sam Sand Dunes',
  '10 Tents with Mini Fridge & 8 Classic AC Tents',
  'Traditional Rajasthani Welcome (Tikka & Aarti)',
  'Live Kalbeliya Folk Dance & Bonfire Night',
  'Rajasthani Buffet Dinner & Morning Breakfast',
  'Camel & Jeep Safari Booking Assistance',
];

export function HotelPage() {
  const stayJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Resort',
    name: RESORT.name,
    description:
      '18 AC Swiss Tents at Sam Sand Dunes, Jaisalmer — 10 Luxury AC Tents with Mini Fridge and 8 Classic AC Swiss Tents.',
    url: `${RESORT.domain}/hotel`,
    telephone: '+91-9587268024',
    email: RESORT.email,
    numberOfRooms: 18,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Sam Sand Dunes, Kanoi-Sam Road',
      addressLocality: 'Jaisalmer',
      addressRegion: 'Rajasthan',
      postalCode: '345001',
      addressCountry: 'IN',
    },
  };

  return (
    <div className="pt-28 pb-20 bg-[#FAF7F2] min-h-screen text-[#241C17]">
      <SEO
        title={`18 AC Swiss Tents | ${RESORT.name} Sam Sand Dunes`}
        description="Book AC Swiss Tents at Velvet Sand Resort, Sam Sand Dunes, Jaisalmer. 10 Luxury AC Tents with Mini Fridge and 8 Classic AC Swiss Tents."
        keywords="AC Swiss tent Jaisalmer, Velvet Sand Resort tents, Sam Sand Dunes camp stay, mini fridge tent Jaisalmer"
        canonical={`${RESORT.domain}/hotel`}
        jsonLd={stayJsonLd}
      />
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-12">
        {/* Back Link */}
        <div className="mb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[11px] font-sans font-bold tracking-widest uppercase text-[#8A6A4A] hover:text-[#241C17] transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 mb-3 bg-[#FAF5EC] border border-[#C99A5B]/30 px-4 py-1.5 rounded-full">
            <span className="w-2 h-2 rounded-full bg-[#C99A5B]" />
            <span className="font-sans text-[10px] font-semibold tracking-[0.25em] text-[#8A6A4A] uppercase">
              {RESORT.name.toUpperCase()} · SWISS TENTS
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#241C17] font-normal leading-tight">
            Our 18 AC Swiss Tents at Sam Sand Dunes
          </h1>
          <p className="mt-3 font-sans text-[13.5px] text-[#666] leading-relaxed">
            Every Swiss Tent at Velvet Sand Resort comes with Air Conditioning — 10 tents include a personal Mini Fridge, and 8 are Classic AC Swiss Tents.
          </p>
        </div>

        {/* Tent Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-14">
          {tentCategories.map((tent) => (
            <div
              key={tent.id}
              className="bg-white rounded-2xl border border-[#E8DFC8] overflow-hidden shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="relative h-64 sm:h-72 overflow-hidden">
                  <img
                    src={tent.image}
                    alt={tent.name}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-4 left-4 bg-[#241C17]/85 text-[#E8D3AE] px-3 py-1 rounded-full font-sans text-[9.5px] font-semibold tracking-[0.18em] uppercase">
                    {tent.badge}
                  </span>
                </div>

                <div className="p-6 sm:p-8">
                  <span className="block font-sans text-[10px] font-bold tracking-[0.2em] uppercase text-[#C99A5B] mb-1">
                    {tent.count}
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl text-[#241C17] mb-2">
                    {tent.name}
                  </h2>
                  <p className="font-sans text-[13px] text-[#666] leading-relaxed mb-5">
                    {tent.description}
                  </p>

                  <ul className="space-y-2.5 mb-6">
                    {tent.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2 text-[12.5px] text-gray-700 font-sans">
                        <CheckCircle2 size={15} className="text-[#C99A5B] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 pb-6 sm:px-8 sm:pb-8">
                <a
                  href={getWhatsAppUrl(
                    `Hello ${RESORT.name}, I would like to book the ${tent.name} at Sam Sand Dunes, Jaisalmer.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#241C17] hover:bg-[#C99A5B] text-white py-3.5 rounded-xl font-sans text-[11px] font-bold tracking-widest uppercase transition-colors"
                >
                  <MessageCircle size={15} />
                  <span>Book on WhatsApp</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Camp Inclusions */}
        <div className="bg-white rounded-2xl border border-[#E8DFC8] p-6 sm:p-8 shadow-sm">
          <h3 className="font-serif text-2xl text-[#241C17] mb-4">
            Included with Every Swiss Tent Stay
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {stayInclusions.map((inc, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2.5 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] px-4 py-3 font-sans text-[12.5px] text-[#241C17]"
              >
                <CheckCircle2 size={15} className="text-[#C99A5B] shrink-0" />
                <span>{inc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
