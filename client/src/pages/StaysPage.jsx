import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Clock, MessageCircle, ShieldCheck } from 'lucide-react';
import { fetchStays } from '../api/client.js';
import { useEnquiry } from '../context/EnquiryContext.jsx';
import { buildWhatsAppUrl, WHATSAPP_PRESETS } from '../config/siteConfig.js';
import { useSiteConfig } from '../context/SiteConfigContext.jsx';
import SeoHead from '../components/common/SeoHead.jsx';
import Breadcrumbs from '../components/common/Breadcrumbs.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import AmbientVideo from '../components/common/AmbientVideo.jsx';
import VerificationBadge from '../components/common/VerificationBadge.jsx';
import LocationsNetworkSection from '../components/sections/LocationsNetworkSection.jsx';
import { AipanLotus } from '../components/pahadi/PahadiDecor.jsx';
import { AipanScrollSeal, MountainLayerParallax } from '../components/pahadi/PahadiScrollEffects.jsx';

export default function StaysPage() {
  const [stays, setStays] = useState([]);
  const { openEnquiry } = useEnquiry();
  const { config } = useSiteConfig();

  useEffect(() => {
    fetchStays().then((r) => setStays(r.data));
  }, []);

  return (
    <>
      <SeoHead
        title="Village Stays & Homestays — Off-Beat Kumaon"
        description="Discover BHULADAJYU’s flagship Local Village family home (under preparation) and upcoming verified partner village homestays across western Almora."
        path="/stays"
      />

      <AmbientVideo
        sources={[
          {
            kind: 'image',
            poster: '/images/stays/homestay-sunrise-glow.webp',
            label: 'Golden Sunrise From Homestay',
            durationMs: 4000,
          },
          {
            kind: 'video',
            src: '/videos/destinations/village-home-walk.mp4',
            poster: '/videos/posters/village-home-walk.webp',
            label: 'Village Home Walk',
            durationMs: 8000,
          },
          {
            kind: 'image',
            poster: '/images/stays/kotesarai-dotiyal-house-2.webp',
            label: 'Slate-Roof Stay & Orchard Path',
            durationMs: 4000,
          },
          {
            kind: 'video',
            src: '/videos/real/bhuladajyu-travel-stay-preview.mp4',
            poster: '/videos/posters/bhuladajyu-travel-stay-preview.webp',
            label: 'Stay & Travel Experience',
            durationMs: 8000,
          },
          {
            kind: 'image',
            poster: '/images/stays/kotesarai-balcony-river.webp',
            label: 'River & Terraced Valley Balcony',
            durationMs: 4000,
          },
          {
            kind: 'image',
            poster: '/images/stays/kotesarai-village-balcony.webp',
            label: 'Drifting Monsoon Clouds & Village',
            durationMs: 4000,
          },
        ]}
        alt="Real sunrise, traditional village stays and balcony views at BHULADAJYU"
        priority
        showControls
        controlsPosition="left"
        className="flex min-h-[72vh] items-end pb-14 pt-36 text-cream sm:min-h-[82vh] sm:pb-20"
        overlayClassName="bg-gradient-to-t from-forest-deep/65 via-transparent to-forest-deep/22"
      >
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
          <Breadcrumbs items={[{ label: 'Stays' }]} light />
          <SectionHeading
            eyebrow="Honest Hospitality"
            title="Homes First. Resorts Never."
            description="Operating from Deghat, we start with our renovated flagship property in Local Village (three buildings ready to host) before expanding across distinct off-beat villages including Dotiyal, Nagchula Khal, Pilsain and Sarainkhet."
            light
          />
        </div>
      </AmbientVideo>

      <div className="aipan-zigzag" aria-hidden="true" />

      {/* Real Video + Sunrise & Stay House Views */}
      <section className="pahadi-forest-bg py-14 text-cream sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-pahadi-lg border border-gold/30 shadow-editorial">
              <AmbientVideo
                src="/videos/real/bhuladajyu-travel-stay-preview.mp4"
                poster="/videos/posters/bhuladajyu-travel-stay-preview.webp"
                alt="What guests experience in BHULADAJYU travel and stays"
                showControls
                controlsPosition="left"
                className="aspect-[9/14] max-h-[470px] w-full"
              />
            </div>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <div>
              <span className="hk-eyebrow-light">See What Awaits You</span>
              <h2 className="mt-3 font-serif text-3xl font-bold sm:text-5xl">
                Real Mornings, Stone Homes & Valley Sunrise
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-cream/80 sm:text-base">
                Every photograph and clip below is shot directly from our own stays in the Local Village & Dotiyal belt — zero stock interiors, zero staged renders.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { src: '/images/stays/homestay-sunrise-glow.webp', label: 'Sunrise Glow From Stay' },
                { src: '/images/stays/homestay-sunrise-river.webp', label: 'Morning River & Mist' },
                { src: '/images/stays/kotesarai-dotiyal-house-1.webp', label: 'Local Village / Dotiyal Stay' },
                { src: '/images/stays/kotesarai-dotiyal-house-2.webp', label: 'Orchard Path & House' },
              ].map((img) => (
                <figure key={img.src} className="overflow-hidden rounded-pahadi border border-cream/15 bg-forest">
                  <img
                    src={img.src}
                    alt={img.label}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <figcaption className="px-3 py-2 text-[11px] font-medium text-cream/90">
                    {img.label}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="pahadi-bg relative overflow-hidden py-16 sm:py-24">
        <AipanScrollSeal size={240} className="absolute -right-20 top-12" />
        <div className="relative z-10 mx-auto max-w-7xl space-y-12 px-5 sm:px-8">
          {stays.map((stay, idx) => (
            <motion.article
              key={stay.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="grid grid-cols-1 overflow-hidden rounded-pahadi-lg border border-forest/15 bg-cream-soft shadow-editorial lg:grid-cols-12"
            >
              {/* Fixed overflow-safe image container (ZERO spill into text column!) */}
              <div className="relative min-h-[260px] w-full min-w-0 overflow-hidden bg-forest-deep lg:col-span-6 lg:min-h-[420px]">
                <img
                  src={stay.heroImage?.url}
                  alt={stay.heroImage?.alt || stay.name}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                />
                {stay.heroImage?.isRepresentativePlaceholder && (
                  <span className="absolute bottom-3 left-3 rounded-full bg-forest-deep/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-cream/90 backdrop-blur-sm">
                    Representative visual · Property photos pending
                  </span>
                )}
              </div>

              <div className="flex min-w-0 flex-col justify-between p-7 sm:p-10 lg:col-span-6">
                <div>
                  <VerificationBadge status={stay.verificationStatus} label={stay.statusLabel} />
                  <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-forest sm:text-4xl">
                    {stay.name}
                  </h2>
                  <p className="mt-1.5 text-xs font-bold uppercase tracking-[0.14em] text-geru">
                    {stay.locationLabel}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-charcoal/80">{stay.summary}</p>

                  {stay.stayOptions?.length > 0 && (
                    <div className="mt-6 border-t border-forest/10 pt-5">
                      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-gold-deep">
                        Confirmed Stay Formats
                      </p>
                      <ul className="mt-3 grid grid-cols-1 gap-2 text-xs text-charcoal/80 sm:grid-cols-2">
                        {stay.stayOptions.map((opt) => (
                          <li key={opt} className="rounded-xl border border-forest/10 bg-cream px-3 py-2 font-medium text-forest">
                            {opt}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link to={`/stays/${stay.slug}`} className="hk-btn-primary">
                    View Details
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={buildWhatsAppUrl(WHATSAPP_PRESETS.stay(stay.name), config.whatsappNumber)}
                    target="_blank"
                    rel="noreferrer"
                    className="hk-btn-outline"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Ask Price on WhatsApp
                  </a>
                </div>
              </div>
            </motion.article>
          ))}

          <AipanLotus />

          {/* Partner homestay invitation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            className="grid grid-cols-1 items-center gap-8 rounded-pahadi-lg border border-gold/40 bg-cream p-8 shadow-card sm:p-12 lg:grid-cols-12"
          >
            <div className="lg:col-span-8">
              <span className="hk-eyebrow inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4" /> Growing Regional Network
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-forest sm:text-4xl">
                Own a Traditional Home in Manila, Dotiyal, Sarainkhet or Pilsain?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
                BHULADAJYU partners selectively with local families who share our standards for cleanliness, warm hospitality, authentic food and transparent pricing. We do not list unverified properties or fake inventory.
              </p>
            </div>
            <div className="flex flex-col items-start lg:col-span-4 lg:items-end">
              <button
                type="button"
                onClick={() =>
                  openEnquiry({
                    message: 'Interested in partnering my village home with BHULADAJYU.',
                  })
                }
                className="hk-btn-primary"
              >
                Register Partner Interest
              </button>
              <p className="mt-2 inline-flex items-center gap-1 text-[11px] text-charcoal/55">
                <Clock className="h-3 w-3" /> In-person verification required before listing
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <MountainLayerParallax />
      <LocationsNetworkSection />
    </>
  );
}
