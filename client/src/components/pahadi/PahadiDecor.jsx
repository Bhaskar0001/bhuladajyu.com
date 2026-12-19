import { motion, useScroll, useSpring } from 'motion/react';

/**
 * Top golden marigold scroll progress ribbon.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[100] h-[3px] origin-left bg-gradient-to-r from-geru via-gold to-gold-light"
      aria-hidden="true"
    />
  );
}

/**
 * Traditional Kumaoni Aipan geometric border strip.
 */
export function AipanStrip({ variant = 'geru', className = '' }) {
  return (
    <div
      className={`${variant === 'pine' ? 'aipan-border-pine' : 'aipan-border'} ${className}`}
      aria-hidden="true"
    />
  );
}

/**
 * Delicate centered Pahadi Aipan lotus motif divider.
 */
export function AipanLotus({ light = false, className = '' }) {
  const stroke = light ? '#F3C77C' : '#6FA6BD';
  const dot = light ? '#F3F5F3' : '#E8A84C';
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <span className={`h-px w-16 sm:w-28 ${light ? 'bg-gold-light/40' : 'bg-geru/30'}`} />
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 2L17.5 10.5L26 14L17.5 17.5L14 26L10.5 17.5L2 14L10.5 10.5L14 2Z" stroke={stroke} strokeWidth="1.2" />
        <circle cx="14" cy="14" r="3" fill={dot} />
      </svg>
      <span className={`h-px w-16 sm:w-28 ${light ? 'bg-gold-light/40' : 'bg-geru/30'}`} />
    </div>
  );
}

const MARQUEE_ITEMS = [
  'Local Village',
  'Dotiyal',
  'Manila',
  'Sarainkhet',
  'Nagchula Khal',
  'Kalinka Mandir',
  'Pilsain',
  'Binsar Mahadev',
  'Dudhatoli',
  'Kamleshwar Mahadev',
  'Marchula',
  'Adi Badri',
  'Dwarahat',
  'Pahadi Rasoi',
];

/**
 * Smooth gliding Kumaon destination ticker ribbon.
 */
export function KumaonMarquee() {
  const doubled = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div className="overflow-hidden border-y border-gold/30 bg-forest py-3.5 text-cream" aria-label="Featured Kumaon destinations">
      <div className="hk-marquee-track items-center gap-8">
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="inline-flex shrink-0 items-center gap-8 font-serif text-xl italic tracking-wide sm:text-2xl"
          >
            {item}
            <span className="h-2 w-2 rotate-45 bg-gold-light" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}
