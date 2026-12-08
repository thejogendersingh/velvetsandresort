import { RESORT, getWhatsAppUrl } from '../../config/resort';

const partners = [
  {
    name: 'agoda',
    color: '#E12D39',
    sub: '•••••',
    subColors: ['#E12D39', '#F5A623', '#00A651', '#8E44AD', '#0088CC'],
  },
  {
    name: 'Booking.com',
    color: '#003580',
  },
  {
    name: 'makemytrip',
    color: '#D9381E',
  },
  {
    name: 'goibibo',
    color: '#EF6614',
  },
  {
    name: 'Tripadvisor',
    color: '#00AF87',
  },
  {
    name: 'airbnb',
    color: '#FF5A5F',
  },
  {
    name: 'Expedia',
    color: '#1C3B70',
  },
];

function PartnerWordmark({ partner }: { partner: (typeof partners)[number] }) {
  return (
    <a
      href={getWhatsAppUrl(
        `Hello ${RESORT.name}, I saw your listing on ${partner.name} and would like to check Swiss Tent availability.`
      )}
      target="_blank"
      rel="noopener noreferrer"
      title={`Book ${RESORT.name} on ${partner.name}`}
      className="group inline-flex flex-col items-center justify-center px-6 sm:px-10 py-3 transition-transform duration-300 hover:scale-105 shrink-0"
    >
      {partner.name === 'agoda' && (
        <div className="flex flex-col items-center">
          <span className="font-sans text-[26px] sm:text-[32px] font-extrabold tracking-tight text-[#241C17] group-hover:text-[#E12D39] transition-colors leading-none">
            agoda
          </span>
          <div className="mt-1.5 flex items-center gap-1.5">
            {partner.subColors?.map((c, idx) => (
              <span
                key={idx}
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
        </div>
      )}

      {partner.name === 'Booking.com' && (
        <span className="font-sans text-[22px] sm:text-[26px] font-extrabold tracking-tight leading-none">
          <span className="text-[#003580]">Booking</span>
          <span className="text-[#009FE3]">.com</span>
        </span>
      )}

      {partner.name === 'makemytrip' && (
        <span className="font-sans text-[22px] sm:text-[26px] font-extrabold tracking-tight leading-none">
          <span className="text-[#241C17]">make</span>
          <span className="inline-block rounded bg-[#D9381E] px-1.5 py-0.5 text-white text-[18px] sm:text-[21px] mx-0.5">
            my
          </span>
          <span className="text-[#241C17]">trip</span>
        </span>
      )}

      {partner.name === 'goibibo' && (
        <span className="font-sans text-[24px] sm:text-[28px] font-extrabold tracking-tight leading-none">
          <span className="text-[#EF6614]">go</span>
          <span className="text-[#2276E3]">ibibo</span>
        </span>
      )}

      {partner.name === 'Tripadvisor' && (
        <div className="inline-flex items-center gap-2">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#34E0A1] text-[#171310] font-bold text-[14px]">
            ◉
          </span>
          <span className="font-sans text-[22px] sm:text-[25px] font-bold tracking-tight text-[#241C17] leading-none">
            Tripadvisor
          </span>
        </div>
      )}

      {partner.name === 'airbnb' && (
        <span className="font-sans text-[25px] sm:text-[29px] font-bold tracking-tight text-[#FF5A5F] leading-none">
          airbnb
        </span>
      )}

      {partner.name === 'Expedia' && (
        <span className="font-sans text-[23px] sm:text-[27px] font-extrabold tracking-tight text-[#1C3B70] leading-none">
          Expedia
        </span>
      )}
    </a>
  );
}

export function BookingPartnersCarousel() {
  return (
    <section
      id="book-on"
      className="relative overflow-hidden bg-[#FAF5EC] py-12 sm:py-16 border-y border-[#C99A5B]/20"
    >
      <div className="mx-auto w-[92%] max-w-[1380px]">
        {/* Centered Header */}
        <div className="mx-auto mb-9 max-w-2xl text-center">
          <span className="mb-2 block font-sans text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C99A5B]">
            BOOK ONLINE
          </span>
          <h2 className="font-serif text-[32px] sm:text-[40px] font-normal leading-tight text-[#241C17]">
            Find &amp; Book Us On Leading Platforms
          </h2>
        </div>
      </div>

      {/* Box-free Continuous Logo Carousel */}
      <div className="relative w-full overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28 bg-gradient-to-r from-[#FAF5EC] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28 bg-gradient-to-l from-[#FAF5EC] to-transparent" />

        <div className="flex w-max items-center animate-[marqueeScroll_26s_linear_infinite] hover:[animation-play-state:paused]">
          {[...partners, ...partners].map((partner, idx) => (
            <PartnerWordmark key={`${partner.name}-${idx}`} partner={partner} />
          ))}
        </div>
      </div>
    </section>
  );
}
