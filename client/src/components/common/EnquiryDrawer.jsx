import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { useEnquiry } from '../../context/EnquiryContext.jsx';
import EnquiryForm from './EnquiryForm.jsx';

export default function EnquiryDrawer() {
  const { drawerOpen, prefill, closeEnquiry } = useEnquiry();

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') closeEnquiry();
    };
    if (drawerOpen) {
      document.addEventListener('keydown', onKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [drawerOpen, closeEnquiry]);

  return (
    <AnimatePresence>
      {drawerOpen && (
        <div
          className="fixed inset-0 z-[90] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-drawer-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeEnquiry}
            className="absolute inset-0 bg-forest-deep/65 backdrop-blur-sm"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex h-full w-full max-w-xl flex-col overflow-y-auto bg-cream px-6 py-8 shadow-2xl sm:px-9"
          >
            <div className="mb-6 flex items-start justify-between border-b border-forest/15 pb-5">
              <div>
                <p className="hk-eyebrow">Human-Verified Trip Planning</p>
                <h2 id="enquiry-drawer-title" className="mt-1 font-serif text-3xl text-forest">
                  Plan Your BHULADAJYU Journey
                </h2>
              </div>
              <button
                type="button"
                onClick={closeEnquiry}
                aria-label="Close trip enquiry drawer"
                className="flex h-10 w-10 items-center justify-center border border-forest/20 text-forest transition-colors hover:bg-forest hover:text-cream"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <EnquiryForm
              key={JSON.stringify(prefill)}
              initial={prefill}
              sourcePage={typeof window !== 'undefined' ? window.location.pathname : '/'}
              compact
            />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
