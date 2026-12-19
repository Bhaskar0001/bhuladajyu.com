import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

export default function MediaLightbox({ items = [], activeIndex, onClose, onNavigate }) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const item = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onNavigate((activeIndex - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={item.label || item.alt || 'Photo gallery viewer'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#0C1C28]/95 p-4 backdrop-blur-md sm:p-8"
        >
          <div className="mb-3 flex w-full max-w-5xl items-center justify-between text-cream">
            <span className="font-mono text-xs tracking-widest text-cream/75">
              {activeIndex + 1} / {items.length}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close gallery"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/25 bg-cream/10 text-cream transition-colors hover:bg-cream/20"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-5xl items-center justify-center"
          >
            {items.length > 1 && (
              <button
                type="button"
                onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
                aria-label="Previous image"
                className="absolute left-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/25 bg-forest-deep/70 text-cream backdrop-blur-sm transition-colors hover:bg-forest"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <motion.img
              key={item.src || item.url}
              src={item.src || item.url}
              alt={item.alt || item.label || ''}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              className="max-h-[72vh] w-auto max-w-full rounded-pahadi border border-cream/15 object-contain shadow-2xl"
            />

            {items.length > 1 && (
              <button
                type="button"
                onClick={() => onNavigate((activeIndex + 1) % items.length)}
                aria-label="Next image"
                className="absolute right-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/25 bg-forest-deep/70 text-cream backdrop-blur-sm transition-colors hover:bg-forest"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="mt-4 max-w-2xl text-center text-cream"
          >
            {(item.label || item.title) && (
              <p className="font-serif text-xl font-medium sm:text-2xl">
                {item.label || item.title}
              </p>
            )}
            {(item.sub || item.caption) && (
              <p className="mt-1 text-xs leading-relaxed text-cream/75">
                {item.sub || item.caption}
              </p>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
