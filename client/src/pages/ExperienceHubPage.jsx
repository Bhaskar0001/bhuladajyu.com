import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Flame, MessageCircle, Music, ShieldAlert, Sparkles } from 'lucide-react';
import { fetchDestinations } from '../api/client.js';
import { buildWhatsAppUrl } from '../config/siteConfig.js';
import { useSiteConfig } from '../context/SiteConfigContext.jsx';
import SeoHead from '../components/common/SeoHead.jsx';
import Breadcrumbs from '../components/common/Breadcrumbs.jsx';
import MediaFrame from '../components/common/MediaFrame.jsx';
import AmbientVideo from '../components/common/AmbientVideo.jsx';

const HUB_CONFIG = {
  religious: {
    path: '/experiences/religious',
    pillar: 'religious',
    eyebrow: 'Living Kumaon · Hearth, Craft & Shrines',
    title: 'The Mountains Are More Than a View.',
    description:
      'Aipan courtyards, iron-kadhai kitchens, Hudka folk rhythms, and centuries-old Katyuri stone temples.',
    note: 'Important geographic honesty: Distant sites like Adi Badri (Chamoli), Budh Kedar (Tehri), and Devprayag Sangam are planned as separate multi-day extensions — never crammed into a single Almora day trip.',
    poster: '/images/experiences/religious-hero-temples.webp',
    waMsg: 'Hello BHULADAJYU! I am interested in a customised Religious, Temple & Pahadi Culture journey. Please share ideas and negotiable pricing.',
    isSacredEditorial: true,
  },
  adventure: {
    path: '/experiences/adventure',
    pillar: 'adventure-trek',
    eyebrow: 'Fun, Forest & High-Altitude Trails',
    title: 'Fun & Adventure Treks & Outdoors',
    description:
      'Forest hikes, open bugyal ridges, river-valley walks and mountain drives from Pilsain, Binsar Mahadev (Pauri), Dudhatoli, Brahmadungi, Marchula and the Ramganga corridor.',
    note: 'Trek distances, difficulty, forest permissions and weather advisories are verified before departure. Binsar Mahadev (Pauri Garhwal) is kept strictly distinct from Ranikhet Binsar & Binsar Wildlife Sanctuary.',
    poster: '/images/treks/binsar-bugyal-panorama.webp',
    waMsg: 'Hello BHULADAJYU! I want to plan a Fun & Adventure Trek / outdoor trip. Please share verified options and customised pricing.',
    isSacredEditorial: false,
  },
  heritage: {
    path: '/experiences/heritage',
    pillar: 'heritage-culture',
    eyebrow: 'Living History & Architecture',
    title: 'Heritage, Archaeology & Village Culture',
    description:
      'Explore Taleshwar’s 1915 Paurava copper-plate site, ASI-protected Katarmal Sun Temple, Lakhudiyar prehistoric rock art, Dwarahat’s ~55 Katyuri temples, Jageshwar Dham and rural Kumaoni life.',
    note: 'Opening hours, conservation guidelines and photography permissions at archaeological monuments are confirmed locally before visiting.',
    poster: '/images/experiences/religious-hero-temples.webp',
    waMsg: 'Hello BHULADAJYU! I am interested in a Heritage, Archaeology & Village Culture itinerary.',
    isSacredEditorial: true,
  },
};

const CULTURE_PILLARS = [
  {
    icon: Sparkles,
    title: 'Aipan Courtyards',
    copy: 'Traditional rice-paste & geru folk geometry adorning doorways and festive rituals across Kumaon.',
  },
  {
    icon: Music,
    title: 'Hudka & Folk Rhythms',
    copy: 'Living devotional Jagar songs, seasonal temple fairs and oral stories preserved by local elders.',
  },
  {
    icon: Flame,
    title: 'Katyuri Stone Temples',
    copy: 'Ancient Nagara shrines from Jageshwar and Dwarahat to Taleshwar, Katarmal and Adi Badri.',
  },
];

export default function ExperienceHubPage({ variant = 'religious' }) {
  const cfg = HUB_CONFIG[variant] || HUB_CONFIG.religious;
  const { config } = useSiteConfig();
  const [items, setItems] = useState([]);
  const [regionTab, setRegionTab] = useState('all');

  useEffect(() => {
    fetchDestinations().then((r) => {
      const matched = r.data.filter((d) => (d.experiencePillars || []).includes(cfg.pillar));
      setItems(matched);
    });
  }, [cfg.pillar]);

  const visible =
    regionTab === 'all'
      ? items
      : regionTab === 'core'
        ? items.filter((d) => d.isCoreRegion)
        : items.filter((d) => !d.isCoreRegion);

  return (
    <>
      <SeoHead title={cfg.title} description={cfg.description} path={cfg.path} image={cfg.poster} />

      {/* 1. ATMOSPHERIC FULL-SCREEN MISTY STONE TEMPLE HERO */}
      <section className="relative flex min-h-[76vh] w-full items-center overflow-hidden bg-[#0C1C28] text-cream sm:min-h-[84vh]">
        <img
          src={cfg.poster}
          alt={cfg.title}
          loading="eager"
          className="hero-slow-zoom absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0C1C28]/90 via-[#142B3B]/60 to-[#142B3B]/25"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-16 pt-36 sm:px-8">
          <Breadcrumbs items={[{ label: 'Experiences', to: '/experiences' }, { label: variant === 'religious' ? 'Religious & Culture' : variant === 'heritage' ? 'Heritage' : 'Adventure' }]} light />

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-[11px] font-bold uppercase tracking-[0.24em] text-gold-light"
          >
            {cfg.eyebrow}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="mt-4 max-w-2xl font-serif text-5xl font-semibold leading-[1.03] sm:text-6xl lg:text-[4.6rem]"
          >
            {cfg.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-cream/85"
          >
            {cfg.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a
              href={buildWhatsAppUrl(cfg.waMsg, config.whatsappNumber)}
              target="_blank"
              rel="noreferrer"
              className="hk-btn-primary"
            >
              <MessageCircle className="h-4 w-4" />
              Plan on WhatsApp
            </a>
            <Link to="/treks" className="hk-btn-outline-light">
              Religious & Highland Treks
            </Link>
          </motion.div>
        </div>
      </section>

      {/* SIGNATURE TERRACOTTA ZIGZAG AIPAN BORDER */}
      <div className="aipan-zigzag" aria-hidden="true" />

      {/* 2. WARM CREAM SPLIT — "Cooked Slow in Iron & Brass." */}
      {cfg.isSacredEditorial && (
        <section className="pahadi-bg py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.65 }}
              className="lg:col-span-6"
            >
              <div className="overflow-hidden rounded-pahadi-lg border-4 border-cream-soft shadow-editorial">
                <img
                  src="/images/experiences/village-kitchen.webp"
                  alt="Traditional Kumaoni iron kadhai kitchen hearth"
                  loading="lazy"
                  className="aspect-[16/11] w-full object-cover"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.65 }}
              className="lg:col-span-6"
            >
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-geru">
                Kumaoni Rasoi · Mountain Hearth
              </p>
              <h2 className="mt-3 font-serif text-4xl font-semibold leading-[1.08] text-forest sm:text-5xl">
                Cooked Slow in Iron & Brass.
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-charcoal/78 sm:text-base">
                Every temple visit in the hills carries the warmth of village kitchens — iron-skillet bhatt ki churkani, warm mandua roti, simple satvik thalis and stories shared beside a clay hearth.
              </p>
              <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                {CULTURE_PILLARS.map((p) => {
                  const Icon = p.icon;
                  return (
                    <div key={p.title} className="rounded-2xl border border-forest/12 bg-cream-soft p-4 shadow-sm">
                      <Icon className="h-5 w-5 text-geru" />
                      <h3 className="mt-2 font-serif text-lg font-semibold text-forest">{p.title}</h3>
                      <p className="mt-1 text-[11px] leading-relaxed text-charcoal/70">{p.copy}</p>
                    </div>
                  );
                })}
              </div>
              <Link to="/food" className="hk-btn-outline mt-7">
                Explore Pahadi Rasoi
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </div>

          {variant === 'religious' && (
            <div className="mx-auto mt-14 max-w-7xl px-5 sm:px-8">
              <div className="grid min-w-0 grid-cols-1 items-center gap-8 overflow-hidden rounded-pahadi-lg border border-gold/30 bg-forest-deep p-6 text-cream shadow-editorial sm:p-8 lg:grid-cols-12">
                <div className="min-w-0 space-y-3 lg:col-span-5">
                  <AmbientVideo
                    src="/videos/real/real-shrine-stream-reel.mp4"
                    poster="/videos/posters/real-shrine-stream-reel.webp"
                    alt="Kamleshwar Mahadev sacred rock shrine beside a rushing mountain stream"
                    showControls
                    controlsPosition="left"
                    className="aspect-[4/3] w-full overflow-hidden rounded-pahadi border border-cream/15 sm:aspect-[9/11] sm:max-h-[340px]"
                  />
                  <img
                    src="/images/temples/kamleshwar-mahadev-shrine.webp"
                    alt="Close-up of flowers and incense offered at Kamleshwar Mahadev rock shrine beside rushing stream"
                    loading="lazy"
                    className="aspect-[16/10] w-full rounded-pahadi border border-cream/15 object-cover"
                  />
                </div>
                <div className="min-w-0 lg:col-span-7">
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-gold-light">
                    Real Field Reel · Sacred Shrine
                  </p>
                  <h3 className="mt-2 break-words font-serif text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
                    Kamleshwar Mahadev
                  </h3>
                  <p className="mt-3 max-w-lg text-sm leading-relaxed text-cream/80 sm:text-base">
                    A revered riverside Shiva rock shrine where devotees offer flowers and prayers beside rushing mountain water—captured directly in our real ground footage.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link to="/destinations/kamleshwar-mahadev" className="hk-btn-gold">
                      Open Kamleshwar Mahadev Guide
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link to="/gallery" className="hk-btn-outline-light">
                      Open Full Gallery
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>
      )}

      {/* 3. SACRED TEMPLES & HERITAGE DESTINATIONS GRID */}
      <section className="bg-cream-soft py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-8 flex items-start gap-3 rounded-2xl border border-gold/50 bg-gold/10 p-5 text-xs leading-relaxed text-earth-dark">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
            <p>{cfg.note}</p>
          </div>

          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-forest/15 pb-5">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-geru">
                Verified Directory
              </p>
              <h2 className="mt-1 font-serif text-3xl font-semibold text-forest sm:text-4xl">
                Explore Every Shrine & Site ({visible.length})
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                ['all', 'All Regions'],
                ['core', 'Off-Beat Core Belt'],
                ['extended', 'Extended Kumaon / Garhwal'],
              ].map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setRegionTab(id)}
                  className={`rounded-full px-4 py-2 text-[10px] font-bold uppercase tracking-[0.14em] transition-colors ${
                    regionTab === id
                      ? 'bg-geru text-cream'
                      : 'border border-forest/20 bg-cream text-forest hover:bg-forest/5'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((dest) => (
              <Link
                key={dest.slug}
                to={`/destinations/${dest.slug}`}
                className="group flex flex-col overflow-hidden rounded-pahadi border border-forest/12 bg-cream shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-editorial"
              >
                <MediaFrame
                  src={dest.heroImage?.url}
                  alt={dest.heroImage?.alt || dest.name}
                  aspect="aspect-[16/10]"
                  isPlaceholder={dest.heroImage?.isRepresentativePlaceholder}
                  placeholderText="Representative visual"
                  imgClassName="group-hover:scale-105"
                />
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-geru">
                    {dest.district} · {dest.isCoreRegion ? 'Core' : 'Extended'}
                  </span>
                  <h3 className="mt-1.5 font-serif text-2xl font-semibold text-forest">{dest.name}</h3>
                  <p className="mt-2 line-clamp-2 flex-1 text-xs leading-relaxed text-charcoal/75">
                    {dest.summary}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.14em] text-forest">
                    Open Guide
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
