import { AlertCircle, ArrowRight, Compass, Trees, Mountain } from 'lucide-react';
import { HIDDEN_TRAIL_TREKS } from '../../data/networkContent.js';
import { useEnquiry } from '../../context/EnquiryContext.jsx';
import SectionHeading from '../common/SectionHeading.jsx';
import CinematicReveal from '../animations/CinematicReveal.jsx';

export default function HiddenTrailsSection({ id = 'hidden-trails', dark = false }) {
  const { openEnquiry } = useEnquiry();

  return (
    <section
      id={id}
      className={`py-20 sm:py-28 ${
        dark ? 'bg-forest text-cream' : 'border-y border-forest/15 bg-cream-soft text-charcoal'
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Guided Forest & Highland Trails"
            title="Explore the Hidden Trails of Kumaon & Garhwal"
            description="Lesser-known oak, deodar and bugyal routes in Pauri Garhwal and the Dudhatoli range — presented honestly without unverified distance claims."
            light={dark}
          />
          <span
            className={`inline-flex shrink-0 items-center gap-1.5 border px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] ${
              dark
                ? 'border-gold-light/40 bg-forest-deep/40 text-gold-light'
                : 'border-gold/50 bg-gold/10 text-earth-dark'
            }`}
          >
            <Compass className="h-3.5 w-3.5" />
            Route Verified On Enquiry
          </span>
        </div>

        <div className="mt-14 space-y-16">
          {HIDDEN_TRAIL_TREKS.map((trek, idx) => (
            <CinematicReveal key={trek.id} delay={idx * 0.08}>
              <article
                className={`grid grid-cols-1 gap-8 border p-5 sm:p-8 lg:grid-cols-12 lg:gap-10 ${
                  dark
                    ? 'border-cream/15 bg-forest-deep/45'
                    : 'border-forest/15 bg-cream shadow-card'
                }`}
              >
                {/* Media mosaic */}
                <div className={`space-y-3 lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="group relative aspect-[16/10] overflow-hidden bg-forest-deep">
                    <img
                      src={trek.heroImage}
                      alt={trek.heroAlt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 bg-forest-deep/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-light backdrop-blur-sm">
                      {trek.badge}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5">
                    {trek.gallery.map((g) => (
                      <figure key={g.src} className="group overflow-hidden bg-forest-deep">
                        <div className="aspect-[4/3] overflow-hidden">
                          <img
                            src={g.src}
                            alt={g.alt}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        </div>
                        <figcaption
                          className={`truncate px-1.5 py-1 text-[9px] uppercase tracking-wider ${
                            dark ? 'text-cream/65' : 'text-charcoal/60'
                          }`}
                        >
                          {g.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>

                {/* Content */}
                <div
                  className={`flex flex-col justify-between lg:col-span-6 ${
                    idx % 2 === 1 ? 'lg:order-1' : ''
                  }`}
                >
                  <div>
                    <div className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-deep">
                      {idx === 0 ? (
                        <Trees className="h-4 w-4 text-gold" />
                      ) : (
                        <Mountain className="h-4 w-4 text-gold" />
                      )}
                      <span className={dark ? 'text-gold-light' : ''}>{trek.distanceStatus}</span>
                    </div>

                    <h3
                      className={`mt-3 font-serif text-3xl font-medium leading-[1.08] sm:text-4xl ${
                        dark ? 'text-cream' : 'text-forest'
                      }`}
                    >
                      {trek.title}
                    </h3>

                    <p
                      className={`mt-4 text-sm leading-relaxed sm:text-base ${
                        dark ? 'text-cream/82' : 'text-charcoal/80'
                      }`}
                    >
                      {trek.shortDescription}
                    </p>

                    <h4
                      className={`mt-6 text-[10px] font-semibold uppercase tracking-[0.2em] ${
                        dark ? 'text-gold-light' : 'text-gold-deep'
                      }`}
                    >
                      Trail Highlights
                    </h4>
                    <ul
                      className={`mt-2.5 space-y-2 text-sm ${
                        dark ? 'text-cream/85' : 'text-charcoal/80'
                      }`}
                    >
                      {trek.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <div
                      className={`mt-6 flex items-start gap-2.5 border p-4 text-xs leading-relaxed ${
                        dark
                          ? 'border-gold-light/30 bg-forest/70 text-cream/85'
                          : 'border-gold/50 bg-gold/10 text-earth-dark'
                      }`}
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                      <p>
                        <strong>Route verification note:</strong> {trek.routeInfo}
                      </p>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        openEnquiry({
                          travelStyle: 'trek',
                          selectedDestination:
                            idx === 0 ? 'Binsar Mahadev, Pauri Garhwal' : 'Doodhatoli',
                          message: `${trek.enquirySubject} — Please verify starting point, distance, guide, permissions and season.`,
                        })
                      }
                      className={dark ? 'hk-btn-gold' : 'hk-btn-primary'}
                    >
                      Enquire About This Trek
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            </CinematicReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
