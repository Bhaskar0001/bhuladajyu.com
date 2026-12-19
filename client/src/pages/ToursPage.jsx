import { useEffect, useState } from 'react';
import { Compass, MessageCircle } from 'lucide-react';
import { fetchDestinations, fetchTours } from '../api/client.js';
import { useEnquiry } from '../context/EnquiryContext.jsx';
import { buildWhatsAppUrl, WHATSAPP_PRESETS } from '../config/siteConfig.js';
import { useSiteConfig } from '../context/SiteConfigContext.jsx';
import SeoHead from '../components/common/SeoHead.jsx';
import Breadcrumbs from '../components/common/Breadcrumbs.jsx';
import AmbientVideo from '../components/common/AmbientVideo.jsx';
import MediaLightbox from '../components/common/MediaLightbox.jsx';
import { AipanStrip } from '../components/pahadi/PahadiDecor.jsx';

const JOURNEY_MOMENTS = [
  { src: '/images/real/real-sunset-cliff-road.webp', label: 'Sunset Cliff Road', sub: 'Golden evening drive' },
  { src: '/images/real/real-mist-valley-terraces.webp', label: 'Misty Terraces', sub: 'Quiet dawn valley' },
  { src: '/images/real/real-dramatic-clouds-valley.webp', label: 'Cloud Valley', sub: 'Monsoon hills' },
  { src: '/images/real/real-pine-river-bend.webp', label: 'Pine & River Bend', sub: 'Scenic viewpoint' },
  { src: '/images/real/real-mist-ribbon-valley.webp', label: 'Ribbon of Mist', sub: 'Floating hill clouds' },
  { src: '/images/real/real-mountain-fruit-view.webp', label: 'Orchard Harvest', sub: 'Local mountain produce' },
];
import { MountainLayerParallax, PahadiScrollJourney } from '../components/pahadi/PahadiScrollEffects.jsx';

const FILTER_TABS = [
  { id: 'all', label: 'All Circuits' },
  { id: 'regional-circuit', label: 'Off-Beat Villages' },
  { id: 'road-trip', label: 'Road Trips' },
  { id: 'river-valley', label: 'Ramganga Valley' },
  { id: 'heritage', label: 'Religious & Heritage' },
  { id: 'highland-trek', label: 'Highland Treks' },
];

export default function ToursPage() {
  const [tours, setTours] = useState([]);
  const [destinations, setDestinations] = useState([]);
  const [filter, setFilter] = useState('all');
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const { openQuiz } = useEnquiry();
  const { config } = useSiteConfig();

  useEffect(() => {
    fetchTours().then((r) => setTours(r.data));
    fetchDestinations().then((r) => setDestinations(r.data));
  }, []);

  const imgMap = new Map(destinations.map((d) => [d.slug, d.heroImage?.url]));
  const visible =
    filter === 'all'
      ? tours
      : tours.filter((t) => t.category === filter || (filter === 'heritage' && t.category === 'short-escape'));

  return (
    <>
      <SeoHead
        title="Travel Circuits (Start → End Scroll Guide) — BHULADAJYU"
        description="Scroll through every proposed Kumaon & Garhwal circuit from Start to End with animated mountain trail paths, real photos and WhatsApp customisation."
        path="/tours"
      />

      <AmbientVideo
        src="/videos/real/real-river-dusk-reel.mp4"
        poster="/videos/posters/real-river-dusk-reel.webp"
        alt="Flowing Himalayan river at dusk along BHULADAJYU mountain journey routes"
        priority
        showControls
        controlsPosition="left"
        className="flex min-h-[68vh] items-end pb-14 pt-36 text-cream sm:min-h-[78vh] sm:pb-20"
        overlayClassName="bg-gradient-to-t from-forest-deep/85 via-forest-deep/20 to-forest-deep/35"
      >
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
          <Breadcrumbs items={[{ label: 'Journeys' }]} light />
          <span className="hk-eyebrow-light">Start → Finish Scroll Circuits</span>
          <h1 className="mt-3 max-w-3xl font-serif text-5xl font-semibold leading-[1.04] sm:text-6xl">
            Every Circuit, Drawn As You Scroll.
          </h1>
          <p className="mt-3 max-w-xl text-sm text-cream/85 sm:text-base">
            Scroll down to trace each journey stop by stop — customised pricing, zero fake fixed rates.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button type="button" onClick={openQuiz} className="hk-btn-gold">
              <Compass className="h-4 w-4" />
              30-Second Route Matcher
            </button>
            <a
              href={buildWhatsAppUrl(WHATSAPP_PRESETS.general, config.whatsappNumber)}
              target="_blank"
              rel="noreferrer"
              className="hk-btn-outline-light"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Custom Trip
            </a>
          </div>
        </div>
      </AmbientVideo>

      <AipanStrip variant="geru" />

      {/* Real Journey & Road Moments Strip */}
      <section className="pahadi-forest-bg py-12 text-cream sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-7 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="hk-eyebrow-light">Shot On Ground</span>
              <h2 className="mt-2 font-serif text-3xl font-bold sm:text-4xl">
                Real Views Along Our Mountain Routes
              </h2>
            </div>
            <p className="text-xs text-cream/65">Click any photo to open gallery</p>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {JOURNEY_MOMENTS.map((item, idx) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group overflow-hidden rounded-pahadi border border-cream/15 bg-forest text-left shadow-card transition-transform hover:-translate-y-0.5"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.label}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-2.5">
                  <p className="font-serif text-sm font-semibold leading-tight text-cream">{item.label}</p>
                  <p className="text-[10px] text-cream/65">{item.sub}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Sorted sticky filter bar + Start->End Animated Circuit Journeys */}
      <section className="pahadi-bg py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          {/* Quick filter pills */}
          <div className="mb-8 flex flex-wrap justify-center gap-2">
            {FILTER_TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setFilter(t.id)}
                className={`rounded-full px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] transition-all ${
                  filter === t.id
                    ? 'bg-geru text-cream shadow-warm'
                    : 'border border-forest/20 bg-cream-soft text-forest hover:bg-forest/5'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Quick jump pills */}
          <div className="mb-12 flex flex-wrap justify-center gap-2">
            {visible.map((t) => (
              <a
                key={t.slug}
                href={`#${t.slug}`}
                className="rounded-full border border-gold/45 bg-cream px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-earth-dark hover:bg-gold hover:text-forest-deep"
              >
                {t.code || t.title}
              </a>
            ))}
          </div>

          <div className="space-y-16">
            {visible.map((tour, idx) => {
              const stops = (tour.proposedStops || []).map((s) => ({
                ...s,
                image:
                  s.image ||
                  (s.name?.toLowerCase().includes('kalinka')
                    ? '/images/destinations/kalinka-mandir/cover.webp'
                    : imgMap.get(s.destinationSlug) || tour.heroImage?.url),
              }));

              return (
                <div key={tour.slug} id={tour.slug} className="scroll-mt-24">
                  <PahadiScrollJourney
                    badge={`${tour.code || 'Circuit'} · ${tour.durationLabel}`}
                    title={tour.title}
                    subtitle={tour.subtitle || tour.summary}
                    stops={stops}
                    accent={idx % 2 === 0 ? 'geru' : 'gold'}
                    whatsappSubject={WHATSAPP_PRESETS.circuit(tour.title)}
                    provisionalNote={tour.disclaimer || 'Proposed circuit — enquire to confirm exact route, drive times & negotiable pricing.'}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <MountainLayerParallax />

      <MediaLightbox
        items={JOURNEY_MOMENTS}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={setLightboxIdx}
      />
    </>
  );
}
