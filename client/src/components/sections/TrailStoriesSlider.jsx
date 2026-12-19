import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Play, Star, X } from 'lucide-react';
import { fetchApprovedReviews } from '../../api/client.js';

const RESERVED_SLOTS = [
  {
    id: 'slot-1',
    title: 'Guest Video Story · Slot 1',
    sub: 'Reserved for real traveller video & field notes.',
    color: 'border-geru text-geru',
  },
  {
    id: 'slot-2',
    title: 'Local Village Stay Diary · Slot 2',
    sub: 'Reserved for owner-supplied guest clips.',
    color: 'border-forest text-forest',
  },
  {
    id: 'slot-3',
    title: 'Mountain Trail Reel · Slot 3',
    sub: 'Reserved for real Kumaon road & trail footage.',
    color: 'border-sky-700 text-sky-700',
  },
];

/**
 * Screenshot 1 inspired "Stories from the trail, told by travellers." slider.
 * Displays live approved written & video testimonials from /api/reviews.
 * Never invents fake reviews — shows honest reserved slots until guests/admin publish real ones.
 */
export default function TrailStoriesSlider() {
  const [reviews, setReviews] = useState([]);
  const [startIdx, setStartIdx] = useState(0);
  const [activeVideo, setActiveVideo] = useState(null);

  useEffect(() => {
    fetchApprovedReviews().then((res) => setReviews(res.data || []));
  }, []);

  const hasReviews = reviews.length > 0;
  const total = hasReviews ? reviews.length : RESERVED_SLOTS.length;

  const prev = () => setStartIdx((i) => (i - 1 + total) % total);
  const next = () => setStartIdx((i) => (i + 1) % total);

  const visibleItems = hasReviews
    ? [0, 1, 2].map((offset) => reviews[(startIdx + offset) % reviews.length]).filter((v, i, a) => a.findIndex((x) => x._id === v._id) === i)
    : RESERVED_SLOTS;

  return (
    <section className="bg-cream-soft py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-geru">
              Travel Journal & Guest Stories
            </p>
            <h2 className="mt-2 font-serif text-4xl font-semibold leading-[1.08] text-forest sm:text-5xl">
              Stories from the trail,<br className="hidden sm:block" /> told by travellers.
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {total > 1 && (
              <>
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous testimonial"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-forest/20 bg-cream text-forest hover:bg-forest hover:text-cream"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next testimonial"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-forest/20 bg-cream text-forest hover:bg-forest hover:text-cream"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </>
            )}
            <Link
              to="/testimonials"
              className="rounded-full border border-forest/20 bg-cream px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-forest hover:bg-forest hover:text-cream"
            >
              All Stories
            </Link>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {hasReviews
            ? visibleItems.map((rev) => (
                <motion.article
                  key={rev._id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col overflow-hidden rounded-pahadi border border-forest/15 bg-cream shadow-card"
                >
                  {rev.mediaType === 'video' && rev.videoUrl ? (
                    <button
                      type="button"
                      onClick={() => setActiveVideo(rev)}
                      className="group relative aspect-[16/10] w-full overflow-hidden bg-forest-deep"
                    >
                      {rev.thumbnailUrl && (
                        <img
                          src={rev.thumbnailUrl}
                          alt={rev.guestName}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      )}
                      <span className="absolute inset-0 flex items-center justify-center bg-forest-deep/30">
                        <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-cream bg-forest-deep/75 text-gold-light">
                          <Play className="ml-0.5 h-5 w-5" />
                        </span>
                      </span>
                    </button>
                  ) : null}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-0.5 text-gold">
                      {Array.from({ length: rev.rating || 5 }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                    {rev.headline && (
                      <h3 className="mt-2 font-serif text-xl font-semibold text-forest">
                        “{rev.headline}”
                      </h3>
                    )}
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal/78">
                      {rev.comment}
                    </p>
                    <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.14em] text-geru">
                      {rev.guestName}
                      {rev.guestLocation ? ` · ${rev.guestLocation}` : ''}
                    </p>
                  </div>
                </motion.article>
              ))
            : RESERVED_SLOTS.map((slot) => (
                <Link
                  key={slot.id}
                  to="/testimonials"
                  className="group flex min-h-[210px] flex-col items-center justify-center rounded-pahadi border-2 border-dashed border-earth/25 bg-cream/70 p-8 text-center transition-colors hover:border-geru/50 hover:bg-cream"
                >
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-full border-2 transition-transform duration-300 group-hover:scale-110 ${slot.color}`}
                  >
                    <Play className="ml-0.5 h-4 w-4" />
                  </span>
                  <h3 className="mt-4 font-serif text-xl font-semibold text-forest">
                    {slot.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-charcoal/65">{slot.sub}</p>
                </Link>
              ))}
        </div>
      </div>

      {/* Video Lightbox */}
      <AnimatePresence>
        {activeVideo && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveVideo(null)}
              className="absolute inset-0 bg-forest-deep/85 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-3xl overflow-hidden rounded-pahadi bg-forest-deep shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video"
                className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-forest-deep/80 text-cream hover:bg-gold hover:text-forest-deep"
              >
                <X className="h-4 w-4" />
              </button>
              <video
                src={activeVideo.videoUrl}
                poster={activeVideo.thumbnailUrl}
                controls
                autoPlay
                playsInline
                className="aspect-video w-full bg-black"
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
