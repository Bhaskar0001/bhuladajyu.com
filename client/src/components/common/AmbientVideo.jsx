import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';

/**
 * Lightweight, accessibility-first background hero slider supporting:
 * - Single video (`src`, `poster`)
 * - Mixed alternating playlist (`sources={[{ src, poster, label, kind?: 'video' | 'image', durationMs?: number }]}`)
 *   auto-advancing seamlessly through Photo -> Video -> Photo -> Video.
 * - Immediately renders crisp WebP poster/image (zero black flash / zero layout shift).
 * - Video slides auto-advance on `onEnded` OR after `durationMs` (default 8s) so visitors always see the full loop.
 * - Below-the-fold videos lazy-load & auto-pause via IntersectionObserver.
 * - Respects prefers-reduced-motion & Save-Data mode.
 */
export default function AmbientVideo({
  src,
  poster,
  sources = null,
  alt = 'BHULADAJYU mountain footage',
  className = '',
  imgClassName = '',
  priority = false,
  showControls = false,
  controlsPosition = 'right',
  overlayClassName = '',
  children,
}) {
  const playlist =
    Array.isArray(sources) && sources.length > 0
      ? sources
      : [{ src, poster, label: '', kind: 'video' }];
  const isPlaylist = playlist.length > 1;

  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const reduced = useReducedMotion();

  const [activeIdx, setActiveIdx] = useState(0);
  const [inView, setInView] = useState(priority);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const [saveData, setSaveData] = useState(false);

  const current = playlist[activeIdx % playlist.length];
  const isImageSlide = current.kind === 'image' || !current.src;
  const shouldRenderVideo = !isImageSlide && !reduced && !saveData && inView;

  useEffect(() => {
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (conn?.saveData) setSaveData(true);
  }, []);

  useEffect(() => {
    if (priority || !containerRef.current) return undefined;
    const obs = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { rootMargin: '180px 0px', threshold: 0.05 }
    );
    obs.observe(containerRef.current);
    return () => obs.disconnect();
  }, [priority]);

  // Auto-advance timer for photo slides (default 4s) and non-playFull video slides (default 8s cap).
  // Slides with `playFull: true` ignore the cap and advance naturally on `onEnded` so the full film plays.
  useEffect(() => {
    if (!isPlaylist || paused || !inView) return undefined;
    if (!isImageSlide && shouldRenderVideo && current.playFull) return undefined;
    const ms = current.durationMs || (isImageSlide ? 4000 : 8000);
    const timer = setTimeout(() => {
      setReady(false);
      setActiveIdx((i) => (i + 1) % playlist.length);
    }, ms);
    return () => clearTimeout(timer);
  }, [isPlaylist, isImageSlide, shouldRenderVideo, current.playFull, paused, inView, activeIdx, current.durationMs, playlist.length]);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || isImageSlide) return;
    if (inView && !paused && !reduced) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, [inView, paused, reduced, shouldRenderVideo, activeIdx, isImageSlide]);

  const goTo = (nextIdx) => {
    setReady(false);
    setActiveIdx((nextIdx + playlist.length) % playlist.length);
  };

  const handleEnded = () => {
    if (isPlaylist) goTo(activeIdx + 1);
  };

  const togglePlay = () => {
    if (!isImageSlide && videoRef.current) {
      const vid = videoRef.current;
      if (vid.paused) {
        vid.play().catch(() => {});
        setPaused(false);
      } else {
        vid.pause();
        setPaused(true);
      }
      return;
    }
    setPaused((p) => !p);
  };

  const controlsPosClass =
    controlsPosition === 'left'
      ? 'bottom-5 left-5'
      : 'bottom-5 right-5';

  return (
    <div ref={containerRef} className={`relative w-full overflow-hidden bg-forest-deep ${className}`}>
      {/* Crisp vivid WebP poster / photo slide */}
      <img
        key={current.poster}
        src={current.poster}
        alt={current.label || alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className={`absolute inset-0 h-full w-full object-cover object-center brightness-[1.03] contrast-[1.05] saturate-[1.06] transition-opacity duration-700 ${
          (priority && !ready) || isImageSlide ? 'hero-slow-zoom' : ''
        } ${imgClassName}`}
      />

      {/* Lightweight vivid H.264 video fades in sharply once ready */}
      {shouldRenderVideo && (
        <video
          key={current.src}
          ref={videoRef}
          src={current.src}
          poster={current.poster}
          muted
          loop={!isPlaylist}
          playsInline
          autoPlay
          preload={priority ? 'metadata' : 'none'}
          onCanPlay={() => setReady(true)}
          onEnded={handleEnded}
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full object-cover object-center brightness-[1.03] contrast-[1.05] saturate-[1.06] transition-opacity duration-700 ${
            ready ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {overlayClassName && (
        <div className={`pointer-events-none absolute inset-0 ${overlayClassName}`} aria-hidden="true" />
      )}

      {showControls && (isPlaylist || (shouldRenderVideo && ready)) && (
        <div className={`absolute ${controlsPosClass} z-20 flex flex-wrap items-center gap-2`}>
          <button
            type="button"
            onClick={togglePlay}
            aria-label={paused ? 'Play hero slider' : 'Pause hero slider'}
            className="inline-flex items-center gap-1.5 rounded-full border border-cream/35 bg-forest-deep/60 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-cream backdrop-blur-sm transition-colors hover:bg-forest-deep"
          >
            {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
            {paused ? 'Play' : 'Pause'}
          </button>

          {isPlaylist && (
            <div className="flex items-center gap-1 rounded-full border border-cream/25 bg-forest-deep/55 px-2 py-1 backdrop-blur-sm">
              <button
                type="button"
                onClick={() => goTo(activeIdx - 1)}
                aria-label="Previous slide"
                className="p-0.5 text-cream/85 hover:text-gold-light"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              {playlist.map((item, i) => (
                <button
                  key={`${item.poster}-${i}`}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Show slide ${i + 1}${item.label ? `: ${item.label}` : ''}`}
                  className={`mx-0.5 h-2 rounded-full transition-all ${
                    i === activeIdx ? 'w-5 bg-gold-light' : 'w-2 bg-cream/45 hover:bg-cream/80'
                  }`}
                />
              ))}
              <button
                type="button"
                onClick={() => goTo(activeIdx + 1)}
                aria-label="Next slide"
                className="p-0.5 text-cream/85 hover:text-gold-light"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          {isPlaylist && current.label && (
            <span className="hidden rounded-full border border-cream/20 bg-forest-deep/50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-cream/90 backdrop-blur-sm sm:inline-flex">
              {isImageSlide ? 'Photo' : 'Video'} · {current.label}
            </span>
          )}
        </div>
      )}

      {children}
    </div>
  );
}
