import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Clock,
  Compass,
  MapPin,
  MessageCircle,
  ShieldAlert,
  Utensils,
} from 'lucide-react';
import { fetchDestinationBySlug, fetchDestinations, fetchTours } from '../api/client.js';
import { buildWhatsAppUrl, WHATSAPP_PRESETS } from '../config/siteConfig.js';
import { useSiteConfig } from '../context/SiteConfigContext.jsx';
import { useEnquiry } from '../context/EnquiryContext.jsx';
import SeoHead from '../components/common/SeoHead.jsx';
import Breadcrumbs from '../components/common/Breadcrumbs.jsx';
import VerificationBadge from '../components/common/VerificationBadge.jsx';
import LoadingCurtain from '../components/animations/LoadingCurtain.jsx';
import ParallaxFrame from '../components/animations/ParallaxFrame.jsx';
import AmbientVideo from '../components/common/AmbientVideo.jsx';
import MediaLightbox from '../components/common/MediaLightbox.jsx';

export default function DestinationDetailPage() {
  const { slug } = useParams();
  const { openEnquiry } = useEnquiry();
  const { config } = useSiteConfig();
  const [dest, setDest] = useState(null);
  const [allDests, setAllDests] = useState([]);
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  useEffect(() => {
    setLoading(true);
    Promise.all([fetchDestinationBySlug(slug), fetchTours(), fetchDestinations()])
      .then(([dRes, tRes, aRes]) => {
        setDest(dRes.data);
        setTours(tRes.data);
        setAllDests(aRes.data);
      })
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <LoadingCurtain label="Loading destination guide..." />;

  if (!dest) {
    return (
      <section className="mx-auto max-w-3xl px-5 py-40 text-center">
        <h1 className="font-serif text-4xl text-forest">Destination Not Found</h1>
        <p className="mt-3 text-sm text-charcoal/70">
          This destination may be unpublished pending location verification.
        </p>
        <Link to="/destinations" className="hk-btn-primary mt-6">
          Browse All Destinations
        </Link>
      </section>
    );
  }

  const relatedTours = tours.filter((t) => (dest.relatedTourSlugs || []).includes(t.slug));
  const galleryItems = (dest.gallery || []).map((g) => ({
    src: g.url,
    alt: g.alt || dest.name,
    label: dest.name,
    sub: g.caption || '',
  }));
  const nearbyCards = (dest.nearbyRelations || [])
    .map((rel) => {
      const target = allDests.find((d) => d.slug === rel.slug);
      return target ? { ...target, relationType: rel.relationType, distanceNote: rel.distanceNote } : null;
    })
    .filter(Boolean);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'TouristDestination',
    name: dest.name,
    description: dest.summary,
    ...(dest.mapPinVerified && dest.coordinates?.lat
      ? {
          geo: {
            '@type': 'GeoCoordinates',
            latitude: dest.coordinates.lat,
            longitude: dest.coordinates.lng,
          },
        }
      : {}),
  };

  return (
    <>
      <SeoHead
        title={dest.seo?.title || `${dest.name} Travel Guide`}
        description={dest.seo?.description || dest.summary}
        path={`/destinations/${dest.slug}`}
        image={dest.heroImage?.url}
        schema={schema}
      />

      {/* Full-bleed editorial banner */}
      <section className="relative flex min-h-[68vh] items-end bg-forest-deep text-cream">
        <ParallaxFrame
          src={dest.heroImage?.url}
          alt={dest.heroImage?.alt || dest.name}
          className="absolute inset-0 h-full w-full"
          eager
        >
          <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/92 via-forest-deep/45 to-forest-deep/25" />
        </ParallaxFrame>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-14 pt-32 sm:px-8">
          <Breadcrumbs
            items={[{ label: 'Destinations', to: '/destinations' }, { label: dest.name }]}
            light
          />
          <div className="flex flex-wrap items-center gap-3">
            <span className="border border-gold-light/40 bg-forest-deep/45 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-light backdrop-blur-sm">
              {dest.clusterLabel}
            </span>
            <VerificationBadge
              status={dest.verificationStatus}
              label={dest.mapPinVerified ? 'Public Pin Verified' : 'Exact Pin Pending'}
            />
          </div>

          <h1 className="mt-4 font-serif text-5xl font-medium leading-[1.04] sm:text-6xl lg:text-7xl">
            {dest.name}
          </h1>
          {dest.nameHi && (
            <p className="mt-2 font-devanagari text-lg text-gold-light/90">{dest.nameHi}</p>
          )}
          {dest.tagline && (
            <p className="mt-3 max-w-2xl font-serif text-2xl italic text-cream/90">
              {dest.tagline}
            </p>
          )}
          {dest.heroImage?.caption && (
            <p className="mt-5 text-[10px] uppercase tracking-[0.16em] text-cream/65">
              Visual note: {dest.heroImage.caption}
            </p>
          )}
        </div>
      </section>

      {/* Main Content */}
      <div className="aipan-zigzag" aria-hidden="true" />
      <section className="pahadi-bg py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-8">
            {dest.alternateSpelling && (
              <div className="flex items-start gap-3 border border-gold/50 bg-gold/10 p-4 text-xs text-earth-dark">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
                <p>
                  <strong>Spelling note:</strong> Also referred to as{' '}
                  <em>{dest.alternateSpelling}</em>.
                </p>
              </div>
            )}

            <div>
              <h2 className="font-serif text-3xl text-forest">About {dest.name}</h2>
              <p className="mt-4 text-base leading-relaxed text-charcoal/80">{dest.summary}</p>
              {dest.description && (
                <p className="mt-4 text-base leading-relaxed text-charcoal/78">{dest.description}</p>
              )}
            </div>

            {/* Real Video Reel & Photo Gallery */}
            {(dest.videoReel?.src || galleryItems.length > 0) && (
              <div className="space-y-6 border-y border-forest/15 py-8">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="hk-eyebrow">Photo & Video Gallery</p>
                    <h2 className="mt-2 font-serif text-3xl text-forest">
                      Real Views of {dest.name}
                    </h2>
                  </div>
                  <Link
                    to="/gallery"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-geru hover:text-forest"
                  >
                    Full Archive <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                {dest.videoReel?.src && (
                  <figure className="overflow-hidden rounded-pahadi-lg border border-forest/15 bg-forest-deep shadow-editorial">
                    <AmbientVideo
                      src={dest.videoReel.src}
                      poster={dest.videoReel.poster || dest.heroImage?.url}
                      alt={dest.videoReel.title || dest.name}
                      showControls
                      className="aspect-[16/10] max-h-[460px] w-full"
                    />
                    {(dest.videoReel.title || dest.videoReel.caption) && (
                      <figcaption className="bg-forest-deep px-5 py-3.5 text-cream">
                        {dest.videoReel.title && (
                          <p className="font-serif text-xl font-medium">{dest.videoReel.title}</p>
                        )}
                        {dest.videoReel.caption && (
                          <p className="mt-0.5 text-xs text-cream/70">{dest.videoReel.caption}</p>
                        )}
                      </figcaption>
                    )}
                  </figure>
                )}

                {galleryItems.length > 0 && (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                    {galleryItems.map((img, i) => (
                      <button
                        key={img.src}
                        type="button"
                        onClick={() => setLightboxIdx(i)}
                        className="group overflow-hidden rounded-pahadi border border-forest/15 bg-cream-soft text-left shadow-card transition-all hover:-translate-y-0.5 hover:shadow-editorial"
                      >
                        <div className="aspect-[4/3] overflow-hidden bg-forest-deep">
                          <img
                            src={img.src}
                            alt={img.alt}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        </div>
                        {img.sub && (
                          <p className="line-clamp-2 p-3 text-xs leading-relaxed text-charcoal/75">
                            {img.sub}
                          </p>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Key facts strip */}
            <div className="grid grid-cols-1 gap-5 border-y border-forest/15 py-7 sm:grid-cols-3">
              <div>
                <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-deep">
                  <Calendar className="h-3.5 w-3.5" /> Best Season
                </p>
                <p className="mt-2 text-sm leading-relaxed text-forest">{dest.bestSeason}</p>
              </div>
              <div>
                <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-deep">
                  <Clock className="h-3.5 w-3.5" /> Suggested Time
                </p>
                <p className="mt-2 text-sm leading-relaxed text-forest">{dest.suggestedDuration}</p>
              </div>
              <div>
                <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-deep">
                  <MapPin className="h-3.5 w-3.5" /> District
                </p>
                <p className="mt-2 text-sm leading-relaxed text-forest">{dest.district}</p>
              </div>
            </div>

            <div>
              <h2 className="font-serif text-3xl text-forest">How to Reach</h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/80">{dest.howToReach}</p>
              {dest.elevationNote && (
                <p className="mt-2 text-xs text-charcoal/60">Terrain: {dest.elevationNote}</p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              {dest.highlights?.length > 0 && (
                <div className="border border-forest/15 bg-cream-soft p-6">
                  <h3 className="font-serif text-2xl text-forest">Highlights</h3>
                  <ul className="mt-4 space-y-2.5 text-sm text-charcoal/80">
                    {dest.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <Compass className="mt-1 h-3.5 w-3.5 shrink-0 text-gold-deep" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {dest.thingsToDo?.length > 0 && (
                <div className="border border-forest/15 bg-cream-soft p-6">
                  <h3 className="font-serif text-2xl text-forest">Things to Do</h3>
                  <ul className="mt-4 space-y-2.5 text-sm text-charcoal/80">
                    {dest.thingsToDo.map((t) => (
                      <li key={t} className="flex items-start gap-2">
                        <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 text-forest" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {dest.localFood?.length > 0 && (
              <div>
                <h2 className="inline-flex items-center gap-2 font-serif text-3xl text-forest">
                  <Utensils className="h-6 w-6 text-gold-deep" /> Local Food Notes
                </h2>
                <p className="mt-2 text-xs text-charcoal/60">
                  Dishes are seasonal and dependent on host kitchen availability.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {dest.localFood.map((dish) => (
                    <span
                      key={dish}
                      className="border border-forest/15 bg-cream-soft px-3.5 py-1.5 text-xs font-medium text-forest"
                    >
                      {dish}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {dest.safetyNotes && (
              <div className="flex items-start gap-3 border border-earth/30 bg-earth/10 p-5 text-sm text-earth-dark">
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" />
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.16em]">
                    Safety & Responsible Travel
                  </h3>
                  <p className="mt-1 leading-relaxed">{dest.safetyNotes}</p>
                </div>
              </div>
            )}

            {dest.faqs?.length > 0 && (
              <div>
                <h2 className="font-serif text-3xl text-forest">Frequently Asked Questions</h2>
                <div className="mt-4 divide-y divide-forest/15 border-t border-forest/15">
                  {dest.faqs.map((f) => (
                    <div key={f.question} className="py-4">
                      <h3 className="font-serif text-xl text-forest">{f.question}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-charcoal/78">{f.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* EXPLORE NEARBY — Connected Destination Graph */}
            {nearbyCards.length > 0 && (
              <div className="border-t border-forest/15 pt-10">
                <p className="hk-eyebrow">Connected Regional Network</p>
                <h2 className="mt-2 font-serif text-3xl text-forest">Explore Nearby</h2>
                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {nearbyCards.map((nb) => (
                    <Link
                      key={nb.slug}
                      to={`/destinations/${nb.slug}`}
                      className="group flex flex-col border border-forest/15 bg-cream-soft transition-shadow hover:shadow-card"
                    >
                      <div className="aspect-[16/9] overflow-hidden bg-forest-deep">
                        <img
                          src={nb.heroImage?.url}
                          alt={nb.name}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-4">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-deep">
                          {nb.relationType} · {nb.distanceNote}
                        </span>
                        <h3 className="mt-1 font-serif text-xl text-forest">{nb.name}</h3>
                        <p className="mt-1 line-clamp-2 text-xs text-charcoal/72">{nb.summary}</p>
                        <span className="mt-3 inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-forest">
                          View Place <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sticky sidebar */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="sticky top-28 space-y-6">
              <div className="space-y-3 bg-forest p-7 text-cream shadow-editorial">
                <p className="hk-eyebrow-light">Create a Trip Around This Place</p>
                <h3 className="font-serif text-3xl leading-tight">
                  Combine {dest.name} with nearby places.
                </h3>
                <p className="text-xs leading-relaxed text-cream/75">
                  {config.pricingStatement}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    openEnquiry({
                      selectedDestination: dest.name,
                      message: `Create a customised trip around ${dest.name}${nearbyCards.length ? ` (considering nearby: ${nearbyCards.map((n) => n.name).join(', ')})` : ''}.`,
                    })
                  }
                  className="hk-btn-gold w-full justify-center"
                >
                  Create a Trip Around {dest.name}
                </button>
                <a
                  href={buildWhatsAppUrl(WHATSAPP_PRESETS.destination(dest.name), config.whatsappNumber)}
                  target="_blank"
                  rel="noreferrer"
                  className="hk-btn-outline-light w-full justify-center"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Planner
                </a>
              </div>

              <div className="border border-forest/15 bg-cream-soft p-6 text-xs">
                <p className="font-semibold uppercase tracking-[0.16em] text-forest">
                  Geographic Verification
                </p>
                {dest.mapPinVerified && dest.coordinates?.lat ? (
                  <p className="mt-2 font-mono text-charcoal/75">
                    {dest.coordinates.lat.toFixed(4)}° N, {dest.coordinates.lng.toFixed(4)}° E
                  </p>
                ) : (
                  <p className="mt-2 text-earth-dark">
                    Exact GPS pin intentionally omitted until owner confirms location on ground.
                  </p>
                )}
                {dest.verificationNote && (
                  <p className="mt-2 leading-relaxed text-charcoal/65">{dest.verificationNote}</p>
                )}
              </div>

              {relatedTours.length > 0 && (
                <div className="border border-forest/15 bg-cream-soft p-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-deep">
                    Related Proposed Circuits
                  </p>
                  <ul className="mt-4 space-y-3">
                    {relatedTours.map((tour) => (
                      <li key={tour.slug}>
                        <Link
                          to={`/tours/${tour.slug}`}
                          className="group block border-b border-forest/10 pb-3 last:border-b-0 last:pb-0"
                        >
                          <p className="font-serif text-lg text-forest group-hover:text-gold-deep">
                            {tour.title}
                          </p>
                          <p className="text-[11px] text-charcoal/60">{tour.durationLabel}</p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </aside>
        </div>
      </section>

      <MediaLightbox
        items={galleryItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={setLightboxIdx}
      />
    </>
  );
}
