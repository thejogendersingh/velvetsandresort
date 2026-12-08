import { Phone, Mail, MapPin, MessageCircle, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/common/SEO';
import { RESORT, getWhatsAppUrl } from '../config/resort';

const services = [
  '⛺ 18 AC Swiss Tents at Sam Sand Dunes',
  '❄️ 10 Luxury AC Tents with Mini Fridge',
  '🌬️ 8 Classic AC Swiss Tents (No Fridge)',
  '🐪 Sunset & Sunrise Camel Safari',
  '🚙 4x4 Jeep Dune Bashing Safari',
  '🔥 Kalbeliya Folk Dance & Bonfire Night',
  '🍽️ Authentic Rajasthani Buffet Dinner & Breakfast',
  '📍 Kuldhara, Jaisalmer Fort & Sightseeing Tours',
  '👨‍👩‍👧‍👦 Couple, Family & Group Camp Bookings',
];

export function ContactPage() {
  const whatsappNumber = RESORT.phoneDisplay;
  const whatsappUrl = getWhatsAppUrl(
    `Hello ${RESORT.name}, I would like to book an AC Swiss Tent at Sam Sand Dunes, Jaisalmer.`
  );

  const mapQuery = RESORT.fullAddress;
  const mapEmbedUrl =
    'https://www.google.com/maps?q=' + encodeURIComponent(mapQuery) + '&output=embed';

  const contactJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: `Contact ${RESORT.name}`,
    description:
      'Contact Velvet Sand Resort at Sam Sand Dunes, Jaisalmer for AC Swiss Tent bookings, camel & jeep safari, and desert camp packages.',
    url: `${RESORT.domain}/contact`,
    mainEntity: {
      '@type': 'Resort',
      name: RESORT.name,
      telephone: '+91-9587268024',
      email: RESORT.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Sam Sand Dunes, Kanoi-Sam Road',
        addressLocality: 'Jaisalmer',
        addressRegion: 'Rajasthan',
        postalCode: '345001',
        addressCountry: 'IN',
      },
    },
  };

  return (
    <div className="pt-28 pb-20 bg-[#FAF7F2] min-h-screen text-[#241C17]">
      <SEO
        title={`Contact ${RESORT.name} | Sam Sand Dunes, Jaisalmer`}
        description="Book 18 AC Swiss Tents at Velvet Sand Resort, Sam Sand Dunes, Jaisalmer. Call or WhatsApp +91 95872 68024 or email velvetsandresort@gmail.com."
        keywords="contact velvet sand resort, Sam Sand Dunes camp booking, Jaisalmer Swiss tent booking, desert camp phone number Jaisalmer"
        canonical={`${RESORT.domain}/contact`}
        jsonLd={contactJsonLd}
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
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 mb-3 bg-[#FAF5EC] border border-[#C99A5B]/30 px-4 py-1.5 rounded-full">
            <span className="w-2 h-2 rounded-full bg-[#C99A5B]" />
            <span className="font-sans text-[10px] font-semibold tracking-[0.25em] text-[#8A6A4A] uppercase">
              GET IN TOUCH
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#241C17] font-normal leading-tight">
            Contact {RESORT.name}
          </h1>
          <p className="mt-3 font-sans text-[13.5px] text-[#666] leading-relaxed">
            Sam Sand Dunes, Jaisalmer, Rajasthan — 18 AC Swiss Tents (10 with Mini Fridge &amp; 8 Classic AC Tents), Camel &amp; Jeep Safaris, and Cultural Desert Evenings.
          </p>
        </div>

        {/* 2-Column Info & Services */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14">
          {/* Left: Contact Info Cards */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#FAF5EC] border border-[#C99A5B]/30 flex items-center justify-center text-[#C99A5B] shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <span className="block font-sans text-[9px] font-bold tracking-widest uppercase text-[#8A6A4A] mb-1">
                    DIRECT CALL &amp; WHATSAPP
                  </span>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-sans text-xl font-bold text-[#241C17] hover:text-[#C99A5B] transition-colors"
                  >
                    {whatsappNumber}
                  </a>
                  <p className="font-sans text-[11px] text-gray-500 mt-1">
                    Available 24/7 for instant tent availability &amp; safari bookings.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#FAF5EC] border border-[#C99A5B]/30 flex items-center justify-center text-[#C99A5B] shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <span className="block font-sans text-[9px] font-bold tracking-widest uppercase text-[#8A6A4A] mb-1">
                    EMAIL ASSISTANCE
                  </span>
                  <a
                    href={`mailto:${RESORT.email}`}
                    className="font-sans text-[14px] font-semibold text-[#241C17] hover:text-[#C99A5B] transition-colors"
                  >
                    {RESORT.email}
                  </a>
                  <p className="font-sans text-[11px] text-gray-500 mt-1">
                    Send us your group booking, family stay, or custom desert package inquiry.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#FAF5EC] border border-[#C99A5B]/30 flex items-center justify-center text-[#C99A5B] shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <span className="block font-sans text-[9px] font-bold tracking-widest uppercase text-[#8A6A4A] mb-1">
                    CAMP LOCATION
                  </span>
                  <p className="font-sans text-[13px] text-[#241C17] font-medium leading-relaxed">
                    {RESORT.fullAddress}
                  </p>
                </div>
              </div>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#C99A5B] hover:bg-[#B88A4E] text-white py-3.5 rounded-xl font-sans text-[11px] font-bold tracking-widest uppercase transition-colors shadow-md"
            >
              <MessageCircle size={15} />
              <span>Connect on WhatsApp Instantly</span>
            </a>
          </div>

          {/* Right: Key Services & Map */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-2xl border border-[#E8DFC8] p-6 sm:p-8 shadow-sm">
              <span className="font-sans text-[10px] font-bold tracking-[0.25em] uppercase text-[#C99A5B] block mb-2">
                WHAT WE OFFER
              </span>
              <h3 className="font-serif text-2xl text-[#241C17] font-normal mb-4">
                Desert Camp &amp; Safari Experiences
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {services.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-[#FAF7F2] rounded-xl border border-[#E8DFC8] text-[12px] font-sans font-medium text-[#241C17]"
                  >
                    {item}
                  </div>
                ))}
              </div>

              <div className="rounded-xl overflow-hidden border border-[#E8DFC8] aspect-[16/9]">
                <iframe
                  title={`${RESORT.name} Location Map`}
                  src={mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
