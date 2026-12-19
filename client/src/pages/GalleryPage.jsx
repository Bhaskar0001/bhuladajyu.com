import { useEffect, useState } from 'react';
import { ExternalLink, ShieldAlert, CheckCircle2, Film } from 'lucide-react';
import SeoHead from '../components/common/SeoHead.jsx';
import Breadcrumbs from '../components/common/Breadcrumbs.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import MediaFrame from '../components/common/MediaFrame.jsx';
import AmbientVideo from '../components/common/AmbientVideo.jsx';
import MediaLightbox from '../components/common/MediaLightbox.jsx';

const VIDEO_SHOWCASE = [
  {
    src: '/videos/hero/bhuladajyu-hero-2.mp4',
    poster: '/videos/posters/bhuladajyu-hero-2.webp',
    title: 'Hero — Misty Ridge & River Valley',
    meta: 'Compressed 13.59 MB → 1.08 MB · Silent H.264 stream (/videos/hero/bhuladajyu-hero-2.mp4)',
    aspect: 'aspect-[16/9]',
  },
  {
    src: '/videos/destinations/monsoon-ridge-drive.mp4',
    poster: '/videos/posters/monsoon-ridge-drive.webp',
    title: 'Monsoon Ridge & Winding Road',
    meta: 'Compressed 5.70 MB → 1.31 MB · Silent H.264 stream',
    aspect: 'aspect-[16/9]',
  },
  {
    src: '/videos/destinations/sunny-valley-road.mp4',
    poster: '/videos/posters/sunny-valley-road.webp',
    title: 'Sunlit Terraced Valley Drive',
    meta: 'Compressed 2.59 MB → 1.19 MB · Silent H.264 stream',
    aspect: 'aspect-[16/9]',
  },
  {
    src: '/videos/destinations/village-home-walk.mp4',
    poster: '/videos/posters/village-home-walk.webp',
    title: 'Village Home & Monsoon Path',
    meta: 'Compressed 3.24 MB → 0.82 MB · Silent H.264 stream',
    aspect: 'aspect-[16/9]',
  },
  {
    src: '/videos/real/real-valley-panorama.mp4',
    poster: '/videos/posters/real-valley-panorama.webp',
    title: 'Sunlit Mountain Valley Panorama',
    meta: 'Compressed 1.32 MB → 0.76 MB · Silent H.264 stream',
    aspect: 'aspect-[16/9]',
  },
  {
    src: '/videos/real/bhuladajyu-treks-preview.mp4',
    poster: '/videos/posters/bhuladajyu-treks-preview.webp',
    title: 'Mountain Trail & Ridge Panorama (Treks Film)',
    meta: 'Compressed 6.22 MB → 1.58 MB · Silent H.264 stream',
    aspect: 'aspect-[16/9]',
  },
  {
    src: '/videos/real/real-town-monsoon.mp4',
    poster: '/videos/posters/real-town-monsoon.webp',
    title: 'Monsoon Clouds Over Kumaoni Town',
    meta: 'Compressed 4.62 MB → 0.33 MB · Silent H.264 stream',
    aspect: 'aspect-[16/9]',
  },
];

const REELS = [
  {
    src: '/videos/real/bhuladajyu-travel-stay-preview.mp4',
    poster: '/videos/posters/bhuladajyu-travel-stay-preview.webp',
    title: 'Travel & Mountain Stay Experience (Reel)',
    meta: 'Compressed 2.29 MB → 1.97 MB · Vertical H.264',
  },
  {
    src: '/videos/real/real-twilight-reel.mp4',
    poster: '/videos/posters/real-twilight-reel.webp',
    title: 'Pastel Twilight Over Terraced Hills (Reel)',
    meta: 'Compressed 1.59 MB → 0.67 MB · Vertical H.264',
  },
  {
    src: '/videos/real/real-river-dusk-reel.mp4',
    poster: '/videos/posters/real-river-dusk-reel.webp',
    title: 'Flowing Himalayan River at Dusk (Reel)',
    meta: 'Compressed 11.05 MB → 0.84 MB · Vertical H.264',
  },
  {
    src: '/videos/real/real-shrine-stream-reel.mp4',
    poster: '/videos/posters/real-shrine-stream-reel.webp',
    title: 'Kamleshwar Mahadev — Sacred Stream & Rock Shrine (Reel)',
    meta: 'Compressed 6.90 MB → 1.48 MB · Vertical H.264',
  },
  {
    src: '/videos/destinations/monsoon-road-reel.mp4',
    poster: '/videos/posters/monsoon-road-reel.webp',
    title: 'Monsoon Mountain Road (Reel)',
    meta: '1.25 MB · Vertical H.264',
  },
  {
    src: '/videos/destinations/misty-spring-reel.mp4',
    poster: '/videos/posters/misty-spring-reel.webp',
    title: 'Village Spring & Misty Valley (Reel)',
    meta: '1.21 MB · Vertical H.264',
  },
];

export default function GalleryPage() {
  const [manifest, setManifest] = useState(null);
  const [filter, setFilter] = useState('owner');
  const [lightboxIdx, setLightboxIdx] = useState(null);

  useEffect(() => {
    fetch('/asset-manifest.json')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => setManifest(d))
      .catch(() => setManifest(null));
  }, []);

  const assets = (manifest?.assets || []).filter((a) => a.format?.startsWith('image/'));
  const filtered =
    filter === 'all'
      ? assets
      : filter === 'owner'
        ? assets.filter((a) => a.ownerPhotographyVerified)
        : assets.filter((a) => !a.ownerPhotographyVerified);
  const lightboxItems = filtered.map((a) => ({
    src: a.localPath,
    alt: a.altText,
    label: a.destinationDepicted,
    sub: a.locationAccuracy,
  }));

  return (
    <>
      <SeoHead
        title="Real Video Reels, Photos & Asset Manifest — BHULADAJYU"
        description="Watch real compressed footage from western Almora and inspect the transparent asset manifest distinguishing owner-supplied photography from remaining preview placeholders."
        path="/gallery"
      />

      <AmbientVideo
        src="/videos/destinations/monsoon-ridge-drive.mp4"
        poster="/images/owner/misty-terraced-valley.webp"
        alt="Misty green hills of Kumaon"
        priority
        showControls
        className="flex min-h-[68vh] items-end pb-14 pt-36 text-cream sm:min-h-[78vh] sm:pb-20"
        overlayClassName="bg-gradient-to-t from-forest-deep/85 via-forest-deep/18 to-forest-deep/38"
      >
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
          <Breadcrumbs items={[{ label: 'Gallery & Footage' }]} light />
          <SectionHeading
            eyebrow="Shot On Ground & Full Attribution"
            title="Real Kumaon Footage & Photo Archive"
            description="Every owner video is compressed to silent streaming H.264 MP4 for fast mobile playback, and every photo is transparently labelled in our manifest."
            light
          />
        </div>
      </AmbientVideo>

      <div className="aipan-zigzag" aria-hidden="true" />
      <section className="pahadi-bg py-14 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-16 px-5 sm:px-8">
          {/* Horizontal videos */}
          <div>
            <div className="mb-7 flex items-center gap-2">
              <Film className="h-5 w-5 text-gold-deep" />
              <h2 className="font-serif text-3xl text-forest">Real Background Films (Lazy-Loaded)</h2>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {VIDEO_SHOWCASE.map((v) => (
                <figure key={v.src} className="border border-forest/15 bg-cream-soft">
                  <AmbientVideo
                    src={v.src}
                    poster={v.poster}
                    alt={v.title}
                    className={v.aspect}
                    showControls
                  />
                  <figcaption className="p-4">
                    <h3 className="font-serif text-xl text-forest">{v.title}</h3>
                    <p className="mt-1 font-mono text-[10px] text-charcoal/60">{v.meta}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          {/* Vertical reels */}
          <div>
            <h2 className="mb-6 font-serif text-3xl text-forest">Vertical Field Reels</h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {REELS.map((r) => (
                <figure key={r.src} className="border border-forest/15 bg-cream-soft">
                  <AmbientVideo
                    src={r.src}
                    poster={r.poster}
                    alt={r.title}
                    className="aspect-[9/16]"
                    showControls
                  />
                  <figcaption className="p-4">
                    <h3 className="font-serif text-xl text-forest">{r.title}</h3>
                    <p className="mt-1 font-mono text-[10px] text-charcoal/60">{r.meta}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          {/* Photo Manifest */}
          <div>
            <div className="mb-6 flex flex-col justify-between gap-4 border-b border-forest/15 pb-5 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-serif text-3xl text-forest">Image Archive & Credits</h2>
                <p className="mt-1 text-xs text-charcoal/65">
                  Filter between owner-supplied Uttarakhand photographs and remaining concept visuals pending owner shoots.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  ['owner', 'Owner Verified'],
                  ['pending', 'Pending Real Photo'],
                  ['all', 'All Assets'],
                ].map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setFilter(id)}
                    className={`px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] ${
                      filter === id
                        ? 'bg-forest text-cream'
                        : 'border border-forest/20 bg-cream-soft text-forest hover:bg-forest/5'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-8 flex items-start gap-3 border border-gold/50 bg-gold/10 p-5 text-xs leading-relaxed text-earth-dark">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
              <p>{manifest?.note || 'Loading manifest notes...'}</p>
            </div>

            <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((asset, idx) => (
                <figure
                  key={asset.localPath}
                  className="flex flex-col border border-forest/15 bg-cream-soft"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    className="block w-full cursor-zoom-in text-left"
                    aria-label={`Open ${asset.destinationDepicted} in gallery`}
                  >
                    <MediaFrame
                      src={asset.localPath}
                      alt={asset.altText}
                      aspect="aspect-[16/10]"
                      isPlaceholder={!asset.ownerPhotographyVerified}
                      placeholderText={asset.usageStatus}
                      imgClassName="transition-transform duration-700 hover:scale-105"
                    />
                  </button>
                  <figcaption className="flex flex-1 flex-col p-5 text-xs">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif text-xl text-forest">{asset.destinationDepicted}</h3>
                      {asset.ownerPhotographyVerified && (
                        <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-forest" title="Owner-supplied photo" />
                      )}
                    </div>
                    <p className="mt-1.5 leading-relaxed text-charcoal/75">
                      {asset.locationAccuracy}
                    </p>
                    <p className="mt-2 font-mono text-[10px] text-charcoal/55">
                      {asset.localPath} · {asset.sizeKB} KB
                    </p>
                    {asset.replacementSearchUrl && (
                      <div className="mt-4 border-t border-forest/10 pt-3">
                        <a
                          href={asset.replacementSearchUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 font-semibold text-forest hover:text-gold-deep"
                        >
                          Source Licensed Replacement
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    )}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      <MediaLightbox
        items={lightboxItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={setLightboxIdx}
      />
    </>
  );
}
