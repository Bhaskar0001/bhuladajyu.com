import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MessageCircle, MessageSquareHeart, Play, Star, X, CheckCircle2, Loader2 } from 'lucide-react';
import { fetchApprovedReviews, submitReview } from '../api/client.js';
import { buildWhatsAppUrl, WHATSAPP_PRESETS } from '../config/siteConfig.js';
import { useSiteConfig } from '../context/SiteConfigContext.jsx';
import SeoHead from '../components/common/SeoHead.jsx';
import Breadcrumbs from '../components/common/Breadcrumbs.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';

export default function TestimonialsPage() {
  const { config } = useSiteConfig();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeVideo, setActiveVideo] = useState(null);

  const [form, setForm] = useState({
    guestName: '',
    guestLocation: '',
    tripType: 'Stay / Regional Circuit',
    rating: 5,
    headline: '',
    comment: '',
    travelDateLabel: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitMsg, setSubmitMsg] = useState('');
  const [submitErr, setSubmitErr] = useState('');

  useEffect(() => {
    fetchApprovedReviews()
      .then((res) => setReviews(res.data || []))
      .finally(() => setLoading(false));
  }, []);

  const videoTestimonials = reviews.filter((r) => r.mediaType === 'video' && r.videoUrl);
  const writtenTestimonials = reviews.filter((r) => r.mediaType !== 'video' || !r.videoUrl);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitErr('');
    setSubmitMsg('');
    setSubmitting(true);
    try {
      const res = await submitReview(form);
      setSubmitMsg(res.message || 'Submitted for verification and moderation.');
      setForm({
        guestName: '',
        guestLocation: '',
        tripType: 'Stay / Regional Circuit',
        rating: 5,
        headline: '',
        comment: '',
        travelDateLabel: '',
      });
    } catch (err) {
      setSubmitErr(err.message || 'Could not reach server. Please ensure backend is running.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SeoHead
        title="Guest Testimonials & Video Stories — BHULADAJYU"
        description="Read genuine guest reviews and watch verified video stories from BHULADAJYU travellers. Zero fake reviews — published only after owner moderation."
        path="/testimonials"
      />

      <section className="bg-forest pb-16 pt-32 text-cream sm:pb-20 sm:pt-36">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Breadcrumbs items={[{ label: 'Testimonials' }]} light />
          <SectionHeading
            eyebrow="Zero Fake Reviews Policy"
            title="Real Guest Words & Video Stories"
            description="Every written review and video testimonial published here comes strictly from real guests and passes owner verification before going live."
            light
          />
        </div>
      </section>

      <div className="aipan-zigzag" aria-hidden="true" />
      <section className="pahadi-bg py-16 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-16 px-5 sm:px-8">
          {loading ? (
            <p className="text-center font-serif text-2xl text-forest">Loading verified stories...</p>
          ) : reviews.length === 0 ? (
            <div className="mx-auto max-w-3xl border border-gold/45 bg-cream-soft p-8 text-center sm:p-12">
              <MessageSquareHeart className="mx-auto h-10 w-10 text-gold-deep" />
              <h2 className="mt-4 font-serif text-3xl text-forest sm:text-4xl">
                No Published Testimonials Yet — Because We Never Fake Them
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/78 sm:text-base">
                As BHULADAJYU welcomes guests to Local Village and our customised regional journeys, genuine written and video testimonials will be added right here through our admin moderation console.
              </p>
              <a
                href={buildWhatsAppUrl(WHATSAPP_PRESETS.general, config.whatsappNumber)}
                target="_blank"
                rel="noreferrer"
                className="hk-btn-primary mt-7"
              >
                <MessageCircle className="h-4 w-4" />
                Plan Your Visit on WhatsApp
              </a>
            </div>
          ) : (
            <>
              {videoTestimonials.length > 0 && (
                <div>
                  <h2 className="mb-7 font-serif text-3xl text-forest sm:text-4xl">
                    Video Testimonials
                  </h2>
                  <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
                    {videoTestimonials.map((rev) => (
                      <article key={rev._id} className="border border-forest/15 bg-cream-soft">
                        <button
                          type="button"
                          onClick={() => setActiveVideo(rev)}
                          className="group relative block aspect-[16/10] w-full overflow-hidden bg-forest-deep text-left"
                        >
                          {rev.thumbnailUrl ? (
                            <img
                              src={rev.thumbnailUrl}
                              alt={`${rev.guestName} video testimonial`}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center bg-forest text-cream/70">
                              <Play className="h-10 w-10" />
                            </div>
                          )}
                          <div className="absolute inset-0 flex items-center justify-center bg-forest-deep/35 transition-colors group-hover:bg-forest-deep/20">
                            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-cream/80 bg-forest-deep/75 text-gold-light">
                              <Play className="ml-0.5 h-6 w-6" />
                            </span>
                          </div>
                        </button>
                        <div className="p-6">
                          <div className="flex items-center gap-1 text-gold">
                            {Array.from({ length: rev.rating || 5 }).map((_, i) => (
                              <Star key={i} className="h-3.5 w-3.5 fill-current" />
                            ))}
                          </div>
                          {rev.headline && (
                            <h3 className="mt-2 font-serif text-2xl text-forest">“{rev.headline}”</h3>
                          )}
                          <p className="mt-2 text-sm leading-relaxed text-charcoal/78">{rev.comment}</p>
                          <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.15em] text-earth">
                            {rev.guestName}
                            {rev.guestLocation ? ` · ${rev.guestLocation}` : ''}
                            {rev.travelDateLabel ? ` · ${rev.travelDateLabel}` : ''}
                          </p>
                          {(rev.associatedLabel || rev.tripType) && (
                            <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-forest/70">
                              {rev.associatedLabel || rev.tripType}
                            </p>
                          )}
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              )}

              {writtenTestimonials.length > 0 && (
                <div>
                  <h2 className="mb-7 font-serif text-3xl text-forest sm:text-4xl">
                    Written Reviews
                  </h2>
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {writtenTestimonials.map((rev) => (
                      <article key={rev._id} className="border border-forest/15 bg-cream-soft p-6">
                        <div className="flex items-center gap-1 text-gold">
                          {Array.from({ length: rev.rating || 5 }).map((_, i) => (
                            <Star key={i} className="h-3.5 w-3.5 fill-current" />
                          ))}
                        </div>
                        {rev.headline && (
                          <h3 className="mt-3 font-serif text-2xl italic text-forest">
                            “{rev.headline}”
                          </h3>
                        )}
                        <p className="mt-3 text-sm leading-relaxed text-charcoal/80">{rev.comment}</p>
                        <div className="mt-5 flex items-center gap-3 border-t border-forest/10 pt-4">
                          {rev.guestPhotoUrl && (
                            <img
                              src={rev.guestPhotoUrl}
                              alt={rev.guestName}
                              className="h-10 w-10 rounded-full object-cover"
                            />
                          )}
                          <div>
                            <p className="text-xs font-semibold text-forest">{rev.guestName}</p>
                            <p className="text-[10px] uppercase tracking-[0.12em] text-earth">
                              {[rev.guestLocation, rev.associatedLabel || rev.tripType, rev.travelDateLabel]
                                .filter(Boolean)
                                .join(' · ')}
                            </p>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          {/* Guest Review Submission Form (always moderated before publishing) */}
          <div className="mx-auto max-w-3xl border border-forest/15 bg-cream-soft p-7 sm:p-10">
            <p className="hk-eyebrow">Travelled With Us?</p>
            <h2 className="mt-2 font-serif text-3xl text-forest">Share Your Experience</h2>
            <p className="mt-2 text-xs text-charcoal/70">
              All submissions enter our moderation queue and are published only after owner verification.
            </p>

            {submitMsg && (
              <div className="mt-5 flex items-center gap-2 border border-forest/25 bg-forest/10 p-4 text-xs text-forest">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                {submitMsg}
              </div>
            )}
            {submitErr && (
              <div className="mt-5 border border-earth/45 bg-earth/10 p-4 text-xs text-earth-dark">
                {submitErr}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="hk-label">Your Name *</label>
                  <input
                    required
                    value={form.guestName}
                    onChange={(e) => setForm({ ...form, guestName: e.target.value })}
                    className="hk-input"
                  />
                </div>
                <div>
                  <label className="hk-label">City / Country</label>
                  <input
                    value={form.guestLocation}
                    onChange={(e) => setForm({ ...form, guestLocation: e.target.value })}
                    className="hk-input"
                    placeholder="Delhi NCR, Dehradun..."
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="hk-label">Trip / Stay</label>
                  <input
                    value={form.tripType}
                    onChange={(e) => setForm({ ...form, tripType: e.target.value })}
                    className="hk-input"
                  />
                </div>
                <div>
                  <label className="hk-label">Visit Month / Year</label>
                  <input
                    value={form.travelDateLabel}
                    onChange={(e) => setForm({ ...form, travelDateLabel: e.target.value })}
                    className="hk-input"
                    placeholder="e.g. Oct 2026"
                  />
                </div>
                <div>
                  <label className="hk-label">Rating</label>
                  <select
                    value={form.rating}
                    onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
                    className="hk-input"
                  >
                    {[5, 4, 3, 2, 1].map((n) => (
                      <option key={n} value={n}>{n} Star{n > 1 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="hk-label">Short Headline</label>
                <input
                  value={form.headline}
                  onChange={(e) => setForm({ ...form, headline: e.target.value })}
                  className="hk-input"
                />
              </div>
              <div>
                <label className="hk-label">Your Review *</label>
                <textarea
                  required
                  rows={4}
                  value={form.comment}
                  onChange={(e) => setForm({ ...form, comment: e.target.value })}
                  className="hk-input"
                />
              </div>
              <button type="submit" disabled={submitting} className="hk-btn-primary disabled:opacity-60">
                {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                Submit for Verification
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Video Lightbox Modal */}
      <AnimatePresence>
        {activeVideo && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Guest video testimonial"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveVideo(null)}
              className="absolute inset-0 bg-forest-deep/85 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative w-full max-w-3xl bg-forest-deep text-cream shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video"
                className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center bg-forest-deep/80 text-cream hover:bg-gold hover:text-forest-deep"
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
              <div className="p-5">
                <p className="font-serif text-2xl">{activeVideo.guestName}</p>
                <p className="mt-1 text-xs text-cream/75">{activeVideo.comment}</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
