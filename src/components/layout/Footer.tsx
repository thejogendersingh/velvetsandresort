import { BrandLogo } from '../common/BrandLogo';
import { RESORT, getWhatsAppUrl } from '../../config/resort';

export function Footer() {
  const whatsappNumber = RESORT.phoneDisplay;

  const whatsappUrl = getWhatsAppUrl(
    `Hello ${RESORT.name}, I would like to enquire about Swiss Tent booking at Sam Sand Dunes, Jaisalmer.`
  );

  const mapQuery = RESORT.fullAddress;

  const googleMapsUrl =
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent(mapQuery);

  const mapEmbedUrl =
    'https://www.google.com/maps?q=' +
    encodeURIComponent(mapQuery) +
    '&output=embed';

  return (
    <footer
      id="contact"
      className="
        relative
        overflow-hidden
        border-t
        border-[#241C17]/10
        bg-[#F7F2E8]
        text-[#241C17]
      "
    >
      <div className="mx-auto w-[92%] max-w-[1380px]">

        {/* =====================================================
            MAIN FOOTER CONTENT
            ===================================================== */}

        <div
          className="
            grid
            grid-cols-1
            gap-12
            py-14
            sm:py-16
            md:grid-cols-12
            md:gap-10
            lg:gap-16
            lg:py-20
          "
        >

          {/* =================================================
              BRAND
              ================================================= */}

          <div className="md:col-span-5">

            <div className="mb-5">
              <BrandLogo variant="dark" />
            </div>

            <p
              className="
                max-w-[430px]
                font-sans
                text-[13px]
                font-light
                leading-[1.8]
                text-[#241C17]/65
                sm:text-[13.5px]
              "
            >
              An authentic desert camp resort nestled in the golden dunes of Sam,
              Jaisalmer. Featuring 18 AC Swiss Tents (10 with Mini Fridge &amp; 8
              Classic AC Tents), camel &amp; jeep safaris, and Rajasthani folk
              evenings under the Thar stars.
            </p>

            <span
              className="
                mt-5
                block
                font-sans
                text-[9px]
                font-semibold
                uppercase
                tracking-[0.28em]
                text-[#C99A5B]
              "
            >
              18 AC SWISS TENTS • DESERT SAFARI • CULTURAL NIGHTS
            </span>

          </div>

          {/* =================================================
              EXPLORE
              ================================================= */}

          <div className="md:col-span-3">

            <h4
              className="
                mb-5
                font-sans
                text-[10px]
                font-semibold
                uppercase
                tracking-[0.28em]
                text-[#C99A5B]
              "
            >
              EXPLORE
            </h4>

            <nav>
              <ul
                className="
                  space-y-2.5
                  font-serif
                  text-[16px]
                  text-[#241C17]/80
                "
              >
                <li>
                  <a
                    href="/#stay"
                    className="transition-colors duration-300 hover:text-[#C99A5B]"
                  >
                    18 AC Swiss Tents
                  </a>
                </li>

                <li>
                  <a
                    href="/#experiences"
                    className="transition-colors duration-300 hover:text-[#C99A5B]"
                  >
                    Desert Safari &amp; Folk Night
                  </a>
                </li>

                <li>
                  <a
                    href="/#tours"
                    className="transition-colors duration-300 hover:text-[#C99A5B]"
                  >
                    Camp Packages
                  </a>
                </li>

                <li>
                  <a
                    href="/#book-on"
                    className="transition-colors duration-300 hover:text-[#6E2E26]"
                  >
                    Book Online Partners
                  </a>
                </li>

                <li>
                  <a
                    href="/#gallery"
                    className="transition-colors duration-300 hover:text-[#6E2E26]"
                  >
                    Gallery
                  </a>
                </li>

                <li>
                  <a
                    href="#contact"
                    className="transition-colors duration-300 hover:text-[#C99A5B]"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </nav>

          </div>

          {/* =================================================
              CONTACT
              ================================================= */}

          <div className="md:col-span-4">

            <h4
              className="
                mb-5
                font-sans
                text-[10px]
                font-semibold
                uppercase
                tracking-[0.28em]
                text-[#C99A5B]
              "
            >
              CONTACT
            </h4>

            <div className="space-y-4">

              {/* Phone */}

              <div>

                <span
                  className="
                    mb-1
                    block
                    font-sans
                    text-[9px]
                    font-medium
                    uppercase
                    tracking-[0.2em]
                    text-[#241C17]/45
                  "
                >
                  DIRECT LINE & WHATSAPP
                </span>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    font-sans
                    text-[14px]
                    font-medium
                    text-[#241C17]
                    transition-colors
                    duration-300
                    hover:text-[#C99A5B]
                  "
                >
                  {whatsappNumber}
                </a>

              </div>

              {/* Email */}

              <div>

                <span
                  className="
                    mb-1
                    block
                    font-sans
                    text-[9px]
                    font-medium
                    uppercase
                    tracking-[0.2em]
                    text-[#241C17]/45
                  "
                >
                  EMAIL ENQUIRY
                </span>

                <a
                  href={`mailto:${RESORT.email}`}
                  className="
                    font-sans
                    text-[13px]
                    text-[#241C17]/75
                    transition-colors
                    duration-300
                    hover:text-[#C99A5B]
                  "
                >
                  {RESORT.email}
                </a>

              </div>

              {/* Location */}

              <div>

                <span
                  className="
                    mb-1
                    block
                    font-sans
                    text-[9px]
                    font-medium
                    uppercase
                    tracking-[0.2em]
                    text-[#241C17]/45
                  "
                >
                  LOCATION
                </span>

                <p
                  className="
                    max-w-[360px]
                    font-sans
                    text-[13px]
                    font-light
                    leading-[1.65]
                    text-[#241C17]/70
                  "
                >
                  {RESORT.fullAddress}
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* =====================================================
            MAP SECTION
            ===================================================== */}

        <div className="border-t border-[#241C17]/10 pt-8 sm:pt-10">

          {/* Map heading */}

          <div
            className="
              mb-5
              flex
              flex-col
              gap-4
              sm:flex-row
              sm:items-end
              sm:justify-between
            "
          >

            <div>

              <span
                className="
                  mb-2
                  block
                  font-sans
                  text-[9px]
                  font-semibold
                  uppercase
                  tracking-[0.3em]
                  text-[#C99A5B]
                "
              >
                FIND US
              </span>

              <h3
                className="
                  font-serif
                  text-[28px]
                  font-normal
                  leading-none
                  text-[#241C17]
                  sm:text-[32px]
                "
              >
                Find {RESORT.name} at Sam Sand Dunes
              </h3>

            </div>

            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="
                group
                inline-flex
                w-fit
                items-center
                gap-2
                border-b
                border-[#C99A5B]
                pb-1.5
                font-sans
                text-[9px]
                font-semibold
                uppercase
                tracking-[0.22em]
                text-[#241C17]
                transition-colors
                duration-300
                hover:text-[#C99A5B]
              "
            >
              GET DIRECTIONS

              <span
                className="
                  text-[13px]
                  transition-transform
                  duration-300
                  group-hover:translate-x-0.5
                  group-hover:-translate-y-0.5
                "
              >
                ↗
              </span>
            </a>

          </div>

          {/* =================================================
              GOOGLE MAP
              ================================================= */}

          <div
            className="
              relative
              h-[280px]
              w-full
              overflow-hidden
              rounded-[8px]
              border
              border-[#241C17]/10
              bg-[#E8D3AE]
              shadow-[0_12px_35px_rgba(36,29,23,0.08)]
              sm:h-[330px]
              md:h-[370px]
            "
          >

            <iframe
              title={`${RESORT.name} Location Map`}
              src={mapEmbedUrl}
              width="100%"
              height="100%"
              style={{
                border: 0,
                filter: 'sepia(12%) saturate(78%) contrast(94%)',
              }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />

            {/* Small map label */}

            <div
              className="
                pointer-events-none
                absolute
                left-4
                top-4
                bg-[#F7F2E8]/95
                px-4
                py-2.5
                shadow-[0_5px_18px_rgba(36,29,23,0.12)]
                backdrop-blur-sm
                sm:left-5
                sm:top-5
              "
            >

              <span
                className="
                  block
                  font-sans
                  text-[8px]
                  font-semibold
                  uppercase
                  tracking-[0.22em]
                  text-[#C99A5B]
                "
              >
                {RESORT.name.toUpperCase()}
              </span>

              <span
                className="
                  mt-0.5
                  block
                  font-serif
                  text-[13px]
                  text-[#241C17]
                "
              >
                Sam Sand Dunes, Jaisalmer
              </span>

            </div>

          </div>

        </div>

        {/* =====================================================
            BOTTOM FOOTER
            ===================================================== */}

        <div
          className="
            mt-8
            flex
            flex-col
            items-center
            justify-between
            gap-3
            border-t
            border-[#241C17]/10
            py-6
            text-center
            sm:flex-row
            sm:text-left
          "
        >

          <p
            className="
              font-sans
              text-[10px]
              tracking-wide
              text-[#241C17]/55
            "
          >
            © {new Date().getFullYear()} {RESORT.name}. All Rights Reserved. • Designed &amp; Developed by{' '}
            <a
              href="https://truqod.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C99A5B] font-medium hover:underline underline-offset-2 transition-colors"
            >
              Truqod
            </a>
          </p>

          <p
            className="
              font-sans
              text-[9px]
              font-medium
              uppercase
              tracking-[0.25em]
              text-[#C99A5B]
            "
          >
            SAM SAND DUNES • JAISALMER • RAJASTHAN
          </p>

        </div>

      </div>
    </footer>
  );
}