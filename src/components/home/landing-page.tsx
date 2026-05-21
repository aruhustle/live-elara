import Image from "next/image";
import Link from "next/link";
import { InquiryForm } from "./inquiry-form";
import { Navbar } from "./navbar";
import {
  brand,
  featuredStays,
  galleryImages,
  highlightedStay,
  INSTAGRAM_URL,
  navigation,
  reasons,
  services,
  testimonials,
  CALL_TO_BOOK_NUMBER,
  WHATSAPP_NUMBER,
} from "@/data/site";

export function LandingPage() {
  return (
    <div id="top" className="overflow-x-clip">
      <Navbar />

      <main>
        <section className="section-shell section-padding grid items-center gap-12 lg:grid-cols-[1.03fr_0.97fr] lg:gap-16">
          <div className="fade-up">
            <span className="eyebrow">Luxury Airbnb Living</span>
            <h1 className="mt-6 max-w-3xl font-heading text-[3.7rem] leading-[0.92] text-[color:var(--color-espresso)] sm:text-[5.2rem] lg:text-[6.4rem]">
              Live Above
              <br />
              Ordinary
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-[color:var(--color-ink)]/74 sm:text-lg">
              Curated Airbnb stays, serviced apartments, and premium short-term
              rentals designed for comfort, calm, and unforgettable living.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="#stays"
                className="inline-flex items-center justify-center rounded-full bg-[color:var(--color-primary)] px-7 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[color:var(--color-espresso)]"
              >
                Explore Stays
              </Link>
              <Link
                href="#owners"
                className="inline-flex items-center justify-center rounded-full border border-[rgba(91,58,46,0.16)] bg-white/70 px-7 py-4 text-sm font-semibold text-[color:var(--color-primary)] transition hover:-translate-y-0.5 hover:border-[rgba(185,155,107,0.7)] hover:bg-white"
              >
                List Your Property
              </Link>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                ["Signature Stay", "A single warm, design-led apartment"],
                ["Regional Presence", "Dehradun, Mussoorie, and Rishikesh"],
                ["Concierge Support", "Fast help before and during your stay"],
              ].map(([title, text], index) => (
                <div
                  key={title}
                  className={`luxury-card fade-up rounded-[1.8rem] p-5 ${index === 0 ? "fade-delay-1" : index === 1 ? "fade-delay-2" : "fade-delay-3"}`}
                >
                  <p className="font-heading text-2xl text-[color:var(--color-espresso)]">
                    {title}
                  </p>
                  <p className="mt-2 text-sm leading-7 text-[color:var(--color-ink)]/66">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative fade-up fade-delay-2">
            <div className="absolute left-4 top-8 hidden h-28 w-28 rounded-full border border-[rgba(185,155,107,0.28)] bg-white/40 blur-[2px] lg:block" />
            <div className="absolute -right-8 bottom-14 hidden h-36 w-36 rounded-full bg-[rgba(185,155,107,0.16)] blur-3xl lg:block" />

            <div className="luxury-card gold-ring relative overflow-hidden rounded-[2.4rem] p-4 sm:p-5 md:p-6">
              <div className="relative overflow-hidden rounded-[2rem]">
                <Image
                  src={brand.heroImage}
                  alt="Luxury ELARA stay interior"
                  width={1200}
                  height={900}
                  className="h-[25rem] w-full object-cover sm:h-[32rem] lg:h-[40rem]"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(43,26,20,0.42)] via-transparent to-[rgba(247,241,232,0.12)]" />
              </div>

              <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3 sm:inset-x-6 sm:bottom-6 sm:gap-4 md:inset-x-8 md:bottom-8">
                <div className="max-w-[calc(100%-9.25rem)] rounded-[1.8rem] border border-white/20 bg-[rgba(247,241,232,0.18)] p-5 text-white shadow-[0_18px_45px_rgba(43,26,20,0.18)] backdrop-blur-md sm:max-w-[17rem] md:max-w-[19rem] lg:max-w-[22rem]">
                  <p className="text-xs uppercase tracking-[0.32em] text-white/80">
                    Signature Stay
                  </p>
                  <p className="mt-3 font-heading text-[2.15rem] leading-[1.02] sm:text-[2.35rem]">
                    Dehradun Luxury Apartment
                  </p>
                  <p className="mt-2 text-sm leading-7 text-white/80">
                    Warm lighting, private comfort, and a boutique-style short
                    stay experience.
                  </p>
                </div>
                <div className="w-[9.25rem] shrink-0 rounded-[1.8rem] border border-[rgba(91,58,46,0.12)] bg-white/88 p-4 shadow-[0_16px_45px_rgba(43,26,20,0.12)] backdrop-blur-md sm:w-[10rem] md:w-[10.5rem]">
                  <p className="text-xs uppercase tracking-[0.32em] text-[color:var(--color-primary)]/65">
                    Starting From
                  </p>
                  <p className="mt-2 font-heading text-3xl text-[color:var(--color-espresso)]">
                    ₹6.8k
                  </p>
                  <p className="mt-1 text-sm text-[color:var(--color-ink)]/64">
                    Per night
                  </p>
                </div>
              </div>

              <div className="absolute left-5 top-5 hidden rounded-[1.8rem] border border-[rgba(91,58,46,0.12)] bg-white/88 p-4 shadow-[0_16px_45px_rgba(43,26,20,0.12)] backdrop-blur-md sm:block sm:w-[9rem] md:left-8 md:top-8 md:w-auto">
                <p className="text-xs uppercase tracking-[0.32em] text-[color:var(--color-primary)]/65">
                  Availability
                </p>
                <p className="mt-2 font-heading text-3xl text-[color:var(--color-espresso)]">
                  24/7
                </p>
                <p className="mt-1 text-sm text-[color:var(--color-ink)]/64">
                  Booking assistance
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="section-shell section-padding">
          <div className="grid gap-10 rounded-[2.4rem] border border-[rgba(91,58,46,0.1)] bg-[rgba(255,250,245,0.82)] p-8 shadow-[0_24px_80px_rgba(43,26,20,0.08)] lg:grid-cols-[0.95fr_1.05fr] lg:p-12">
            <div>
              <span className="eyebrow">About ELARA</span>
              <h2 className="mt-6 max-w-xl font-heading text-5xl leading-none text-[color:var(--color-espresso)] sm:text-6xl">
                Premium stays shaped around how people really want to travel.
              </h2>
            </div>
            <div className="space-y-5 text-base leading-8 text-[color:var(--color-ink)]/74 sm:text-lg">
              <p>
                ELARA currently presents one handpicked stay for travelers,
                couples, families, work-from-mountain guests, and weekend escapes
                who want more than just a booking link. We focus on atmosphere,
                ease, and a space that feels immediately lived-in and memorable.
              </p>
              <p>
                This apartment is positioned with a premium but warm lens:
                thoughtful interiors, clean presentation, strong communication,
                and a calm, hotel-like standard of comfort. The brand is built to
                scale later, but the current experience is centered around this
                one property.
              </p>
            </div>
          </div>
        </section>

        <section id="stays" className="section-shell section-padding">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="eyebrow">Featured Stay</span>
              <h2 className="mt-5 font-heading text-5xl leading-none text-[color:var(--color-espresso)] sm:text-6xl">
                The stay currently available with ELARA.
              </h2>
            </div>
            <p className="max-w-xl text-base leading-8 text-[color:var(--color-ink)]/72">
              This section now reflects the single live property in
              `./property/1`, while still staying easy to expand later.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {featuredStays.map((stay) => (
              <article
                key={stay.name}
                className="luxury-card glow-hover overflow-hidden rounded-[2rem]"
              >
                <div className="relative overflow-hidden">
                  <Image
                    src={stay.image}
                    alt={stay.name}
                    width={800}
                    height={1000}
                    className="h-72 w-full object-cover transition duration-500 hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[rgba(43,26,20,0.34)] to-transparent" />
                </div>
                <div className="p-6">
                  <p className="text-xs uppercase tracking-[0.28em] text-[color:var(--color-primary)]/65">
                    {stay.location}
                  </p>
                  <h3 className="mt-3 font-heading text-3xl text-[color:var(--color-espresso)]">
                    {stay.name}
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2 text-xs uppercase tracking-[0.16em] text-[color:var(--color-ink)]/62">
                    <span>{stay.guests}</span>
                    <span>•</span>
                    <span>{stay.bedrooms}</span>
                    <span>•</span>
                    <span>{stay.bathrooms}</span>
                  </div>
                  <div className="mt-6 flex items-center justify-between gap-4">
                    <p className="font-heading text-3xl text-[color:var(--color-primary)]">
                      {stay.price}
                      <span className="ml-1 text-sm font-sans font-semibold text-[color:var(--color-ink)]/56">
                        / night
                      </span>
                    </p>
                    <Link
                      href="#contact"
                      className="rounded-full border border-[rgba(91,58,46,0.16)] px-4 py-2 text-sm font-semibold text-[color:var(--color-primary)] transition hover:border-[rgba(185,155,107,0.7)] hover:bg-white"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-shell section-padding">
          <div className="grid gap-10 rounded-[2.5rem] bg-[color:var(--color-espresso)] px-6 py-8 text-white sm:px-8 sm:py-10 lg:grid-cols-[1.08fr_0.92fr] lg:px-12 lg:py-12">
            <div>
              <span className="eyebrow !text-[color:var(--color-beige)] before:!bg-[rgba(216,195,165,0.7)]">
                {highlightedStay.eyebrow}
              </span>
              <h2 className="mt-6 font-heading text-5xl leading-none sm:text-6xl">
                {highlightedStay.name}
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">
                {highlightedStay.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {highlightedStay.amenities.map((amenity) => (
                  <span
                    key={amenity}
                    className="rounded-full border border-white/14 bg-white/8 px-4 py-2 text-sm text-white/82 backdrop-blur-sm"
                  >
                    {amenity}
                  </span>
                ))}
              </div>

              <div className="mt-10 grid gap-6 sm:grid-cols-2">
                <div className="rounded-[1.8rem] border border-white/10 bg-white/5 p-5">
                  <p className="text-xs uppercase tracking-[0.28em] text-white/55">
                    Location
                  </p>
                  <p className="mt-3 font-heading text-3xl">{highlightedStay.location}</p>
                </div>
                <div className="rounded-[1.8rem] border border-white/10 bg-white/5 p-5">
                  <p className="text-xs uppercase tracking-[0.28em] text-white/55">
                    Rate
                  </p>
                  <p className="mt-3 font-heading text-3xl">{highlightedStay.rate}</p>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Link
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-full bg-[color:var(--color-cream)] px-6 py-3 text-sm font-semibold text-[color:var(--color-espresso)] transition hover:-translate-y-0.5 hover:bg-white"
                >
                  {highlightedStay.cta}
                </Link>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20ELARA%2C%20I%20want%20details%20about%20the%20featured%20stay.`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-white/16 bg-white/8 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/12"
                >
                  WhatsApp Inquiry
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:gap-5">
              {highlightedStay.gallery.map((image, index) => (
                <div
                  key={image}
                  className={`overflow-hidden rounded-[1.8rem] ${index === 0 ? "col-span-2" : ""}`}
                >
                  <Image
                    src={image}
                    alt={`${highlightedStay.name} gallery image ${index + 1}`}
                    width={900}
                    height={900}
                    className={`w-full object-cover ${index === 0 ? "h-72 sm:h-80" : "h-44 sm:h-52"}`}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="section-shell section-padding">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="eyebrow">Services</span>
              <h2 className="mt-5 font-heading text-5xl leading-none text-[color:var(--color-espresso)] sm:text-6xl">
                Hospitality built for guests and owners.
              </h2>
            </div>
            <p className="max-w-xl text-base leading-8 text-[color:var(--color-ink)]/72">
              ELARA is designed to support both memorable stays and smooth,
              premium property operations.
            </p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service) => (
              <div
                key={service}
                className="outline-card glow-hover rounded-[1.8rem] p-6"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgba(91,58,46,0.08)]">
                  <StarIcon className="h-5 w-5 text-[color:var(--color-primary)]" />
                </div>
                <h3 className="font-heading text-3xl text-[color:var(--color-espresso)]">
                  {service}
                </h3>
              </div>
            ))}
          </div>
        </section>

        <section className="section-shell section-padding">
          <div className="rounded-[2.5rem] border border-[rgba(91,58,46,0.1)] bg-[rgba(255,255,255,0.6)] px-6 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12">
            <div className="max-w-2xl">
              <span className="eyebrow">Why Choose ELARA</span>
              <h2 className="mt-5 font-heading text-5xl leading-none text-[color:var(--color-espresso)] sm:text-6xl">
                Refined details that change how a short stay feels.
              </h2>
            </div>
            <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {reasons.map((reason) => (
                <div
                  key={reason.title}
                  className="luxury-card glow-hover rounded-[1.9rem] p-6"
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgba(185,155,107,0.12)]">
                    <CheckIcon className="h-5 w-5 text-[color:var(--color-primary)]" />
                  </div>
                  <h3 className="font-heading text-3xl text-[color:var(--color-espresso)]">
                    {reason.title}
                  </h3>
                  <p className="mt-3 text-base leading-8 text-[color:var(--color-ink)]/68">
                    {reason.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="owners" className="section-shell section-padding">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div className="relative overflow-hidden rounded-[2.4rem]">
              <Image
                src={brand.ownerImage}
                alt="ELARA property partner visual"
                width={1000}
                height={1200}
                className="h-[28rem] w-full object-cover sm:h-[34rem]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(43,26,20,0.42)] to-transparent" />
            </div>

            <div>
              <span className="eyebrow">For Property Owners</span>
              <h2 className="mt-6 font-heading text-5xl leading-none text-[color:var(--color-espresso)] sm:text-6xl">
                Turn Your Property Into a Premium Stay
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-8 text-[color:var(--color-ink)]/72 sm:text-lg">
                If you own an apartment, villa, or vacation home, ELARA helps
                position it for the premium short-stay market with styling,
                listing setup, guest handling, and day-to-day hospitality support.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  "Refined listing presentation and photography guidance",
                  "Guest communication, support, and on-ground coordination",
                  "Premium positioning for better short-stay perception",
                  "Flexible support for hosted or sublisted inventory",
                ].map((point) => (
                  <div
                    key={point}
                    className="rounded-[1.6rem] border border-[rgba(91,58,46,0.1)] bg-white/72 p-5"
                  >
                    <p className="text-sm leading-7 text-[color:var(--color-ink)]/74">
                      {point}
                    </p>
                  </div>
                ))}
              </div>
              <Link
                href="#contact"
                className="mt-8 inline-flex items-center justify-center rounded-full bg-[color:var(--color-primary)] px-7 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[color:var(--color-espresso)]"
              >
                Partner With ELARA
              </Link>
            </div>
          </div>
        </section>

        <section className="section-shell section-padding">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="eyebrow">Gallery</span>
              <h2 className="mt-5 font-heading text-5xl leading-none text-[color:var(--color-espresso)] sm:text-6xl">
                Quiet luxury, captured in moments.
              </h2>
            </div>
            <p className="max-w-xl text-base leading-8 text-[color:var(--color-ink)]/72">
              Built as a masonry-style layout so your future Instagram or listing
              photography can drop straight in.
            </p>
          </div>

          <div className="instagram-columns mt-12">
            {galleryImages.map((image, index) => (
              <div key={`${image}-${index}`} className="instagram-item">
                <div className="group relative overflow-hidden rounded-[1.9rem]">
                  <Image
                    src={image}
                    alt={`ELARA gallery ${index + 1}`}
                    width={900}
                    height={1200}
                    className={`w-full object-cover transition duration-500 group-hover:scale-[1.03] ${index % 3 === 0 ? "h-[25rem]" : index % 2 === 0 ? "h-[18rem]" : "h-[22rem]"}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[rgba(43,26,20,0.28)] via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section-shell section-padding">
          <div className="rounded-[2.5rem] bg-[rgba(255,250,245,0.84)] px-6 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12">
            <div className="max-w-2xl">
              <span className="eyebrow">Testimonials</span>
              <h2 className="mt-5 font-heading text-5xl leading-none text-[color:var(--color-espresso)] sm:text-6xl">
                Words from guests and partners.
              </h2>
            </div>
            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {testimonials.map((testimonial) => (
                <blockquote
                  key={testimonial.name}
                  className="luxury-card rounded-[2rem] p-6"
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgba(185,155,107,0.12)]">
                    <QuoteIcon className="h-5 w-5 text-[color:var(--color-primary)]" />
                  </div>
                  <p className="text-lg leading-8 text-[color:var(--color-ink)]/78">
                    “{testimonial.quote}”
                  </p>
                  <footer className="mt-6">
                    <p className="font-heading text-3xl text-[color:var(--color-espresso)]">
                      {testimonial.name}
                    </p>
                    <p className="mt-1 text-sm uppercase tracking-[0.28em] text-[color:var(--color-primary)]/68">
                      {testimonial.title}
                    </p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section-shell section-padding">
          <InquiryForm />
        </section>
      </main>

      <footer className="mt-10 border-t border-[rgba(91,58,46,0.1)] bg-[color:var(--color-espresso)] text-white">
        <div className="section-shell grid gap-10 py-12 lg:grid-cols-[1.1fr_0.9fr_0.8fr]">
          <div>
            <div className="inline-flex overflow-hidden rounded-[1.6rem] border border-white/10 bg-white/6 p-2">
              <Image
                src={brand.logoDark}
                alt="ELARA logo"
                width={140}
                height={70}
                className="h-14 w-auto rounded-xl object-cover"
              />
            </div>
            <p className="mt-5 font-heading text-4xl">{brand.tagline}</p>
            <p className="mt-3 max-w-md text-sm leading-7 text-white/68">
              Premium short-stay hospitality across Dehradun, Mussoorie, and
              Rishikesh, curated under the ELARA brand.
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/48">
              Locations
            </p>
            <p className="mt-4 font-heading text-3xl">
              Dehradun | Mussoorie | Rishikesh
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-full border border-white/10 px-4 py-2 text-sm text-white/80 transition hover:bg-white/8"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/48">
              Social
            </p>
            <div className="mt-4 flex flex-col gap-3">
              <a
                href={`tel:${CALL_TO_BOOK_NUMBER.replace(/\s+/g, "")}`}
                className="text-sm text-white/80 transition hover:text-white"
              >
                Call to Book: {CALL_TO_BOOK_NUMBER}
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-white/80 transition hover:text-white"
              >
                Instagram
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-white/80 transition hover:text-white"
              >
                WhatsApp Placeholder
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function StarIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 2.75L13.96 9.02L20.25 11L13.96 12.98L12 19.25L10.04 12.98L3.75 11L10.04 9.02L12 2.75Z"
        fill="currentColor"
      />
    </svg>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M20 7L9 18L4 13"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function QuoteIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M10 11C10 8.79 8.21 7 6 7C3.79 7 2 8.79 2 11C2 13.21 3.79 15 6 15H8C8 17.21 6.21 19 4 19M22 11C22 8.79 20.21 7 18 7C15.79 7 14 8.79 14 11C14 13.21 15.79 15 18 15H20C20 17.21 18.21 19 16 19"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
