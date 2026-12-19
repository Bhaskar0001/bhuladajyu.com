import { useState } from 'react';
import { Compass, Flame, MessageCircle, Mountain, Trees } from 'lucide-react';
import { buildWhatsAppUrl, WHATSAPP_PRESETS } from '../config/siteConfig.js';
import { useSiteConfig } from '../context/SiteConfigContext.jsx';
import SeoHead from '../components/common/SeoHead.jsx';
import Breadcrumbs from '../components/common/Breadcrumbs.jsx';
import AmbientVideo from '../components/common/AmbientVideo.jsx';
import { AipanStrip } from '../components/pahadi/PahadiDecor.jsx';
import { MountainLayerParallax, PahadiScrollJourney } from '../components/pahadi/PahadiScrollEffects.jsx';

const TREK_JOURNEYS = [
  {
    id: 'pilsain-binsar-dudhatoli',
    category: 'religious',
    badge: 'Religious + Highland Trek',
    title: 'Pilsain → Binsar Mahadev → Dudhatoli',
    subtitle: 'Oak forests, sacred deodar shrine & open high-altitude bugyals.',
    provisionalNote:
      'Owner-identified start: Pilsain. Pauri District Admin (pauri.nic.in) cites ~11 km Peersain→Binsar & ~12 km Binsar→Dudhatoli while Uttarakhand Tourism cites differing figures — exact distance & duration verified on enquiry.',
    stops: [
      {
        name: 'Pilsain / Peersain (Start)',
        dayLabel: 'Start',
        notes: 'Intended starting base for the forest trail into Pauri Garhwal highlands.',
        destinationSlug: 'pilsain',
        image: '/images/destinations/pilsain/cover.webp',
      },
      {
        name: 'Oak & Fern Forest Trail',
        dayLabel: 'Forest Walk',
        notes: 'Shaded moss-wrapped oak, pine and rhododendron trail.',
        image: '/images/treks/binsar-forest-trail.webp',
      },
      {
        name: 'Stone Ridge Path & Cloud Oaks',
        dayLabel: 'Ridge',
        notes: 'Traditional mountain footpath climbing into drifting clouds.',
        image: '/images/treks/binsar-ridge-path.webp',
      },
      {
        name: 'Binsar Mahadev Temple (Pauri)',
        dayLabel: 'Sacred Stop',
        notes: 'Revered Shiva shrine (~2,480 m) in deodar forest — NOT Ranikhet Binsar.',
        destinationSlug: 'binsar-mahadev-pauri',
        image: '/images/treks/binsar-mahadev-temple.webp',
      },
      {
        name: 'Bugyal Meadows & High Ridge',
        dayLabel: 'Adventure',
        notes: 'Wide green meadows overlooking layered Garhwal ridges.',
        image: '/images/treks/binsar-bugyal-panorama.webp',
      },
      {
        name: 'Dudhatoli Highlands (Finish)',
        dayLabel: 'Finish',
        notes: 'High-altitude dense forest region and panoramic Himalayan meadows.',
        destinationSlug: 'doodhatoli',
        image: '/images/treks/binsar-bugyal-panorama.webp',
      },
    ],
  },
  {
    id: 'religious-temple-walks',
    category: 'religious',
    badge: 'Religious Treks',
    title: 'Sacred Ridge & Cave Temple Walks',
    subtitle: 'Short spiritual hikes across Almora & the Kumaon–Garhwal border.',
    provisionalNote:
      'These are separate district walks combined only with realistic vehicle transfers — not one continuous footpath.',
    stops: [
      {
        name: 'Kalinka Mandir (Sarainkhet)',
        dayLabel: 'Border Ridge',
        notes: 'Forest ridge Devi shrine shared by Kumaon & Garhwal.',
        destinationSlug: 'kalinka-mandir',
        image: '/images/destinations/kalinka-mandir/cover.webp',
      },
      {
        name: 'Kamleshwar Mahadev Rock Shrine',
        dayLabel: 'Sacred Stream',
        notes: 'Revered riverside Shiva rock shrine beside forest water.',
        destinationSlug: 'kamleshwar-mahadev',
        image: '/images/temples/kamleshwar-mahadev-shrine.webp',
      },
      {
        name: 'Kyunkaleshwar Mahadev (Pauri)',
        dayLabel: 'Pauri Ridge',
        notes: 'Historic 8th-century hillside Shiva temple overlooking the valley.',
        destinationSlug: 'kyunkaleshwar-mahadev',
        image: '/images/temples/kyunkaleshwar-mahadev.webp',
      },
    ],
  },
  {
    id: 'adventure-nature-trails',
    category: 'adventure',
    badge: 'Fun, Adventure & Nature',
    title: 'River Valleys, Forests & Bugyal Escapes',
    subtitle: 'Non-pilgrimage outdoor days — rivers, birding, cloud forests & scenic ridge hikes.',
    provisionalNote:
      'Forest entry rules, guides and seasonal river safety checked before every trip.',
    stops: [
      {
        name: 'Marchula & Ramganga Banks',
        dayLabel: 'River Valley',
        notes: 'Emerald mountain river, sal forest walks & birding.',
        destinationSlug: 'ramganga-valley',
        image: '/images/real/real-river-pebbles.webp',
      },
      {
        name: 'Dudhatoli Bugyal Ridge Walk',
        dayLabel: 'Pauri Highlands',
        notes: 'High-altitude forest & meadow walk overlooking Garhwal peaks.',
        destinationSlug: 'doodhatoli',
        image: '/images/treks/binsar-cloud-oaks.webp',
      },
      {
        name: 'Brahmadungi Memorial Ridge',
        dayLabel: 'Highland',
        notes: 'High ridge vista & Veer Chandra Singh Garhwali heritage.',
        destinationSlug: 'brahmadungi',
        image: '/images/treks/dudhatoli-valley-view.webp',
      },
    ],
  },
];

const TABS = [
  { id: 'all', label: 'All Treks', icon: Compass },
  { id: 'religious', label: 'Religious Treks', icon: Flame },
  { id: 'adventure', label: 'Fun, Adventure & Other', icon: Mountain },
];

export default function TreksPage() {
  const { config } = useSiteConfig();
  const [tab, setTab] = useState('all');

  const visible = tab === 'all' ? TREK_JOURNEYS : TREK_JOURNEYS.filter((t) => t.category === tab);

  return (
    <>
      <SeoHead
        title="Treks (Start → End Scroll Trail) — Religious, Adventure & Nature"
        description="Scroll Start to End along Pilsain → Binsar Mahadev → Dudhatoli, sacred temple walks, and nature/adventure trails across Kumaon & Garhwal."
        path="/treks"
      />

      <AmbientVideo
        sources={[
          {
            kind: 'image',
            poster: '/images/real/real-pine-river-bend.webp',
            label: 'Pine Forest & River Bend',
            durationMs: 4000,
          },
          {
            kind: 'video',
            src: '/videos/real/bhuladajyu-treks-preview.mp4',
            poster: '/videos/posters/bhuladajyu-treks-preview.webp',
            label: 'Real Mountain Trail Footage',
            durationMs: 8000,
          },
          {
            kind: 'image',
            poster: '/images/treks/binsar-bugyal-panorama.webp',
            label: 'Highland Bugyal Panorama',
            durationMs: 4000,
          },
          {
            kind: 'video',
            src: '/videos/destinations/monsoon-ridge-drive.mp4',
            poster: '/videos/posters/monsoon-ridge-drive.webp',
            label: 'Monsoon Ridge Sweep',
            durationMs: 8000,
          },
        ]}
        alt="Real mountain trail, pine ridge and bugyal footage for BHULADAJYU treks"
        priority
        showControls
        controlsPosition="left"
        className="flex min-h-[70vh] items-end pb-14 pt-36 text-cream sm:min-h-[80vh] sm:pb-20"
        overlayClassName="bg-gradient-to-t from-forest-deep/65 via-transparent to-forest-deep/22"
      >
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
          <Breadcrumbs items={[{ label: 'Trekking Experiences' }]} light />
          <span className="hk-eyebrow-light">Start → Finish Animated Trails</span>
          <h1 className="mt-3 max-w-3xl font-serif text-5xl font-semibold leading-[1.04] sm:text-6xl">
            Scroll the Trail From Base to Summit.
          </h1>
          <p className="mt-3 max-w-xl text-sm text-cream/85 sm:text-base">
            Religious treks, fun & adventure bugyals, and forest nature walks — guided locally.
          </p>
          <a
            href={buildWhatsAppUrl(
              WHATSAPP_PRESETS.trek('Pilsain – Binsar Mahadev – Dudhatoli Highland Trek'),
              config.whatsappNumber
            )}
            target="_blank"
            rel="noreferrer"
            className="hk-btn-gold mt-7"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Trek Team
          </a>
        </div>
      </AmbientVideo>

      <AipanStrip variant="geru" />

      <section className="pahadi-bg py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mb-10 flex flex-wrap justify-center gap-2">
            {TABS.map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] transition-all ${
                    tab === t.id
                      ? 'bg-geru text-cream shadow-warm'
                      : 'border border-forest/20 bg-cream-soft text-forest hover:bg-forest/5'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {t.label}
                </button>
              );
            })}
          </div>

          <div className="space-y-16">
            {visible.map((tj, idx) => (
              <PahadiScrollJourney
                key={tj.id}
                badge={tj.badge}
                title={tj.title}
                subtitle={tj.subtitle}
                stops={tj.stops}
                accent={idx % 2 === 0 ? 'gold' : 'geru'}
                whatsappSubject={WHATSAPP_PRESETS.trek(tj.title)}
                provisionalNote={tj.provisionalNote}
              />
            ))}
          </div>
        </div>
      </section>

      <MountainLayerParallax />
    </>
  );
}
