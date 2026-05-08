import NavBar from "./components/NavBar";
import FAQStrip from "./components/FAQStrip";

const testimonials = [
  {
    name: "Sabrina G.",
    service: "Drywall Repair & Repainting",
    quote:
      "Had Julia repair and repaint walls after sofa damage and a previous bad patch job. The results were perfection — you can't tell there was ever any damage. The wall looks brand new.",
  },
  {
    name: "Alyson W.",
    service: "Whole-Home Interior Painting",
    quote:
      "Started with one bathroom and have since had most of the house painted by Julia. Her attention to detail, drywall skill, and customer service are exceptional. She genuinely cares about how it looks.",
  },
  {
    name: "Neeru B.",
    service: "Interior Painting",
    quote:
      "Efficient, clean, always on time, and encouraging. Julia follows up thoroughly after every visit. The kind of painter you want to call every time.",
  },
  {
    name: "M. H.",
    service: "Bathroom & Trim Painting",
    quote:
      "I was nervous about the bathroom — the tiles were staying but the walls needed a total refresh. Julia picked the right sheen, matched the trim, and it looks completely transformed. Couldn't be happier.",
  },
];

const services = [
  {
    title: "Interior Painting",
    desc: "Full-room transformations — walls, ceilings, trim — done properly. Julia works methodically through each surface, with clean edges and consistent coverage. Bedrooms, living rooms, kitchens, and everything in between.",
    tags: ["Rooms", "Ceilings", "Trim", "Kitchens"],
  },
  {
    title: "Drywall Repair & Patching",
    desc: "Julia repairs drywall before painting — not around it. Holes, previous bad patches, sofa dents, and moisture scuffs are fixed properly: patched, sanded, primed. The final coat looks like the wall was never touched.",
    tags: ["Holes", "Water Stains", "Old Patches", "Scuffs"],
  },
  {
    title: "Bathroom Painting",
    desc: "Bathrooms require high-humidity paints, precise masking, and clean lines around tile and fixtures. Julia regularly starts here — clients see the result and come back for more. First impressions in small spaces are everything.",
    tags: ["High-Humidity Finish", "Tile-Adjacent", "Fixture Masking"],
  },
  {
    title: "Accent & Feature Walls",
    desc: "A well-placed accent wall changes how a room feels. Julia helps clients choose the right colour and finish for the wall, not just the colour they saw on a phone screen. She executes with sharp edges and full, even coverage.",
    tags: ["Living Rooms", "Bedrooms", "Entryways"],
  },
];

const processSteps = [
  {
    n: "01",
    title: "Free Estimate",
    desc: "Julia visits, sees the space, listens to what you're hoping to achieve, and gives you an honest quote. No sales pressure — just a clear conversation about the project.",
  },
  {
    n: "02",
    title: "Drywall Assessment",
    desc: "Every surface is inspected before a brush touches it. Damage, old repairs, and surface issues are flagged and quoted separately so there are no surprises mid-project.",
  },
  {
    n: "03",
    title: "Prep & Repair",
    desc: "Holes are patched, surfaces are sanded, and problem areas are primed. Furniture is covered or moved. Tape protects floors and trim. Nothing is rushed in prep — it's the foundation for everything that follows.",
  },
  {
    n: "04",
    title: "Precision Painting",
    desc: "Julia cuts in edges by hand before rolling. Every coat is applied to full, even coverage. She works section by section with care — not room by room with speed.",
  },
  {
    n: "05",
    title: "Cleanup & Walkthrough",
    desc: "Everything is cleaned up, furniture is returned, and Julia walks through the finished space with you. The job isn't done until you're satisfied.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://women-in-white-pro-painting.vercel.app",
  name: "Women In White Pro Painting",
  description:
    "Female-owned interior painting and drywall repair company in southern Ontario. Operated by Julia, specializing in precision painting, drywall repair, and bathroom painting.",
  telephone: "+12899371437",
  priceRange: "$$",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "8",
    bestRating: "5",
    worstRating: "1",
  },
  areaServed: [
    { "@type": "State", name: "Ontario" },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:00",
      closes: "18:00",
    },
  ],
  sameAs: [
    "https://www.facebook.com/womeninwhitepainting/",
  ],
  serviceType: [
    "Interior Painting",
    "Drywall Repair",
    "Bathroom Painting",
    "Accent Wall Painting",
    "Ceiling Painting",
    "Trim Painting",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <NavBar />

      <main className="pt-16">
        {/* ── CENTERED TYPOGRAPHIC HERO ──────────────────────────────── */}
        <section
          className="min-h-[100dvh] flex flex-col items-center justify-center text-center px-6 py-32 border-b"
          style={{ borderColor: "oklch(88% 0.008 70)" }}
          aria-label="Hero"
        >
          {/* Editorial eyebrow */}
          <p
            className="text-xs font-600 uppercase tracking-widest mb-6"
            style={{
              color: "oklch(52% 0.09 15)",
              fontFamily: "var(--font-dm), sans-serif",
              letterSpacing: "0.1em",
            }}
          >
            Southern Ontario
          </p>

          {/* Main display heading */}
          <h1
            className="max-w-4xl text-5xl md:text-6xl lg:text-7xl font-800 leading-tight mb-6"
            style={{
              color: "oklch(14% 0.015 35)",
              fontFamily: "var(--font-nunito), sans-serif",
              letterSpacing: "-0.02em",
            }}
          >
            Interior painting done with{" "}
            <span style={{ color: "oklch(52% 0.09 15)" }}>
              precision and care.
            </span>
          </h1>

          <p
            className="max-w-xl text-lg leading-relaxed mb-10"
            style={{
              color: "oklch(48% 0.02 35)",
              fontFamily: "var(--font-dm), sans-serif",
            }}
          >
            Julia at Women In White Pro Painting repairs drywall properly, paints
            with sharp clean lines, and leaves your space spotless. From a single
            bathroom to a full-home refresh.
          </p>

          {/* Trust chips */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
            {[
              "★★★★★ 5.0 · 8 Google reviews",
              "Female-owned",
              "Drywall Repair Specialist",
              "Mon–Sat 8am–6pm",
            ].map((chip) => (
              <span
                key={chip}
                className="text-xs font-600 px-3 py-1.5 rounded border"
                style={{
                  borderColor: "oklch(88% 0.008 70)",
                  color: "oklch(38% 0.02 35)",
                  backgroundColor: "oklch(97% 0.006 70)",
                  fontFamily: "var(--font-dm), sans-serif",
                }}
              >
                {chip}
              </span>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <a
              href="tel:2899371437"
              className="inline-flex items-center gap-2 px-8 py-4 rounded text-base font-600 transition-all duration-200 active:scale-98"
              style={{
                backgroundColor: "oklch(14% 0.015 35)",
                color: "oklch(97% 0.006 70)",
                fontFamily: "var(--font-dm), sans-serif",
              }}
              aria-label="Call Women In White Pro Painting"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.07 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21 16.92z" />
              </svg>
              (289) 937-1437
            </a>
            <a
              href="#services"
              className="text-sm font-600 underline transition-opacity hover:opacity-60"
              style={{
                color: "oklch(14% 0.015 35)",
                fontFamily: "var(--font-dm), sans-serif",
                textUnderlineOffset: "4px",
              }}
            >
              See what we do
            </a>
          </div>
        </section>

        {/* ── HERO PULL-QUOTE ────────────────────────────────────────── */}
        <section
          className="py-28 border-b"
          style={{
            backgroundColor: "oklch(14% 0.015 35)",
            borderColor: "oklch(28% 0.015 35)",
          }}
          aria-label="Featured client review"
        >
          <div className="max-w-3xl mx-auto px-6 text-center">
            <p
              className="text-3xl md:text-4xl font-700 leading-snug mb-8"
              style={{
                color: "oklch(97% 0.006 70)",
                fontFamily: "var(--font-nunito), sans-serif",
                fontStyle: "italic",
                letterSpacing: "-0.01em",
              }}
            >
              &ldquo;Started with one bathroom and have since had most of the
              house painted by Julia. Her attention to detail, drywall skill, and
              customer service are exceptional.&rdquo;
            </p>
            <p
              className="text-sm font-500"
              style={{
                color: "oklch(55% 0.03 35)",
                fontFamily: "var(--font-dm), sans-serif",
              }}
            >
              Alyson W. &mdash; Whole-home interior painting, southern Ontario
            </p>
          </div>
        </section>

        {/* ── SERVICE DETAIL ARTICLES ────────────────────────────────── */}
        <section
          id="services"
          className="py-28 border-b"
          style={{ borderColor: "oklch(88% 0.008 70)" }}
          aria-labelledby="services-heading"
        >
          <div className="max-w-5xl mx-auto px-6">
            <div className="mb-16 max-w-xl">
              <p
                className="text-xs font-600 uppercase tracking-widest mb-4"
                style={{
                  color: "oklch(52% 0.09 15)",
                  fontFamily: "var(--font-dm), sans-serif",
                  letterSpacing: "0.1em",
                }}
              >
                Services
              </p>
              <h2
                id="services-heading"
                className="text-4xl md:text-5xl font-800 leading-tight mb-5"
                style={{
                  color: "oklch(14% 0.015 35)",
                  fontFamily: "var(--font-nunito), sans-serif",
                  letterSpacing: "-0.02em",
                }}
              >
                What Julia does — and how she does it differently.
              </h2>
              <p
                className="text-base leading-relaxed"
                style={{
                  color: "oklch(48% 0.02 35)",
                  fontFamily: "var(--font-dm), sans-serif",
                }}
              >
                Women In White Pro Painting specializes in interior residential
                painting. Every project includes proper surface prep, clean
                execution, and a walkthrough before payment.
              </p>
            </div>

            {/* 2x2 card grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {services.map((s) => (
                <article
                  key={s.title}
                  className="p-8 border rounded-lg"
                  style={{
                    borderColor: "oklch(88% 0.008 70)",
                    backgroundColor: "oklch(98% 0.005 70)",
                  }}
                >
                  <h3
                    className="text-xl font-700 mb-3"
                    style={{
                      color: "oklch(14% 0.015 35)",
                      fontFamily: "var(--font-nunito), sans-serif",
                    }}
                  >
                    {s.title}
                  </h3>
                  <p
                    className="text-base leading-relaxed mb-5"
                    style={{
                      color: "oklch(38% 0.02 35)",
                      fontFamily: "var(--font-dm), sans-serif",
                    }}
                  >
                    {s.desc}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <span
                        key={t}
                        className="text-xs font-600 px-3 py-1 rounded-full uppercase tracking-wide"
                        style={{
                          backgroundColor: "oklch(93% 0.03 15)",
                          color: "oklch(42% 0.07 15)",
                          fontFamily: "var(--font-dm), sans-serif",
                          letterSpacing: "0.04em",
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── NAMED TESTIMONIAL CARDS ────────────────────────────────── */}
        <section
          id="testimonials"
          className="py-28 border-b"
          style={{ borderColor: "oklch(88% 0.008 70)" }}
          aria-labelledby="testimonials-heading"
        >
          <div className="max-w-5xl mx-auto px-6">
            <div className="mb-16">
              <p
                className="text-xs font-600 uppercase tracking-widest mb-4"
                style={{
                  color: "oklch(52% 0.09 15)",
                  fontFamily: "var(--font-dm), sans-serif",
                  letterSpacing: "0.1em",
                }}
              >
                Reviews
              </p>
              <h2
                id="testimonials-heading"
                className="text-4xl md:text-5xl font-800 leading-tight"
                style={{
                  color: "oklch(14% 0.015 35)",
                  fontFamily: "var(--font-nunito), sans-serif",
                  letterSpacing: "-0.02em",
                }}
              >
                5 stars. Eight times in a row.
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {testimonials.map((t) => (
                <figure
                  key={t.name}
                  className="p-8 border rounded-lg"
                  style={{
                    borderColor: "oklch(88% 0.008 70)",
                    backgroundColor: "oklch(98% 0.005 70)",
                  }}
                >
                  <div className="flex gap-1 mb-5" aria-label="5 star rating">
                    {[...Array(5)].map((_, i) => (
                      <span
                        key={i}
                        style={{ color: "oklch(52% 0.09 15)" }}
                        aria-hidden="true"
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  <blockquote>
                    <p
                      className="text-base leading-relaxed mb-6 italic"
                      style={{
                        color: "oklch(25% 0.02 35)",
                        fontFamily: "var(--font-dm), sans-serif",
                      }}
                    >
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </blockquote>
                  <figcaption>
                    <span
                      className="text-sm font-700 block"
                      style={{
                        color: "oklch(14% 0.015 35)",
                        fontFamily: "var(--font-dm), sans-serif",
                      }}
                    >
                      {t.name}
                    </span>
                    <span
                      className="text-xs"
                      style={{
                        color: "oklch(55% 0.02 35)",
                        fontFamily: "var(--font-dm), sans-serif",
                      }}
                    >
                      {t.service}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ── NUMBERED PROCESS LIST ──────────────────────────────────── */}
        <section
          id="process"
          className="py-28 border-b"
          style={{ borderColor: "oklch(88% 0.008 70)" }}
          aria-labelledby="process-heading"
        >
          <div className="max-w-5xl mx-auto px-6">
            <div className="mb-16 max-w-xl">
              <p
                className="text-xs font-600 uppercase tracking-widest mb-4"
                style={{
                  color: "oklch(52% 0.09 15)",
                  fontFamily: "var(--font-dm), sans-serif",
                  letterSpacing: "0.1em",
                }}
              >
                How It Works
              </p>
              <h2
                id="process-heading"
                className="text-4xl md:text-5xl font-800 leading-tight"
                style={{
                  color: "oklch(14% 0.015 35)",
                  fontFamily: "var(--font-nunito), sans-serif",
                  letterSpacing: "-0.02em",
                }}
              >
                Every project follows the same standard.
              </h2>
            </div>
            <div className="space-y-0">
              {processSteps.map((step, i) => (
                <div
                  key={step.n}
                  className="flex gap-8 py-8 border-b"
                  style={{ borderColor: "oklch(88% 0.008 70)" }}
                >
                  <span
                    className="text-sm font-700 flex-shrink-0 pt-0.5 w-8"
                    style={{
                      color: "oklch(52% 0.09 15)",
                      fontFamily: "var(--font-nunito), sans-serif",
                    }}
                    aria-hidden="true"
                  >
                    {step.n}
                  </span>
                  <div>
                    <h3
                      className="text-lg font-700 mb-2"
                      style={{
                        color: "oklch(14% 0.015 35)",
                        fontFamily: "var(--font-nunito), sans-serif",
                      }}
                    >
                      {step.title}
                    </h3>
                    <p
                      className="text-base leading-relaxed"
                      style={{
                        color: "oklch(40% 0.02 35)",
                        fontFamily: "var(--font-dm), sans-serif",
                      }}
                    >
                      {step.desc}
                    </p>
                  </div>
                  <span className="hidden" aria-label={`Step ${i + 1}`} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── LONG-FORM STANDARDS STATEMENT ─────────────────────────── */}
        <section
          className="py-28 border-b"
          style={{
            backgroundColor: "oklch(93% 0.03 15)",
            borderColor: "oklch(85% 0.04 15)",
          }}
          aria-labelledby="standards-heading"
        >
          <div className="max-w-3xl mx-auto px-6">
            <p
              className="text-xs font-600 uppercase tracking-widest mb-6"
              style={{
                color: "oklch(42% 0.07 15)",
                fontFamily: "var(--font-dm), sans-serif",
                letterSpacing: "0.1em",
              }}
            >
              The Women In White Standard
            </p>
            <h2
              id="standards-heading"
              className="text-3xl md:text-4xl font-800 leading-tight mb-8"
              style={{
                color: "oklch(14% 0.015 35)",
                fontFamily: "var(--font-nunito), sans-serif",
                letterSpacing: "-0.02em",
              }}
            >
              We fix the wall before we paint it.
            </h2>
            <div
              className="space-y-5 text-base leading-relaxed"
              style={{
                color: "oklch(30% 0.04 15)",
                fontFamily: "var(--font-dm), sans-serif",
              }}
            >
              <p>
                Most painters paint over the problem. A patchy wall stays
                patchy under fresh paint — it just costs you twice. Julia&apos;s
                standard is different: drywall is assessed before a quote, and
                repair is done as part of the job.
              </p>
              <p>
                Sabrina G. came to Julia with sofa damage on her walls and a
                previous patch job that hadn&apos;t held. The result she described
                was &ldquo;perfection&rdquo; — you couldn&apos;t tell the wall had ever
                been touched. That&apos;s not a miracle. It&apos;s what happens when
                repair and paint are done together by someone who cares about
                the outcome.
              </p>
              <p>
                Women In White Pro Painting carries liability insurance, shows
                up on time, cleans up after itself, and walks you through the
                result. The Instagram page at @womeninwhitepainters (7,355
                followers) shows the work before and after — Julia doesn&apos;t
                hide the before photos.
              </p>
            </div>
          </div>
        </section>

        {/* ── SERVICE AREA ───────────────────────────────────────────── */}
        <section
          className="py-20 border-b"
          style={{ borderColor: "oklch(88% 0.008 70)" }}
          aria-label="Service area"
        >
          <div className="max-w-5xl mx-auto px-6">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
              <div>
                <p
                  className="text-xs font-600 uppercase tracking-widest mb-3"
                  style={{
                    color: "oklch(52% 0.09 15)",
                    fontFamily: "var(--font-dm), sans-serif",
                    letterSpacing: "0.1em",
                  }}
                >
                  Service Area
                </p>
                <h2
                  className="text-2xl md:text-3xl font-800 mb-3"
                  style={{
                    color: "oklch(14% 0.015 35)",
                    fontFamily: "var(--font-nunito), sans-serif",
                    letterSpacing: "-0.01em",
                  }}
                >
                  Southern Ontario
                </h2>
                <p
                  className="text-base"
                  style={{
                    color: "oklch(48% 0.02 35)",
                    fontFamily: "var(--font-dm), sans-serif",
                  }}
                >
                  Hamilton, Burlington, Oakville, Mississauga, Brampton, and
                  surrounding GTA communities.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
                <a
                  href="https://www.facebook.com/womeninwhitepainting/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-600 border rounded transition-opacity hover:opacity-70"
                  style={{
                    borderColor: "oklch(88% 0.008 70)",
                    color: "oklch(14% 0.015 35)",
                    fontFamily: "var(--font-dm), sans-serif",
                  }}
                  aria-label="Visit Women In White on Facebook"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                  Facebook
                </a>
                <a
                  href="https://www.google.com/maps/place/?q=place_id:ChIJRemT1ClhXy0RDxMNWPbgXs0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-600 border rounded transition-opacity hover:opacity-70"
                  style={{
                    borderColor: "oklch(88% 0.008 70)",
                    color: "oklch(14% 0.015 35)",
                    fontFamily: "var(--font-dm), sans-serif",
                  }}
                  aria-label="Find Women In White on Google Maps"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  Google Reviews
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── ACCORDION FAQ ──────────────────────────────────────────── */}
        <section
          id="faq"
          className="py-28 border-b"
          style={{ borderColor: "oklch(88% 0.008 70)" }}
          aria-labelledby="faq-heading"
        >
          <div className="max-w-5xl mx-auto px-6">
            <div className="mb-16">
              <p
                className="text-xs font-600 uppercase tracking-widest mb-4"
                style={{
                  color: "oklch(52% 0.09 15)",
                  fontFamily: "var(--font-dm), sans-serif",
                  letterSpacing: "0.1em",
                }}
              >
                Questions
              </p>
              <h2
                id="faq-heading"
                className="text-4xl md:text-5xl font-800 leading-tight"
                style={{
                  color: "oklch(14% 0.015 35)",
                  fontFamily: "var(--font-nunito), sans-serif",
                  letterSpacing: "-0.02em",
                }}
              >
                Everything you need to know.
              </h2>
            </div>
            <FAQStrip />
          </div>
        </section>

        {/* ── PHONE-CARD CONTACT ─────────────────────────────────────── */}
        <section
          id="contact"
          className="py-32 text-center"
          style={{ backgroundColor: "oklch(14% 0.015 35)" }}
          aria-labelledby="contact-heading"
        >
          <div className="max-w-2xl mx-auto px-6">
            <p
              className="text-xs font-600 uppercase tracking-widest mb-6"
              style={{
                color: "oklch(52% 0.09 15)",
                fontFamily: "var(--font-dm), sans-serif",
                letterSpacing: "0.1em",
              }}
            >
              Book an Estimate
            </p>
            <h2
              id="contact-heading"
              className="text-4xl md:text-5xl font-800 leading-tight mb-5"
              style={{
                color: "oklch(97% 0.006 70)",
                fontFamily: "var(--font-nunito), sans-serif",
                letterSpacing: "-0.02em",
              }}
            >
              Ready when you are.
            </h2>
            <p
              className="text-base leading-relaxed mb-12"
              style={{
                color: "oklch(60% 0.02 35)",
                fontFamily: "var(--font-dm), sans-serif",
              }}
            >
              Call or text Julia directly. Estimates are free. No pressure, no
              sales pitch — just a clear conversation about your project and an
              honest quote.
            </p>

            <a
              href="tel:2899371437"
              className="block text-4xl md:text-5xl font-800 mb-3 transition-opacity hover:opacity-80"
              style={{
                color: "oklch(97% 0.006 70)",
                fontFamily: "var(--font-nunito), sans-serif",
                letterSpacing: "-0.02em",
              }}
              aria-label="Call Women In White Pro Painting at (289) 937-1437"
            >
              (289) 937-1437
            </a>
            <p
              className="text-sm mb-12"
              style={{
                color: "oklch(48% 0.02 35)",
                fontFamily: "var(--font-dm), sans-serif",
              }}
            >
              Monday – Saturday, 8 a.m. – 6 p.m.
            </p>

            {/* Social links */}
            <div className="flex items-center justify-center gap-6">
              <a
                href="https://www.facebook.com/womeninwhitepainting/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-opacity hover:opacity-70"
                style={{ color: "oklch(60% 0.02 35)" }}
                aria-label="Women In White Pro Painting on Facebook"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href="https://instagram.com/womeninwhitepainters"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-opacity hover:opacity-70"
                style={{ color: "oklch(60% 0.02 35)" }}
                aria-label="Women In White Pro Painting on Instagram (@womeninwhitepainters)"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* ── FOOTER ─────────────────────────────────────────────────── */}
      <footer
        className="py-8 border-t"
        style={{
          backgroundColor: "oklch(10% 0.012 35)",
          borderColor: "oklch(22% 0.015 35)",
        }}
      >
        <div
          className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs"
          style={{
            color: "oklch(40% 0.015 35)",
            fontFamily: "var(--font-dm), sans-serif",
          }}
        >
          <span
            className="font-700"
            style={{
              color: "oklch(65% 0.02 35)",
              fontFamily: "var(--font-nunito), sans-serif",
            }}
          >
            Women In White Pro Painting
          </span>
          <span>Southern Ontario · (289) 937-1437</span>
          <span>&copy; {new Date().getFullYear()} Women In White Pro Painting</span>
        </div>
      </footer>
    </>
  );
}
