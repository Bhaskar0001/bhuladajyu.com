import { Link } from 'react-router-dom';

export default function BrandLogo({ light = false, showSub = true, size = 'md' }) {
  const heightClass = size === 'lg' ? 'h-14 sm:h-16' : 'h-10 sm:h-11';

  return (
    <Link
      to="/"
      data-no-translate="true"
      className="group inline-flex items-center gap-3 focus:outline-none"
      aria-label="BHULADAJYU — Find Your Way to the Mountains"
    >
      <span
        className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-xl transition-transform duration-300 group-hover:scale-[1.03] ${
          light
            ? 'bg-[#FEF9EE] px-2 py-1 shadow-md ring-1 ring-gold/40'
            : 'bg-[#FEF9EE] px-1.5 py-0.5 shadow-sm ring-1 ring-forest/15'
        }`}
      >
        <img
          src="/images/brand/bhuladajyu-logo-sm.webp"
          alt="BHULADAJYU logo"
          className={`${heightClass} w-auto object-contain`}
        />
      </span>

      <div className="leading-none">
        <span
          className={`block font-serif text-lg font-extrabold tracking-[0.14em] sm:text-xl ${
            light ? 'text-cream' : 'text-forest'
          }`}
        >
          BHULADAJYU
        </span>
        {showSub && (
          <span
            className={`mt-1 block text-[9px] font-semibold uppercase tracking-[0.2em] ${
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
