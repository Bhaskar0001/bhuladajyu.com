import { Link } from 'react-router-dom';

export default function BrandLogo({ size = 'md' }) {
  const heightClass = size === 'lg' ? 'h-16 sm:h-20' : 'h-12 sm:h-14';

  return (
    <Link
      to="/"
      data-no-translate="true"
      className="group inline-flex shrink-0 items-center focus:outline-none"
      aria-label="BHULADAJYU — Find Your Way to the Mountains"
    >
      <img
        src="/images/brand/bhuladajyu-logo-sm.webp"
        alt="BHULADAJYU — Find Your Way to the Mountains"
        className={`${heightClass} w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]`}
      />
    </Link>
  );
}
