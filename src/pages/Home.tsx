import { SEO } from '../components/common/SEO';
import { Hero } from '../components/home/Hero';
import { Intro } from '../components/home/Intro';
import { RoomsSection } from '../components/home/RoomsSection';
import { BookingPartnersCarousel } from '../components/home/BookingPartnersCarousel';
import { CulturalEveningSection } from '../components/home/CulturalEveningSection';
import { ActivitiesSection } from '../components/home/ActivitiesSection';
import { Gallery } from '../components/home/Gallery';
import { FinalCTA } from '../components/home/FinalCTA';
import { RESORT } from '../config/resort';

export function Home() {
  const homeJsonLd = {
    '@context': 'https://schema.org',
    '@type': ['Resort', 'Campground', 'LodgingBusiness'],
    name: RESORT.name,
    description:
      'Velvet Sand Resort at Sam Sand Dunes, Jaisalmer offers 18 AC Swiss Tents (10 with Mini Fridge and 8 Classic AC Tents), camel & jeep safari, folk dance, bonfire, and Rajasthani dining.',
    url: RESORT.domain,
    image: `${RESORT.domain}/og-image.jpg`,
    logo: `${RESORT.domain}/favicon.svg`,
    telephone: '+91-9587268024',
    email: RESORT.email,
    numberOfRooms: 18,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Sam Sand Dunes',
      addressLocality: 'Jaisalmer',
      addressRegion: 'Rajasthan',
      addressCountry: 'IN',
    },
  };

  return (
    <div className="bg-[#F7F2E8] text-[#241C17] overflow-hidden">
      <SEO
        title="Velvet Sand Resort | Luxury Desert Camp in Sam Sand Dunes, Jaisalmer"
        description="Stay at Velvet Sand Resort, Sam Sand Dunes, Jaisalmer. 18 AC Swiss Tents (10 with Mini Fridge & 8 Classic AC Tents), camel & jeep safari, Kalbeliya folk dance, and bonfire."
        keywords="Velvet Sand Resort, Sam Sand Dunes camp, Jaisalmer desert camp, AC Swiss tent Jaisalmer, camel safari Sam Sand Dunes, jeep safari Jaisalmer"
        canonical={`${RESORT.domain}/`}
        jsonLd={homeJsonLd}
      />

      {/* 1. Hero Banner + Quick Booking Bar */}
      <Hero />

      {/* 2. Relax In Our Camp (About) */}
      <Intro />

      {/* 3. Our 18 AC Swiss Tents (10 Mini Fridge + 8 Classic AC) */}
      <RoomsSection />

      {/* 4. Book Online Partners Carousel (Agoda, Booking.com, MakeMyTrip, etc.) */}
      <BookingPartnersCarousel />

      {/* 5. Best Entertainment Camp (Folk Dance & Bonfire) */}
      <CulturalEveningSection />

      {/* 6. Desert Safaris & Activities */}
      <ActivitiesSection />

      {/* 7. Camp Visual Gallery */}
      <Gallery />

      {/* 8. Final Desert CTA */}
      <FinalCTA />
    </div>
  );
}
