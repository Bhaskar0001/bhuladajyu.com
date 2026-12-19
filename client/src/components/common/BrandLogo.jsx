import { Link } from 'react-router-dom';

export default function BrandLogo({ light = false, showSub = true, size = 'md' }) {
  const heightClass = size === 'lg' ? 'h-14 sm:h-16' : 'h-8 sm:h-11';

  return (
    <Link
      to="/"
      data-no-translate="true"
      className="group inline-flex min-w-0 shrink items-center gap-2 focus:outline-none sm:gap-3"
      aria-label="BHULADAJYU — Find Your Way to the Mountains"
    >
      <span
        className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-xl transition-transform duration-300 group-hover:scale-[1.03] ${
          light
            ? 'bg-[#FEF9EE] px-1.5 py-0.5 shadow-md ring-1 ring-gold/40 sm:px-2 sm:py-1'
            : 'bg-[#FEF9EE] px-1.5 py-0.5 shadow-sm ring-1 ring-forest/15'
        }`}
      >
        <img
          src="/images/brand/bhuladajyu-logo-sm.webp"
          alt="BHULADAJYU logo"
          className={`${heightClass} w-auto object-contain`}
        />
      </span>

      <div className="min-w-0 leading-none">
        <span
          className={`block truncate font-serif text-sm font-extrabold tracking-[0.06em] sm:text-xl sm:tracking-[0.14em] ${
            light ? 'text-cream' : 'text-forest'
          }`}
        >
          BHULADAJYU
        </span>
        {showSub && (
          <span
            className={`mt-1 hidden text-[9px] font-semibold uppercase tracking-[0.2em] sm:block ${
              light ? 'text-gold-light/95' : 'text-earth'
            }`}
          >
            Rooted in Kumaon
          </span>
        )}
      </div>
    </Link>
  );
}
