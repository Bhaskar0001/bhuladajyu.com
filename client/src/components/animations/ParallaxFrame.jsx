import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

/**
 * GSAP ScrollTrigger subtle parallax image wrapper (desktop only, reduced-motion safe).
 * Never duplicates Motion logic.
 */
export default function ParallaxFrame({
  src,
  alt,
  className = '',
  imgClassName = '',
  intensity = 10,
  eager = false,
  children,
}) {
  const wrapRef = useRef(null);
  const imgRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        if (!imgRef.current || !wrapRef.current) return;
        gsap.fromTo(
          imgRef.current,
          { yPercent: -intensity / 2, scale: 1.08 },
          {
            yPercent: intensity / 2,
            scale: 1.08,
            ease: 'none',
            scrollTrigger: {
              trigger: wrapRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
      return () => mm.revert();
    },
    { scope: wrapRef }
  );

  return (
    <div ref={wrapRef} className={`relative overflow-hidden bg-forest-deep ${className}`}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={`h-full w-full object-cover ${imgClassName}`}
      />
      {children}
    </div>
  );
}
