import { ArrowUpRight } from 'lucide-react';
import camelRideImg from '../../assets/places/velvet-camel-safari.jpg';
import jeepSafariImg from '../../assets/places/jeep-safari.webp';
import sunsetPhotoImg from '../../assets/places/sunset-photo.webp';
import kuldharaImg from '../../assets/places/kuldhara.webp';
import jaisalmerFortImg from '../../assets/places/jaisalmer-fort.webp';
import gadisarLakeImg from '../../assets/places/gadisar-lake.webp';
import { RESORT, getWhatsAppUrl } from '../../config/resort';

const experiences = [
  {
    tag: 'SIGNATURE SAFARI',
    title: 'Sunset Camel Safari',
    subtitle: 'Ride across the golden Sam Sand Dunes at sunset and sunrise.',
    image: camelRideImg,
  },
  {
    tag: 'THRILLING ADVENTURE',
    title: '4x4 Jeep Dune Bashing',
    subtitle: 'High-energy open-jeep safari over towering desert dunes.',
    image: jeepSafariImg,
  },
  {
    tag: 'GOLDEN HOUR',
    title: 'Sunset Point & Photography',
    subtitle: 'Uninterrupted panoramic views of the Thar Desert horizon.',
    image: sunsetPhotoImg,
  },
  {
    tag: 'HERITAGE EXCURSION',
    title: 'Kuldhara Haunted Village',
    subtitle: 'Explore the historic 13th-century abandoned village near Sam.',
    image: kuldharaImg,
  },
  {
    tag: 'ROYAL LANDMARK',
    title: 'Jaisalmer Fort (Sonar Quila)',
    subtitle: 'Guided sightseeing of the iconic living golden fort & havelis.',
    image: jaisalmerFortImg,
  },
  {
    tag: 'SCENIC OASIS',
    title: 'Gadisar Lake & City Tour',
    subtitle: 'Peaceful sandstone pavilions and heritage city exploration.',
    image: gadisarLakeImg,
  },
];

export function ActivitiesSection() {
  return (
    <section
      id="experiences"
      className="relative overflow-hidden bg-[#F7F2E8] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-[92%] max-w-[1380px]">
        {/* Centered Header */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mb-2.5 block font-sans text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C99A5B]">
            DESERT SAFARIS &amp; ACTIVITIES
          </span>
          <h2 className="font-serif text-[34px] sm:text-[44px] md:text-[50px] font-normal leading-[1.1] text-[#241C17]">
            Explore Sam Sand Dunes &amp; Jaisalmer
          </h2>
          <p className="mt-3 font-sans text-[13.5px] font-light leading-[1.75] text-[#666]">
            From peaceful sunset camel treks and thrilling 4x4 jeep dune bashing to historic Jaisalmer sightseeing, we arrange every desert adventure seamlessly.
          </p>
        </div>

        {/* Balanced 3x2 Large Visual Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {experiences.map((exp) => (
            <a
              key={exp.title}
              href={getWhatsAppUrl(
                `Hello ${RESORT.name}, I would like to enquire about ${exp.title} at Sam Sand Dunes.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="group overflow-hidden rounded-none border border-[#C99A5B]/20 bg-white shadow-[0_12px_32px_rgba(36,28,23,0.06)] transition-all duration-300 hover:border-[#C99A5B]/60 hover:-translate-y-1 flex flex-col"
            >
              <div className="relative h-[240px] sm:h-[260px] overflow-hidden bg-[#241C17]">
                <img
                  src={exp.image}
                  alt={exp.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                <span className="absolute top-4 left-4 bg-white/95 px-3 py-1 font-sans text-[9px] font-semibold uppercase tracking-[0.18em] text-[#241C17]">
                  {exp.tag}
                </span>
              </div>

              <div className="p-6 flex items-end justify-between gap-4 flex-1">
                <div>
                  <h3 className="font-serif text-[24px] font-normal text-[#241C17] leading-snug group-hover:text-[#A95F3D] transition-colors">
                    {exp.title}
                  </h3>
                  <p className="mt-1.5 font-sans text-[12.5px] font-light leading-relaxed text-[#666]">
                    {exp.subtitle}
                  </p>
                </div>

                <span className="shrink-0 flex h-9 w-9 items-center justify-center rounded-full border border-[#C99A5B]/35 bg-[#FAF5EC] text-[#C99A5B] group-hover:bg-[#C99A5B] group-hover:text-white transition-colors">
                  <ArrowUpRight size={15} />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
