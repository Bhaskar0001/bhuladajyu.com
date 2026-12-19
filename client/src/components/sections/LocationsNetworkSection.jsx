import { Link } from 'react-router-dom';
import { ArrowRight, Clock, MapPin, Mountain } from 'lucide-react';
import { STAY_NETWORK_LOCATIONS } from '../../data/networkContent.js';
import { useEnquiry } from '../../context/EnquiryContext.jsx';
import SectionHeading from '../common/SectionHeading.jsx';
import CinematicReveal from '../animations/CinematicReveal.jsx';

export default function LocationsNetworkSection() {
  const { openEnquiry } = useEnquiry();

  return (
    <section className="border-t border-forest/15 bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Honest Property & Destination Directory"
            title="Our Locations & Stay Network"
            description="Each location is listed separately with its exact verification status. Not every location is an operational homestay — please use enquiry to confirm readiness, amenities and exact pins."
          />
          <span className="inline-flex shrink-0 items-center gap-1.5 border border-earth/40 bg-earth/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-earth-dark">
            <Clock className="h-3.5 w-3.5" />
            Enquiry-Based Availability Only
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {STAY_NETWORK_LOCATIONS.map((loc, idx) => (
            <CinematicReveal key={loc.id} delay={Math.min(idx * 0.05, 0.25)}>
              <article className="group flex h-full flex-col border border-forest/15 bg-cream-soft transition-shadow duration-500 hover:shadow-editorial">
                <div className="relative aspect-[16/10] overflow-hidden bg-forest-deep">
                  <img
                    src={loc.image}
                    alt={loc.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span
                    className={`absolute left-3 top-3 inline-flex items-center gap-1 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] backdrop-blur-sm ${
                      loc.isDestinationOnly
                        ? 'bg-earth-dark/90 text-cream'
                        : 'bg-forest-deep/85 text-gold-light'
                    }`}
                  >
                    {loc.isDestinationOnly ? (
                      <Mountain className="h-3 w-3" />
                    ) : (
                      <MapPin className="h-3 w-3" />
                    )}
                    {loc.role}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-serif text-2xl font-medium text-forest">{loc.name}</h3>
                  <p className="mt-1 text-xs font-semibold text-earth">{loc.landmark}</p>

                  <p className="mt-3 inline-flex w-fit items-center gap-1 border border-gold/45 bg-gold/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-earth-dark">
                    {loc.status}
                  </p>

                  <p className="mt-3 flex-1 text-xs leading-relaxed text-charcoal/75">{loc.note}</p>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-forest/10 pt-4">
                    <button
                      type="button"
                      onClick={() =>
                        openEnquiry({
                          selectedDestination: loc.name,
                          message: `Enquiry for ${loc.name} (${loc.role}) — please share current readiness and exact location details.`,
                        })
                      }
                      className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-forest hover:text-gold-deep"
                    >
                      {loc.enquiryLabel}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    {loc.link && (
                      <Link
                        to={loc.link}
                        className="text-[10px] font-medium uppercase tracking-[0.14em] text-charcoal/55 hover:text-forest"
                      >
                        Details
                      </Link>
                    )}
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
