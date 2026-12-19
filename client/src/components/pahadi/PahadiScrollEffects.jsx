import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight, Flag, MapPin, MessageCircle } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { buildWhatsAppUrl } from '../../config/siteConfig.js';
import { useSiteConfig } from '../../context/SiteConfigContext.jsx';

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-rotating traditional Kumaoni Aipan lotus mandala accent.
 * Driven smoothly by Motion useScroll + useTransform.
 */
export function AipanScrollSeal({ className = '', size = 220, light = false }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const rotate = useTransform(smooth, [0, 1], [0, 95]);

  const stroke = light ? '#F3C77C' : '#6FA6BD';
  const accent = light ? '#F3F5F3' : '#142B3B';

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none select-none opacity-[0.14] ${className}`}
    >
      <motion.svg
        style={reduced ? undefined : { rotate }}
        width={size}
        height={size}
        viewBox="0 0 200 200"
        fill="none"
      >
        <circle cx="100" cy="100" r="90" stroke={stroke} strokeWidth="1.2" strokeDasharray="6 6" />
        <circle cx="100" cy="100" r="68" stroke={accent} strokeWidth="1.2" />
        <circle cx="100" cy="100" r="42" stroke={stroke} strokeWidth="1.2" />
        {Array.from({ length: 12 }).map((_, i) => (
          <g key={i} transform={`rotate(${i * 30} 100 100)`}>
            <path d="M100 12 L110 42 L100 54 L90 42 Z" stroke={stroke} strokeWidth="1.2" />
            <circle cx="100" cy="28" r="2.2" fill={accent} />
          </g>
        ))}
        <path d="M100 66 L134 100 L100 134 L66 100 Z" stroke={stroke} strokeWidth="1.6" />
        <circle cx="100" cy="100" r="10" fill={stroke} />
      </motion.svg>
    </div>
  );
}

/**
 * 3-Layer parallax Himalayan ridge divider gliding horizontally/vertically as you scroll.
 */
export function MountainLayerParallax({ darkToCream = false, className = '' }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const yBack = useTransform(scrollYProgress, [0, 1], [18, -18]);
  const yMid = useTransform(scrollYProgress, [0, 1], [10, -10]);
  const xDrift = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  const bg = darkToCream ? 'bg-forest' : 'bg-cream';
  const fill1 = darkToCream ? '#1E3F55' : '#DCE7EC';
  const fill2 = darkToCream ? '#2E5E7A' : '#6FA6BD';
  const fill3 = darkToCream ? '#F3F5F3' : '#142B3B';

  return (
    <div ref={ref} aria-hidden="true" className={`relative -my-px w-full overflow-hidden ${bg} ${className}`}>
      <svg viewBox="0 0 1440 160" preserveAspectRatio="none" className="block h-20 w-full sm:h-28 lg:h-36">
        <motion.path
          style={reduced ? undefined : { y: yBack, x: xDrift }}
          d="M-60 120 L160 40 L380 95 L610 22 L870 88 L1120 28 L1340 82 L1520 35 L1520 180 L-60 180 Z"
          fill={fill1}
        />
        <motion.path
          style={reduced ? undefined : { y: yMid }}
          d="M-40 140 L210 68 L450 112 L720 48 L960 105 L1210 56 L1490 115 L1490 180 L-40 180 Z"
          fill={fill2}
        />
        <path
          d="M0 155 Q240 96 480 128 T960 118 T1440 132 L1440 180 L0 180 Z"
          fill={fill3}
        />
      </svg>
    </div>
  );
}

/**
 * Show-stopping START -> END animated mountain trail journey timeline.
 * Powered by GSAP ScrollTrigger scrub for smooth path drawing + Motion spring card pop-in.
 */
export function PahadiScrollJourney({
  badge = 'Start → End',
  title,
  subtitle,
  stops = [],
  whatsappSubject = '',
  provisionalNote = 'Provisional route — enquire to confirm exact order, drive times & pricing.',
  accent = 'geru',
}) {
  const wrapRef = useRef(null);
  const lineFillRef = useRef(null);
  const dotRef = useRef(null);
  const reduced = useReducedMotion();
  const { config } = useSiteConfig();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (!wrapRef.current || !lineFillRef.current) return;

        gsap.fromTo(
          lineFillRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            transformOrigin: 'top center',
            scrollTrigger: {
              trigger: wrapRef.current,
              start: 'top 68%',
              end: 'bottom 72%',
              scrub: 0.45,
            },
          }
        );

        if (dotRef.current) {
          gsap.fromTo(
            dotRef.current,
            { top: '0%' },
            {
              top: '100%',
              ease: 'none',
              scrollTrigger: {
                trigger: wrapRef.current,
                start: 'top 68%',
                end: 'bottom 72%',
                scrub: 0.45,
              },
            }
          );
        }
      });
      return () => mm.revert();
    },
    { scope: wrapRef, dependencies: [stops.length] }
  );

  const badgeBg = accent === 'gold' ? 'bg-gold text-forest-deep' : 'bg-geru text-cream';

  return (
    <article className="relative overflow-hidden rounded-pahadi-lg border border-forest/15 bg-cream-soft/95 p-6 shadow-editorial sm:p-10">
      <AipanScrollSeal size={190} className="absolute -right-14 -top-12" />

      {/* Header */}
      <div className="relative z-10 flex flex-col justify-between gap-4 border-b border-forest/10 pb-6 sm:flex-row sm:items-end">
        <div>
          <span className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] ${badgeBg}`}>
            <Flag className="h-3 w-3" />
            {badge}
          </span>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-forest sm:text-4xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-1.5 max-w-2xl text-sm text-charcoal/70">{subtitle}</p>
          )}
        </div>

        <a
          href={buildWhatsAppUrl(
            whatsappSubject || `Hello BHULADAJYU! Please share customised details and pricing for: ${title}`,
            config.whatsappNumber
          )}
          target="_blank"
          rel="noreferrer"
          className="hk-btn-gold shrink-0"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp This Route
        </a>
      </div>

      {/* Scroll-drawn START -> END Vertical Mountain Trail */}
      <div ref={wrapRef} className="relative mt-10 pb-4 pl-10 sm:pl-14 md:pl-0">
        {/* Track spine (left on mobile, center on desktop!) */}
        <div
          className="absolute bottom-4 left-4 top-4 w-[3px] rounded-full bg-forest/12 md:left-1/2 md:-translate-x-1/2"
          aria-hidden="true"
        >
          {/* Animated gradient fill drawn by GSAP ScrollTrigger */}
          <div
            ref={lineFillRef}
            className="h-full w-full origin-top rounded-full bg-gradient-to-b from-geru via-gold to-forest"
          />
          {/* Glowing moving traveller beacon */}
          {!reduced && (
            <span
              ref={dotRef}
              className="absolute left-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-cream bg-gold shadow-lg"
              style={{ top: '0%' }}
            />
          )}
        </div>

        <ol className="space-y-9 sm:space-y-12">
          {stops.map((stop, idx) => {
            const isLeft = idx % 2 === 0;
            const isFirst = idx === 0;
            const isLast = idx === stops.length - 1;

            return (
              <li
                key={`${stop.name}-${idx}`}
                className="relative grid grid-cols-1 items-center gap-4 md:grid-cols-2 md:gap-12"
              >
                {/* Checkpoint node on spine */}
                <span
                  className={`absolute -left-[2.25rem] top-5 z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 border-cream text-[11px] font-bold shadow-md md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 ${
                    isFirst
                      ? 'bg-geru text-cream'
                      : isLast
                        ? 'bg-forest text-gold-light'
                        : 'bg-gold text-forest-deep'
                  }`}
                >
                  {isFirst ? 'S' : isLast ? 'E' : idx + 1}
                </span>

                {/* Alternating card */}
                <motion.div
                  initial={reduced ? false : { opacity: 0, x: isLeft ? -28 : 28, y: 12 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className={`${
                    isLeft ? 'md:col-start-1 md:text-right' : 'md:col-start-2 md:text-left'
                  }`}
                >
                  <div className="group overflow-hidden rounded-pahadi border border-forest/15 bg-cream shadow-card transition-transform duration-300 hover:-translate-y-1">
                    {stop.image && (
                      <div className="relative aspect-[16/9] overflow-hidden bg-forest-deep">
                        <img
                          src={stop.image}
                          alt={stop.name}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <span
                          className={`absolute top-2.5 rounded-full bg-forest-deep/80 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold-light backdrop-blur-sm ${
                            isLeft ? 'right-2.5' : 'left-2.5'
                          }`}
                        >
                          {isFirst ? 'Start' : isLast ? 'Finish' : stop.dayLabel || `Stop ${idx + 1}`}
                        </span>
                      </div>
                    )}

                    <div className="p-4 sm:p-5">
                      {!stop.image && (
                        <span className="inline-block rounded-full bg-gold/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-earth-dark">
                          {isFirst ? 'Start' : isLast ? 'Finish' : stop.dayLabel || `Stop ${idx + 1}`}
                        </span>
                      )}
                      <h3 className="mt-1 font-serif text-2xl font-semibold text-forest">
                        {stop.name}
                      </h3>
                      {stop.notes && (
                        <p className="mt-1 text-xs leading-relaxed text-charcoal/72">
                          {stop.notes}
                        </p>
                      )}
                      {stop.destinationSlug && (
                        <Link
                          to={`/destinations/${stop.destinationSlug}`}
                          className={`mt-3 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.14em] text-geru hover:text-forest ${
                            isLeft ? 'md:justify-end' : ''
                          }`}
                        >
                          <MapPin className="h-3.5 w-3.5" />
                          Explore
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      )}
                    </div>
                  </div>
                </motion.div>
              </li>
            );
          })}
        </ol>
      </div>

      <p className="mt-6 rounded-xl bg-gold/10 px-4 py-2.5 text-center text-[11px] font-medium text-earth-dark">
        {provisionalNote}
      </p>
    </article>
  );
}
