import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Calendar, CheckCircle2, Compass, ShieldAlert } from 'lucide-react';
import { fetchTourBySlug } from '../api/client.js';
import { useEnquiry } from '../context/EnquiryContext.jsx';
import SeoHead from '../components/common/SeoHead.jsx';
import Breadcrumbs from '../components/common/Breadcrumbs.jsx';
import VerificationBadge from '../components/common/VerificationBadge.jsx';
import RouteProgressLine from '../components/animations/RouteProgressLine.jsx';
import LoadingCurtain from '../components/animations/LoadingCurtain.jsx';
import ParallaxFrame from '../components/animations/ParallaxFrame.jsx';

export default function TourDetailPage() {
  const { slug } = useParams();
  const { openEnquiry } = useEnquiry();
  const [tour, setTour] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchTourBySlug(slug)
      .then((r) => setTour(r.data))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <LoadingCurtain label="Mapping proposed route timeline..." />;

  if (!tour) {
    return (
      <section className="mx-auto max-w-3xl px-5 py-40 text-center">
        <h1 className="font-serif text-4xl text-forest">Circuit Not Found</h1>
        <Link to="/tours" className="hk-btn-primary mt-6">View All Circuits</Link>
      </section>
    );
  }

  return (
    <>
      <SeoHead
        title={`${tour.title} — Proposed Circuit`}
        description={tour.summary}
        path={`/tours/${tour.slug}`}
        image={tour.heroImage?.url}
      />

      <section className="relative flex min-h-[60vh] items-end bg-forest-deep text-cream">
        <ParallaxFrame src={tour.heroImage?.url} alt={tour.heroImage?.alt} className="absolute inset-0 h-full w-full" eager>
          <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/92 via-forest-deep/45 to-forest-deep/25" />
        </ParallaxFrame>
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-14 pt-32 sm:px-8">
          <Breadcrumbs items={[{ label: 'Journeys', to: '/tours' }, { label: tour.code || tour.title }]} light />
          <div className="flex flex-wrap items-center gap-3">
            <span className="border border-gold-light/40 bg-forest-deep/45 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-light">
              {tour.code} · {tour.durationLabel}
            </span>
            <VerificationBadge status="proposed" />
          </div>
          <h1 className="mt-4 max-w-4xl font-serif text-4xl font-medium leading-[1.06] sm:text-6xl">
            {tour.title}
          </h1>
          {tour.subtitle && (
            <p className="mt-3 max-w-2xl font-serif text-2xl italic text-cream/85">{tour.subtitle}</p>
          )}
        </div>
      </section>

      <div className="aipan-zigzag" aria-hidden="true" />
      <section className="pahadi-bg py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-8">
            <div className="flex items-start gap-3 border border-gold/50 bg-gold/10 p-5 text-xs leading-relaxed text-earth-dark">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
              <p>{tour.disclaimer}</p>
            </div>

            <div>
              <h2 className="font-serif text-3xl text-forest">Journey Concept</h2>
              <p className="mt-3 text-base leading-relaxed text-charcoal/80">{tour.summary}</p>
              {tour.overview && (
                <p className="mt-4 text-base leading-relaxed text-charcoal/78">{tour.overview}</p>
              )}
            </div>

            <div>
              <h2 className="mb-6 font-serif text-3xl text-forest">Proposed Route Sequence</h2>
              <RouteProgressLine stops={tour.proposedStops || []} />
            </div>

            {tour.experiencesIncluded?.length > 0 && (
              <div className="border border-forest/15 bg-cream-soft p-7">
                <h2 className="font-serif text-2xl text-forest">Experiences This Circuit May Include</h2>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {tour.experiencesIncluded.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-charcoal/80">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-28 space-y-5">
              <div className="bg-forest p-7 text-cream shadow-editorial">
                <p className="hk-eyebrow-light">Custom Quote Only</p>
                <h3 className="mt-2 font-serif text-3xl leading-tight">
                  Request a Verified Route Plan
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-cream/75">{tour.pricingNote}</p>

                <div className="mt-5 space-y-2 border-t border-cream/15 pt-4 text-xs text-cream/85">
                  <p className="flex items-start gap-2">
                    <Compass className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
                    <span>Gateway: {tour.startingGateway}</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
                    <span>Season: {tour.bestSeason}</span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => openEnquiry({ selectedPackage: tour.title })}
                  className="hk-btn-gold mt-6 w-full justify-center"
                >
                  Enquire About {tour.code}
                </button>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
