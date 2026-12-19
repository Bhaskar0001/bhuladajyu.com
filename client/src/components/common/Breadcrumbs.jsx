import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function Breadcrumbs({ items = [], light = false }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-5">
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] ${
          light ? 'text-cream/75' : 'text-charcoal/60'
        }`}
      >
        <li>
          <Link to="/" className={light ? 'hover:text-gold-light' : 'hover:text-forest'}>
            Home
          </Link>
        </li>
        {items.map((item, idx) => (
          <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
            <ChevronRight className="h-3 w-3 opacity-60" />
            {item.to && idx < items.length - 1 ? (
              <Link to={item.to} className={light ? 'hover:text-gold-light' : 'hover:text-forest'}>
                {item.label}
              </Link>
            ) : (
              <span className={light ? 'text-gold-light' : 'font-semibold text-forest'}>
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
