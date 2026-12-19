import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  BatteryCharging,
  Building2,
  Camera,
  ChevronLeft,
  ChevronRight,
  Compass,
  Home,
  Layers,
  MessageCircle,
  Mountain,
  Wifi,
} from 'lucide-react';
import { fetchStays } from '../../api/client.js';
import { buildWhatsAppUrl, WHATSAPP_PRESETS } from '../../config/siteConfig.js';
import { useSiteConfig } from '../../context/SiteConfigContext.jsx';
import MediaLightbox from '../common/MediaLightbox.jsx';

const PILL_ICONS = [Home, Compass, Layers, Mountain, Wifi, BatteryCharging];

/**
 * Screenshot 3 inspired asymmetric Stay Showcase Slider.
 * Automatically loads ALL published stays from MongoDB (/api/stays) so every new
 * property added from /admin appears right here inside the slider.
 */
export default function StaysShowcaseSlider() {
  const { config } = useSiteConfig();
  const [stays, setStays] = useState([]);
  const [idx, setIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  useEffect(() => {
    fetchStays().then((res) => setStays(res.data || []));
  }, []);

  if (stays.length === 0) return null;

  const stay = stays[idx % stays.length];
  const prev = () => setIdx((i) => (i - 1 + stays.length) % stays.length);
  const next = () => setIdx((i) => (i + 1) % stays.length);

  const pills = (stay.confirmedAmenities?.length ? stay.confirmedAmenities : stay.stayOptions || []).slice(0, 6);
  const hasRealHero = stay.heroImage?.url && !stay.heroImage?.isRepresentativePlaceholder;
  const gallery = stay.gallery || [];
  const lightboxItems = gallery.map((g) => ({
    src: g.url,
    alt: g.alt || stay.name,
    label: stay.name,
    sub: g.caption || '',
  }));

  return (
    <section className="pahadi-bg py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Slider controls bar when multiple stays exist (or subtle indicator) */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="hk-eyebrow">
              <Building2 className="h-3.5 w-3.5" />
              {stays.length > 1 ? `Our Stays (${idx + 1} / ${stays.length})` : 'Flagship Mountain Stay'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {stays.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous stay"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-forest/20 bg-cream-soft text-forest transition-colors hover:bg-forest hover:text-cream"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next stay"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-forest/20 bg-cream-soft text-forest transition-colors hover:bg-forest hover:text-cream"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </>
            )}
            <Link
              to="/stays"
              className="rounded-full border border-forest/20 bg-cream-soft px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-forest hover:bg-forest hover:text-cream"
            >
              All Stays
            </Link>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={stay.slug || stay._id || idx}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
          >
            {/* Left: Asymmetric photo mosaic + extra views strip (all clickable!) */}
            <div className="space-y-4 lg:col-span-6">
              <div className="overflow-hidden rounded-pahadi-lg border border-earth/25 bg-cream-dark/50 shadow-card">
                {stay.heroImage?.url ? (
                  <button
                    type="button"
                    onClick={() => gallery.length > 0 && setLightboxIdx(0)}
                    className="relative block aspect-[16/10] w-full cursor-zoom-in text-left"
                  >
                    <img
                      src={stay.heroImage.url}
                      alt={stay.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                    {!hasRealHero && (
                      <span className="absolute bottom-3 left-3 rounded-full bg-forest-deep/80 px-3 py-1 text-[10px] font-medium text-cream/90 backdrop-blur-sm">
                        Representative visual · Owner photo slot
                      </span>
                    )}
                  </button>
                ) : (
                  <div className="flex aspect-[16/10] flex-col items-center justify-center border-2 border-dashed border-earth/35 p-8 text-center">
                    <Camera className="h-8 w-8 text-geru" />
                    <p className="mt-3 font-serif text-2xl text-forest">{stay.name} — Main View</p>
                    <p className="mt-1 text-xs text-charcoal/65">Reserved for owner-supplied property photography.</p>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[1, 2].map((gi) => (
                  <div key={gi} className="overflow-hidden rounded-pahadi border border-dashed border-earth/35 bg-cream-soft">
                    {gallery[gi]?.url ? (
                      <button
                        type="button"
                        onClick={() => setLightboxIdx(gi)}
                        className="block w-full cursor-zoom-in"
                      >
                        <img
                          src={gallery[gi].url}
                          alt={gallery[gi].alt || stay.name}
                          loading="lazy"
                          className="aspect-[16/10] w-full object-cover transition-transform duration-700 hover:scale-105"
                        />
                      </button>
                    ) : (
                      <div className="flex aspect-[16/10] flex-col items-center justify-center p-4 text-center">
                        <Mountain className="h-5 w-5 text-forest" />
                        <p className="mt-1.5 text-xs font-semibold text-forest">
                          {gi === 1 ? 'Balcony & Views' : 'Room Interiors'}
                        </p>
                        <p className="text-[10px] text-charcoal/55">Owner photo slot</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {gallery.length > 3 && (
                <div className="grid grid-cols-3 gap-3">
                  {gallery.slice(3, 6).map((g, offset) => (
                    <button
                      key={g.url}
                      type="button"
                      onClick={() => setLightboxIdx(offset + 3)}
                      className="overflow-hidden rounded-pahadi border border-earth/25 bg-cream-soft cursor-zoom-in"
                    >
                      <img
                        src={g.url}
                        alt={g.alt || stay.name}
                        loading="lazy"
                        className="aspect-[16/10] w-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Crisp headline, 2-col feature pills & WhatsApp button */}
            <div className="lg:col-span-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-geru">
                {stay.locationLabel}
              </p>
              <h2 className="mt-2 font-serif text-4xl font-semibold uppercase leading-[1.06] text-forest sm:text-5xl">
                {stay.name}
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-charcoal/78 sm:text-base">
                {stay.summary}
              </p>

              {pills.length > 0 && (
                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {pills.map((item, i) => {
                    const Icon = PILL_ICONS[i % PILL_ICONS.length];
                    return (
                      <div
                        key={item}
                        className="flex items-center gap-2.5 rounded-xl border border-forest/15 bg-cream-soft px-4 py-3 text-xs font-semibold text-forest shadow-sm"
                      >
                        <Icon className="h-4 w-4 shrink-0 text-geru" />
                        <span className="leading-snug">{item}</span>
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={buildWhatsAppUrl(WHATSAPP_PRESETS.stay(stay.name), config.whatsappNumber)}
                  target="_blank"
                  rel="noreferrer"
                  className="hk-btn-primary"
                >
                  <MessageCircle className="h-4 w-4" />
                  Enquire for {stay.name.split(' ')[0]} Stay
                </a>
                <Link to={`/stays/${stay.slug}`} className="hk-btn-outline">
                  View Details
                </Link>
              </div>
              <p className="mt-3 text-[11px] text-charcoal/60">
                Rates & availability shared directly on WhatsApp · Add more stays anytime in /admin
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Pagination dots */}
        {stays.length > 1 && (
          <div className="mt-8 flex justify-center gap-2">
            {stays.map((s, i) => (
              <button
                key={s.slug || i}
                type="button"
                aria-label={`View stay ${i + 1}`}
                onClick={() => setIdx(i)}
                className={`h-2.5 rounded-full transition-all ${
                  i === idx ? 'w-8 bg-geru' : 'w-2.5 bg-forest/25 hover:bg-forest/50'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      <MediaLightbox
        items={lightboxItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={setLightboxIdx}
      />
    </section>
  );
}
