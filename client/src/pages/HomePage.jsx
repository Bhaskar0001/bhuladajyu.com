import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  BatteryCharging,
  Building2,
  ChevronDown,
  Compass,
  Flame,
  Laptop,
  MessageCircle,
  Mountain,
  Trees,
  Utensils,
  Wifi,
} from 'lucide-react';
import { buildWhatsAppUrl, WHATSAPP_PRESETS } from '../config/siteConfig.js';
import { useSiteConfig } from '../context/SiteConfigContext.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useReducedMotion } from '../hooks/useReducedMotion.js';
import SeoHead from '../components/common/SeoHead.jsx';
import AmbientVideo from '../components/common/AmbientVideo.jsx';
import MediaLightbox from '../components/common/MediaLightbox.jsx';
import SocialLinks from '../components/common/SocialLinks.jsx';
import StaysShowcaseSlider from '../components/sections/StaysShowcaseSlider.jsx';
import TrailStoriesSlider from '../components/sections/TrailStoriesSlider.jsx';
import KumaonSchematicMap from '../components/sections/KumaonSchematicMap.jsx';
import { AipanLotus, AipanStrip, KumaonMarquee } from '../components/pahadi/PahadiDecor.jsx';
import { AipanScrollSeal, MountainLayerParallax } from '../components/pahadi/PahadiScrollEffects.jsx';

const QUICK_CATEGORIES = [
  {
    to: '/experiences/religious',
    title: 'Religious',
    sub: 'Temples & Sacred Circuits',
    img: '/images/treks/binsar-mahadev-temple.webp',
    icon: Flame,
    accent: 'from-forest-deep/90',
  },
  {
    to: '/treks',
    title: 'Religious Treks',
    sub: 'Binsar Mahadev · Kalinka Mandir',
    img: '/images/treks/binsar-forest-trail.webp',
    icon: Trees,
    accent: 'from-forest/90',
  },
  {
    to: '/experiences/adventure',
    title: 'Adventure Treks',
    sub: 'Dudhatoli Bugyals · Ridges',
    img: '/images/treks/binsar-bugyal-panorama.webp',
    icon: Mountain,
    accent: 'from-earth-dark/90',
  },
  {
    to: '/wfh-stays',
    title: 'WFH-Only Stays',
    sub: 'Wi-Fi* & Power Backup',
    img: '/images/stays/kotesarai-balcony-river.webp',
    icon: Laptop,
    accent: 'from-forest-deep/90',
  },
  {
    to: '/food',
    title: 'Pahadi Rasoi',
    sub: 'Local Food & Village Life',
    img: '/images/food/real-pahadi-thali-portrait.webp',
    icon: Utensils,
    accent: 'from-forest/90',
  },
];

const VIDEO_SCENES = [
  {
    id: 'mist',
    label: 'Mist Valley',
    title: 'River Valley & Drifting Clouds',
    src: '/videos/hero/bhuladajyu-hero-2.mp4',
    poster: '/videos/posters/bhuladajyu-hero-2.webp',
  },
  {
    id: 'drive',
    label: 'Mountain Drive',
    title: 'Quiet Pine-Shaded Roads',
    src: '/videos/destinations/sunny-valley-road.mp4',
    poster: '/images/owner/almora-valley-town.webp',
  },
  {
    id: 'home',
    label: 'Village Home',
    title: 'Real Stone Homes & Green Trails',
    src: '/videos/destinations/village-home-walk.mp4',
    poster: '/videos/posters/village-home-walk.webp',
  },
  {
    id: 'ridge',
    label: 'Monsoon Ridge',
    title: 'Drifting Fog in the Hills',
    src: '/videos/destinations/monsoon-ridge-drive.mp4',
    poster: '/images/owner/monsoon-pine-ridges.webp',
  },
  {
    id: 'valley',
    label: 'Sunlit Valley',
    title: 'Open Mountain Valley Panorama',
    src: '/videos/real/real-valley-panorama.mp4',
    poster: '/videos/posters/real-valley-panorama.webp',
  },
  {
    id: 'town',
    label: 'Cloud Town',
    title: 'Monsoon Clouds Over Kumaoni Town',
    src: '/videos/real/real-town-monsoon.mp4',
    poster: '/videos/posters/real-town-monsoon.webp',
  },
];

const REAL_PHOTO_HIGHLIGHTS = [
  { src: '/images/destinations/kalinka-mandir/cover.webp', label: 'Kalinka Mata Mandir', sub: 'Sarainkhet ridge peaks' },
  { src: '/images/destinations/kalinka-mandir/kalinka-snow.webp', label: 'Kalinka Mandir in Snow', sub: 'Winter pilgrimage steps' },
  { src: '/images/destinations/dotiyal/cover.webp', label: 'Dotiyal Village Home', sub: 'Traditional slate roof' },
  { src: '/images/stays/homestay-sunrise-glow.webp', label: 'Homestay Sunrise', sub: 'Golden valley morning' },
  { src: '/images/stays/homestay-sunrise-river.webp', label: 'Sunrise Over River', sub: 'Drifting valley mist' },
  { src: '/images/stays/kotesarai-dotiyal-house-1.webp', label: 'Slate-Roof Village Stay', sub: 'Local Village & Dotiyal belt' },
  { src: '/images/temples/kamleshwar-mahadev-shrine.webp', label: 'Kamleshwar Mahadev', sub: 'Sacred stream rock shrine' },
  { src: '/images/real/real-sunset-cliff-road.webp', label: 'Sunset Cliff Road', sub: 'Evening mountain drive' },
  { src: '/images/real/real-mist-valley-terraces.webp', label: 'Misty Terraces', sub: 'Early morning valley' },
  { src: '/images/real/real-dramatic-clouds-valley.webp', label: 'Monsoon Cloud Valley', sub: 'Deep green hills' },
  { src: '/images/real/real-pine-smoke-valley.webp', label: 'Pine Ridge & Mist', sub: 'Quiet village dusk' },
  { src: '/images/real/real-pine-river-bend.webp', label: 'River Bend Through Pines', sub: 'Scenic mountain curve' },
  { src: '/images/real/real-mist-ribbon-valley.webp', label: 'Ribbon of Mist', sub: 'Floating valley cloud' },
];

const DISH_PILLS = [
  'Bhatt ki Churkani',
  'Mandua Roti',
  'Kafuli',
  'Aloo ke Gutke',
  'Chainsoo',
  'Jhangora Kheer',
  'Sisunak Saag',
  'Bal Mithai',
  'Singori',
];

export default function HomePage() {
  const { t, lang } = useLanguage();
  const { config } = useSiteConfig();
  const reduced = useReducedMotion();

  const [sceneIdx, setSceneIdx] = useState(0);
  const [galleryIdx, setGalleryIdx] = useState(null);

  const sec = config.sections || {};
  const cmsVideos =
    Array.isArray(config.homeVideos) && config.homeVideos.length > 0
      ? config.homeVideos.map((v, i) => ({
          id: v.id || `cms-vid-${i}`,
          label: v.title || `Clip ${i + 1}`,
          title: v.sub || v.title || `Mountain Clip ${i + 1}`,
          src: v.src,
          poster: v.poster || '/images/owner/almora-valley-town.webp',
        }))
      : VIDEO_SCENES;

  const cmsHeroSources =
    Array.isArray(config.hero?.slides) && config.hero.slides.length > 0
      ? config.hero.slides
          .filter((s) => s.src)
          .map((s) =>
            s.type === 'video'
              ? {
                  kind: 'video',
                  src: s.src,
                  poster: s.poster || '',
                  label: s.label || 'Mountain Reel',
                  playFull: Boolean(s.playFull),
                }
              : {
                  kind: 'image',
                  poster: s.src,
                  label: s.label || 'Mountain View',
                  durationMs: Number(s.durationMs) || 7000,
                }
          )
      : [
          {
            kind: 'image',
            poster: '/images/stays/kotesarai-balcony-river.webp',
            label: 'Balcony & River View',
            durationMs: 10000,
          },
          {
            kind: 'image',
            poster: '/images/stays/dotiyal-heritage-home.webp',
            label: 'Traditional Slate-Roof Village Stay',
            durationMs: 7000,
          },
          {
            kind: 'image',
            poster: '/images/stays/homestay-sunrise-glow.webp',
            label: 'Golden Sunrise From Homestay',
            durationMs: 7000,
          },
          {
            kind: 'image',
            poster: '/images/real/real-sunset-cliff-road.webp',
            label: 'Sunset Mountain Drive',
            durationMs: 7000,
          },
          {
            kind: 'video',
            src: '/videos/real/real-shrine-stream-reel.mp4',
            poster: '/videos/posters/real-shrine-stream-reel.webp',
            label: 'Kamleshwar Mahadev · Sacred Stream',
            playFull: true,
          },
          {
            kind: 'video',
            src: '/videos/hero/bhuladajyu-hero-2.mp4',
            poster: '/videos/posters/bhuladajyu-hero-2.webp',
            label: 'River Valley & Clouds',
            playFull: true,
          },
        ];

  const charDhamItems =
    Array.isArray(config.charDhamCards) && config.charDhamCards.length > 0
      ? config.charDhamCards.map((c, i) => ({
          step: c.num || `0${i + 1}`,
          name: c.title,
          note: c.sub || c.desc || '',
        }))
      : [
          { step: '01', name: 'Yamunotri', note: 'Barkot gateway' },
          { step: '02', name: 'Gangotri', note: 'Uttarkashi route' },
          { step: '03', name: 'Kedarnath', note: 'Sonprayag base' },
          { step: '04', name: 'Badrinath', note: 'Chamoli shrine' },
        ];

  useEffect(() => {
    if (reduced) return undefined;
    const timer = setInterval(() => {
      setSceneIdx((i) => (i + 1) % cmsVideos.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [reduced, sceneIdx, cmsVideos.length]);

  const activeScene = cmsVideos[sceneIdx % cmsVideos.length] || VIDEO_SCENES[0];

  return (
    <>
      <SeoHead
        title="BHULADAJYU — Find Your Way to the Mountains."
        description="BHULADAJYU is a Kumaon-rooted travel and hospitality brand offering mountain stays, customised trips, trekking, temple circuits, local experiences, taxis and guides in Uttarakhand."
        path="/"
        image="/images/brand/bhuladajyu-logo.webp"
      />

      {/* 1. FULL-SCREEN ALTERNATING LIVE VIDEO HERO — CLEAN, LOW-TEXT, BREATHING */}
      <AmbientVideo
        sources={cmsHeroSources}
        alt="Real sunrise, mountain roads, river valleys and monsoon clouds across BHULADAJYU"
        priority
        showControls
        controlsPosition="left"
        className="flex min-h-[96svh] w-full flex-col justify-end text-cream"
        overlayClassName="bg-gradient-to-t from-forest-deep/62 via-transparent to-forest-deep/22"
      >
        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-16 pt-32 text-center sm:px-8 lg:pb-20">
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
          >
            <span className="hk-eyebrow-light">
              <span className="h-2 w-2 rounded-full bg-gold-light" />
              {lang === 'hi' ? t.regionLabel : config.hero?.eyebrow || t.regionLabel}
            </span>
          </motion.div>

          <motion.h1
            initial={reduced ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className={`mx-auto mt-5 max-w-4xl text-balance font-serif text-4xl font-semibold leading-[1.03] [text-shadow:0_4px_24px_rgba(12,30,43,0.72)] sm:text-6xl lg:text-[5.2rem] ${
              lang === 'hi' ? 'font-devanagari leading-[1.15]' : ''
            }`}
          >
            {lang === 'hi' ? t.heroHeadline : config.hero?.headline || t.heroHeadline}
          </motion.h1>

          <motion.p
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22 }}
            className="mt-3 font-serif text-2xl italic text-gold-light [text-shadow:0_2px_18px_rgba(12,30,43,0.92)] sm:text-4xl"
          >
            {lang === 'hi' ? t.heroSubheading : config.hero?.subheading || t.heroSubheading}
          </motion.p>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
          >
            <a
              href={buildWhatsAppUrl(WHATSAPP_PRESETS.general, config.whatsappNumber)}
              target="_blank"
              rel="noreferrer"
              className="hk-btn-gold"
            >
              <MessageCircle className="h-4 w-4" />
              {config.hero?.primaryCtaLabel || 'WhatsApp · Plan Trip'}
            </a>
            <Link to="/destinations" className="hk-btn-outline-light">
              {config.hero?.secondaryCtaLabel || 'Explore Off-Beat Places'}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>

          <a
            href="#pick-your-mood"
            className="mt-12 inline-flex flex-col items-center gap-1 text-[10px] font-bold uppercase tracking-[0.22em] text-cream/90 [text-shadow:0_2px_12px_rgba(12,30,43,0.9)] hover:text-gold-light"
          >
            {t.scrollDown}
            <ChevronDown className="h-4 w-4 animate-bounce" />
          </a>
        </div>
      </AmbientVideo>

      {/* 2. AUTHENTIC KUMAONI AIPAN BORDER + GLIDING MARQUEE */}
      <AipanStrip variant="geru" />
      <KumaonMarquee />

      {/* 3. PICK YOUR MOOD — 5 VISUAL TAP CARDS (ZERO CLUTTER) */}
      <section id="pick-your-mood" className="pahadi-bg relative overflow-hidden py-16 sm:py-24">
        <AipanScrollSeal size={260} className="absolute -left-24 top-10" />
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="text-center">
            <span className="hk-eyebrow">Pick Your Journey</span>
            <h2 className="mt-3 font-serif text-4xl font-bold text-forest sm:text-5xl">
              What Calls You to the Hills?
            </h2>
            <AipanLotus className="mt-4" />
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {QUICK_CATEGORIES.map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <motion.div
                  key={cat.title}
                  initial={reduced ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.55, delay: idx * 0.06 }}
                  whileHover={reduced ? undefined : { y: -8 }}
                >
                  <Link
                    to={cat.to}
                    className="group relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-pahadi-lg shadow-card"
                  >
                    <img
                      src={cat.img}
                      alt={cat.title}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${cat.accent} via-transparent to-transparent`} />
                    <div className="relative z-10 p-5 text-cream">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-cream/20 backdrop-blur-md">
                        <Icon className="h-5 w-5 text-gold-light" />
                      </span>
                      <h3 className="mt-3 font-serif text-2xl font-semibold leading-tight">
                        {cat.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-cream/85">{cat.sub}</p>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>

          {/* Ultra-simple 3-Step Visual Flow Strip */}
          <div className="mt-12 grid grid-cols-1 gap-4 rounded-pahadi-lg border border-gold/30 bg-cream-soft/90 p-5 shadow-card sm:grid-cols-3 sm:p-7">
            {[
              { step: '01', title: 'Pick Your Vibe', sub: 'Temple, trek, WFH stay or road trip' },
              { step: '02', title: 'Chat on WhatsApp', sub: 'Flexible dates · negotiable pricing' },
              { step: '03', title: 'Arrive & Breathe', sub: 'Local stays, taxis & guides ready' },
            ].map((s, i) => (
              <motion.div
                key={s.step}
                initial={reduced ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="flex items-center gap-4"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-geru font-serif text-xl font-semibold text-cream shadow-sm">
                  {s.step}
                </span>
                <div>
                  <p className="font-serif text-2xl font-semibold leading-tight text-forest">{s.title}</p>
                  <p className="text-xs text-charcoal/70">{s.sub}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3B. LIVING KUMAON — MISTY TEMPLE & CULTURE EDITORIAL TEASER */}
      <section className="relative flex min-h-[54vh] items-center overflow-hidden bg-[#0C1C28] text-cream sm:min-h-[62vh]">
        <img
          src="/images/experiences/religious-hero-temples.webp"
          alt="Ancient carved stone Katyuri temple cluster beneath misty deodar trees"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0C1C28]/90 via-[#142B3B]/60 to-[#142B3B]/20"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-16 sm:px-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-gold-light">
            Living Kumaon · Hearth, Craft & Shrines
          </p>
          <h2 className="mt-3 max-w-xl font-serif text-4xl font-semibold leading-[1.05] sm:text-6xl">
            The Mountains Are More Than a View.
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-cream/85 sm:text-base">
            Aipan courtyards, iron-kadhai kitchens, Hudka folk rhythms, and centuries-old Katyuri stone temples.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/experiences/religious" className="hk-btn-primary">
              Explore Sacred & Culture
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/tours" className="hk-btn-outline-light">
              View All Circuits
            </Link>
          </div>
        </div>
      </section>
      <div className="aipan-zigzag" aria-hidden="true" />

      <MountainLayerParallax />

      {/* 4. INTERACTIVE LIVE VIDEO STAGE — "WATCH KUMAON MOVE" */}
      {sec.showVideos !== false && (
      <section className="pahadi-forest-bg py-16 text-cream sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
            <div className="shrink-0">
              <span className="hk-eyebrow-light">Shot On Ground · Auto-Plays</span>
              <h2 className="mt-2 font-serif text-4xl font-semibold sm:text-5xl">
                Watch Kumaon Move
              </h2>
            </div>

            <div className="flex flex-wrap justify-center gap-2 lg:justify-end">
              {cmsVideos.map((sc, i) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => setSceneIdx(i)}
                  className={`relative overflow-hidden whitespace-nowrap rounded-full px-4 py-2 text-[11px] font-bold uppercase tracking-[0.12em] transition-all ${
                    sceneIdx === i
                      ? 'bg-gold text-forest-deep shadow-card'
                      : 'border border-cream/25 bg-cream/5 text-cream/85 hover:bg-cream/15'
                  }`}
                >
                  {sc.label}
                  {sceneIdx === i && !reduced && (
                    <motion.span
                      key={activeScene.id}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 8, ease: 'linear' }}
                      className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-forest-deep/65"
                      aria-hidden="true"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeScene.id}
              initial={reduced ? false : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduced ? undefined : { opacity: 0 }}
              transition={{ duration: 0.45 }}
              className="mt-8 overflow-hidden rounded-pahadi-lg border border-gold/30 shadow-editorial"
            >
              <AmbientVideo
                src={activeScene.src}
                poster={activeScene.poster}
                alt={activeScene.title}
                priority
                showControls
                controlsPosition="right"
                className="aspect-[16/9]"
                overlayClassName="bg-gradient-to-t from-forest-deep/52 via-transparent to-transparent"
              >
                <div className="absolute bottom-5 left-6 z-10">
                  <p className="font-serif text-2xl font-medium italic text-cream [text-shadow:0_2px_14px_rgba(12,30,43,0.75)] sm:text-3xl">
                    {activeScene.title}
                  </p>
                </div>
              </AmbientVideo>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
      )}

      <MountainLayerParallax darkToCream />
      <AipanStrip variant="pine" />

      {/* 5. TWO ICONIC TREKS — CLEAN VISUAL SPOTLIGHT */}
      {sec.showTreks !== false && (
      <section className="pahadi-bg py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="hk-eyebrow">Hidden Trails</span>
              <h2 className="mt-2 font-serif text-4xl font-semibold text-forest sm:text-5xl">
                Sacred & High-Altitude Treks
              </h2>
            </div>
            <Link to="/treks" className="hk-btn-outline">
              All Trek Categories
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2">
            {[
              {
                badge: 'Religious Trek',
                title: 'Pilsain → Binsar Mahadev',
                chips: ['Oak & Deodar', 'Shiva Temple', 'Pauri Garhwal'],
                img: '/images/treks/binsar-mahadev-temple.webp',
                to: '/treks',
              },
              {
                badge: 'Fun & Adventure',
                title: 'Binsar → Dudhatoli Ridge',
                chips: ['Open Bugyals', 'Cloud Forest', 'Veer Chandra Singh Garhwali'],
                img: '/images/treks/binsar-bugyal-panorama.webp',
                to: '/treks',
              },
            ].map((tr, i) => (
              <motion.div
                key={tr.title}
                initial={reduced ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                whileHover={reduced ? undefined : { y: -6 }}
              >
                <Link
                  to={tr.to}
                  className="group relative flex aspect-[16/11] flex-col justify-end overflow-hidden rounded-pahadi-lg shadow-editorial"
                >
                  <img
                    src={tr.img}
                    alt={tr.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/20 to-transparent" />
                  <div className="relative z-10 p-7 text-cream">
                    <span className="inline-block rounded-full bg-gold px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-forest-deep">
                      {tr.badge}
                    </span>
                    <h3 className="mt-3 font-serif text-3xl font-semibold sm:text-4xl">
                      {tr.title}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {tr.chips.map((c) => (
                        <span key={c} className="rounded-full bg-cream/20 px-3 py-1 text-[11px] font-medium backdrop-blur-md">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* 6. ALL STAYS SHOWCASE SLIDER (Live from /api/stays & Admin Panel!) */}
      {sec.showStays !== false && <StaysShowcaseSlider />}

      {/* 7. PAHADI RASOI — MOUTHWATERING VISUAL + FLOATING DISH PILLS */}
      {sec.showCulture !== false && (
      <section className="pahadi-bg py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="hk-eyebrow">Pahadi Rasoi</span>
            <h2 className="mt-3 font-serif text-4xl font-semibold text-forest sm:text-5xl">
              Pure Mountain Kitchen.
            </h2>
            <p className="mt-2 text-sm text-charcoal/70">Seasonal · Home-cooked with love</p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              {DISH_PILLS.map((dish, i) => (
                <motion.span
                  key={dish}
                  whileHover={reduced ? undefined : { scale: 1.07, y: -2 }}
                  className={`rounded-full px-4 py-2 text-xs font-semibold shadow-sm ${
                    i % 2 === 0
                      ? 'bg-geru text-cream'
                      : 'border border-forest/20 bg-cream-soft text-forest'
                  }`}
                >
                  {dish}
                </motion.span>
              ))}
            </div>

            <Link to="/food" className="hk-btn-primary mt-8">
              Explore Pahadi Food
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-pahadi-lg border-4 border-cream-soft shadow-editorial">
              <img
                src="/images/food/real-uttarakhand-home-thali.webp"
                alt="Authentic home-cooked Uttarakhand meal served with roti, dal, sabzi and local chutney"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
      )}

      {/* 8. VERTICAL VIDEO REELS + REAL CAMERA STRIP */}
      {sec.showGallery !== false && (
      <section className="bg-cream-dark/55 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <div>
              <span className="hk-eyebrow">Real Reels</span>
              <h2 className="mt-2 font-serif text-4xl font-semibold text-forest sm:text-5xl">
                Straight From Our Phones
              </h2>
            </div>
            <Link to="/gallery" className="hk-btn-outline">
              Watch All 11 Real Videos
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                src: '/videos/real/bhuladajyu-travel-stay-preview.mp4',
                poster: '/videos/posters/bhuladajyu-travel-stay-preview.webp',
                label: 'Travel & Stay Preview',
              },
              {
                src: '/videos/real/real-river-dusk-reel.mp4',
                poster: '/videos/posters/real-river-dusk-reel.webp',
                label: 'River Valley at Dusk',
              },
              {
                src: '/videos/real/real-shrine-stream-reel.mp4',
                poster: '/videos/posters/real-shrine-stream-reel.webp',
                label: 'Kamleshwar Mahadev',
              },
            ].map((reel) => (
              <figure
                key={reel.label}
                className="overflow-hidden rounded-pahadi-lg border-2 border-cream-soft bg-forest-deep shadow-editorial"
              >
                <AmbientVideo
                  src={reel.src}
                  poster={reel.poster}
                  alt={reel.label}
                  showControls
                  className="aspect-[4/5]"
                >
                  <figcaption className="absolute bottom-4 left-4 z-10 rounded-full bg-forest-deep/75 px-3.5 py-1.5 text-xs font-semibold text-cream backdrop-blur-md">
                    {reel.label}
                  </figcaption>
                </AmbientVideo>
              </figure>
            ))}
          </div>

          {/* Real Photo Highlights Strip */}
          <div className="mt-16 border-t border-forest/12 pt-12">
            <div className="mb-7 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <span className="hk-eyebrow">Unfiltered & Authentic</span>
                <h3 className="mt-2 font-serif text-3xl font-semibold text-forest sm:text-4xl">
                  More Real Views From Our Cameras
                </h3>
              </div>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-geru hover:text-forest"
              >
                Full Archive & Credits
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {REAL_PHOTO_HIGHLIGHTS.map((photo, idx) => (
                <motion.button
                  key={photo.src}
                  type="button"
                  onClick={() => setGalleryIdx(idx)}
                  initial={reduced ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ delay: idx * 0.04, duration: 0.45 }}
                  className="group relative overflow-hidden rounded-pahadi border border-forest/12 bg-cream-soft text-left shadow-card transition-shadow hover:shadow-editorial"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={photo.src}
                      alt={photo.label}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-3">
                    <p className="font-serif text-base font-semibold leading-tight text-forest">
                      {photo.label}
                    </p>
                    <p className="mt-0.5 text-[11px] text-charcoal/65">{photo.sub}</p>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </section>
      )}

      {/* 9. ILLUSTRATED SCHEMATIC ROUTE MAP (Screenshot 4 Style!) */}
      <KumaonSchematicMap />

      {/* 9B. STORIES FROM THE TRAIL — TESTIMONIALS & VIDEO SLIDER (Screenshot 1 Style!) */}
      {sec.showTestimonials !== false && <TrailStoriesSlider />}

      {/* 9C. CHAR DHAM YATRA & WAYS TO TRAVEL (CLEAN & SHORTED) */}
      {sec.showCharDham !== false && (
      <section className="border-t border-forest/10 bg-cream-soft py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Char Dham Extended Yatra Card */}
            <div className="overflow-hidden rounded-pahadi-lg border border-gold/35 bg-forest p-7 text-cream shadow-editorial sm:p-9 lg:col-span-7">
              <span className="hk-eyebrow-light">Sacred Extension · Customised</span>
              <h2 className="mt-3 font-serif text-3xl font-bold leading-tight sm:text-4xl">
                Char Dham Yatra & Kumaon Sacred Way
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-cream/80">
                Planning the sacred four shrines from Uttarakhand? We arrange private taxis, stays, routes and local support — customised and negotiable directly on WhatsApp.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {charDhamItems.map((dham) => (
                  <div
                    key={dham.name}
                    className="rounded-xl border border-cream/15 bg-forest-deep/65 p-3.5 text-center"
                  >
                    <span className="font-mono text-[10px] font-bold tracking-widest text-gold-light">
                      {dham.step}
                    </span>
                    <p className="mt-1 font-serif text-lg font-bold text-cream">{dham.name}</p>
                    <p className="text-[10px] text-cream/65">{dham.note}</p>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={buildWhatsAppUrl(
                    'Hello BHULADAJYU! I want to enquire about a customised Char Dham Yatra / Kumaon sacred circuit with taxi and stay support.',
                    config.whatsappNumber
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="hk-btn-gold"
                >
                  <MessageCircle className="h-4 w-4" />
                  Plan Char Dham on WhatsApp
                </a>
                <Link to="/experiences/religious" className="hk-btn-outline-light">
                  Temple Circuits
                </Link>
              </div>
              <p className="mt-3 text-[11px] text-cream/60">
                Seasonal opening dates, official yatra registration & road conditions confirmed before departure.
              </p>
            </div>

            {/* Travel Types Grid */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <span className="hk-eyebrow">Choose Your Travel Style</span>
                <h2 className="mt-3 font-serif text-3xl font-bold text-forest sm:text-4xl">
                  Built Around How You Travel
                </h2>
                <p className="mt-2 text-sm text-charcoal/75">
                  Pick your comfort & pace — we tailor stays, taxis and routes around your group.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  { to: '/solo-travel', title: 'Solo Travel', sub: 'Calm villages & safe local support' },
                  { to: '/family-trips', title: 'Family Trips', sub: 'Comfortable pace & private stays' },
                  { to: '/women-only-trips', title: 'Women-Only', sub: 'Trusted local hosts & guidance' },
                  { to: '/wfh-stays', title: 'WFH Long Stays', sub: 'Wi-Fi* & backup in quiet hills' },
                ].map((tt) => (
                  <Link
                    key={tt.to}
                    to={tt.to}
                    className="group flex flex-col justify-between rounded-pahadi border border-forest/15 bg-cream p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-gold hover:shadow-card"
                  >
                    <div>
                      <h3 className="font-serif text-xl font-bold text-forest group-hover:text-gold-deep">
                        {tt.title}
                      </h3>
                      <p className="mt-1 text-xs text-charcoal/70">{tt.sub}</p>
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.14em] text-forest">
                      Explore <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* 10. ABOUT BHULADAJYU — BRAND STORY, LOGO & OFFERINGS */}
      {sec.showAbout !== false && (
      <section className="pahadi-bg border-t border-forest/10 py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <motion.div
            initial={reduced ? false : { opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6 }}
            className="space-y-5 lg:col-span-5"
          >
            <div className="overflow-hidden rounded-pahadi-lg border border-gold/35 bg-[#FEF9EE] p-4 shadow-card">
              <img
                src="/images/brand/bhuladajyu-logo.webp"
                alt="BHULADAJYU — Find Your Way to the Mountains"
                loading="lazy"
                className="mx-auto h-auto w-full max-w-sm object-contain"
              />
            </div>
            <div className="overflow-hidden rounded-pahadi-lg border-4 border-cream-soft bg-forest-deep shadow-editorial">
              <img
                src={config.about?.ownerImage || '/images/owner/founder-portrait.webp'}
                alt="BHULADAJYU host in the Kumaon hills"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover object-top"
              />
            </div>
          </motion.div>

          <motion.div
            initial={reduced ? false : { opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <span className="hk-eyebrow">{config.about?.eyebrow || 'About BHULADAJYU'}</span>
            <h2 className="mt-3 font-serif text-4xl font-bold leading-[1.08] text-forest sm:text-5xl">
              {config.about?.heading || 'Find Your Way to the Mountains.'}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-charcoal/80 sm:text-base">
              {config.about?.body ||
                'Some journeys take you to places. Some bring you closer to them. BHULADAJYU is a travel & hospitality brand rooted in Kumaon, Uttarakhand — built for travellers who want hidden villages, mountain roads, ancient temples, local food and genuine Kumaoni warmth.'}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { label: 'Mountain Stays', sub: 'Genuine hospitality' },
                { label: 'Customised Trips', sub: 'Built around you' },
                { label: 'Trekking & Adventure', sub: 'Trails & meadows' },
                { label: 'Temple Circuits', sub: 'Sacred heritage' },
                { label: 'Local Experiences', sub: 'Food & traditions' },
                { label: 'Transport & Guides', sub: 'Taxis & support' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-forest/12 bg-cream-soft p-3.5 shadow-sm"
                >
                  <p className="font-serif text-lg font-bold text-forest">{item.label}</p>
                  <p className="mt-0.5 text-[11px] text-charcoal/70">{item.sub}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link to="/about" className="hk-btn-primary">
                About BHULADAJYU
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={buildWhatsAppUrl(WHATSAPP_PRESETS.general, config.whatsappNumber)}
                target="_blank"
                rel="noreferrer"
                className="hk-btn-outline"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp · +91 7906681573
              </a>
            </div>
          </motion.div>
        </div>
      </section>
      )}

      {/* 11. ABOVE-FOOTER MOUNTAIN EXPERIENCE BANNER (Screenshot 2 Style!) */}
      <section className="relative flex min-h-[58vh] items-center justify-center overflow-hidden bg-[#0C1C28] text-center text-cream sm:min-h-[66vh]">
        <img
          src="/images/real/real-mountain-road-dusk.webp"
          alt="Winding Himalayan mountain road at dusk"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#0C1C28]/75 via-[#142B3B]/58 to-[#0C1C28]/88"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-3xl px-5 py-20 sm:px-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-gold-light">
            Custom Kumaon & Garhwal Journeys
          </p>
          <h2 className="mt-4 font-serif text-4xl font-semibold leading-[1.1] sm:text-6xl">
            Not just a destination. A mountain experience.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-cream/85 sm:text-base">
            Every route is flexible and negotiable. Message us directly on WhatsApp to shape your dates, stays, and trails.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3.5">
            <a
              href={buildWhatsAppUrl(WHATSAPP_PRESETS.general, config.whatsappNumber)}
              target="_blank"
              rel="noreferrer"
              className="hk-btn-primary"
            >
              <MessageCircle className="h-4 w-4" />
              Plan Your Journey · +91 7906681573
            </a>
          </div>
          <div className="mt-7 flex justify-center">
            <SocialLinks light />
          </div>
        </div>
      </section>
      <AipanStrip variant="geru" />

      <MediaLightbox
        items={REAL_PHOTO_HIGHLIGHTS}
        activeIndex={galleryIdx}
        onClose={() => setGalleryIdx(null)}
        onNavigate={setGalleryIdx}
      />
    </>
  );
}
