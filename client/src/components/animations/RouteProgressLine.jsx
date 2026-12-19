import { useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight, MapPin, AlertCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

/**
 * GSAP ScrollTrigger animated journey timeline.
 * Shows proposed destinations in order, animates route line progress,
 * and allows opening each destination page directly.
 */
export default function RouteProgressLine({ stops = [], tourLabel = 'Proposed Route — Enquire to Confirm' }) {
  const containerRef = useRef(null);
  const progressRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (progressRef.current && containerRef.current) {
          gsap.fromTo(
            progressRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              transformOrigin: 'top center',
              scrollTrigger: {
                trigger: containerRef.current,
                start: 'top 75%',
                end: 'bottom 70%',
                scrub: 0.6,
              },
            }
          );
        }

        const items = containerRef.current?.querySelectorAll('.hk-timeline-stop');
        if (items?.length) {
          gsap.from(items, {
            opacity: 0,
            x: 18,
            duration: 0.65,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 78%',
              once: true,
            },
          });
        }
      });
      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [stops.length] }
  );

  return (
    <div ref={containerRef} className="relative">
      <div className="mb-6 flex flex-wrap items-center gap-3 border-b border-forest/15 pb-4">
        <span className="inline-flex items-center gap-1.5 border border-gold/60 bg-gold/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-earth-dark">
          <AlertCircle className="h-3.5 w-3.5 text-gold-deep" />
          {tourLabel}
        </span>
        <span className="text-xs text-charcoal/65">
          Order & drive times are verified individually before any booking is confirmed.
        </span>
      </div>

      <div className="relative pl-10">
        {/* Static track */}
        <div className="absolute bottom-2 left-[14px] top-2 w-px bg-forest/20" aria-hidden="true" />
        {/* Animated GSAP progress fill */}
        <div
          ref={progressRef}
          className="absolute bottom-2 left-[14px] top-2 w-[2px] origin-top bg-gold"
          aria-hidden="true"
        />

        <ol className="space-y-7">
          {stops.map((stop, idx) => (
            <li key={`${stop.name}-${idx}`} className="hk-timeline-stop relative">
              <span
                className={`absolute -left-10 top-1 flex h-7 w-7 items-center justify-center border text-[11px] font-semibold ${
                  stop.pinVerified
                    ? 'border-forest bg-forest text-cream'
                    : 'border-gold bg-cream text-earth-dark'
                }`}
              >
                {String(stop.order || idx + 1).padStart(2, '0')}
              </span>

              <div className="flex flex-col justify-between gap-2 border-b border-forest/10 pb-5 sm:flex-row sm:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-deep">
                      {stop.dayLabel || `Stop ${idx + 1}`}
                    </span>
                    {!stop.pinVerified && (
                      <span className="bg-earth/10 px-2 py-0.5 text-[10px] font-medium text-earth-dark">
                        Pin pending verification
                      </span>
                    )}
                  </div>
                  <h4 className="mt-1 font-serif text-2xl font-medium text-forest">
                    {stop.name}
                  </h4>
                  {stop.notes && (
                    <p className="mt-1 max-w-xl text-sm leading-relaxed text-charcoal/75">
                      {stop.notes}
                    </p>
                  )}
                </div>

                {stop.destinationSlug && (
                  <Link
                    to={`/destinations/${stop.destinationSlug}`}
                    className="group inline-flex shrink-0 items-center gap-1.5 pt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-forest hover:text-gold-deep"
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    Explore Stop
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
