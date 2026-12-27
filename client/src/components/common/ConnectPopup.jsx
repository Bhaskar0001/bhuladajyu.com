import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, MessageCircle, ArrowRight } from 'lucide-react';
import { useSiteConfig } from '../../context/SiteConfigContext.jsx';
import { useEnquiry } from '../../context/EnquiryContext.jsx';
import { buildWhatsAppUrl, WHATSAPP_PRESETS } from '../../config/siteConfig.js';
import SocialLinks from './SocialLinks.jsx';

const SEEN_KEY = 'bhuladajyu_connect_popup_seen';

/**
 * Classy, non-intrusive "Connect With BHULADAJYU" popup.
 * - Auto-opens gently once per browser session after 12 seconds (skipped on /admin).
 * - Always closes cleanly with Esc, backdrop click, or the × button.
 * - Also exposes a subtle trigger event ('bhuladajyu:open-connect') for header/footer buttons.
 */
export default function ConnectPopup() {
  const { config } = useSiteConfig();
  const { openEnquiry } = useEnquiry();
  const [open, setOpen] = useState(false);

  const email = config.businessEmail || 'bhuladajyu@gmail.com';
  const instagram = config.socialLinks?.instagram || 'https://www.instagram.com/bhuladajyu/';
  const facebook = config.socialLinks?.facebook || 'https://www.facebook.com/share/1LgEZQJ6Mu/';

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener('bhuladajyu:open-connect', onOpen);

    let timer;
    if (
      typeof window !== 'undefined' &&
      !window.location.pathname.startsWith('/admin') &&
      !sessionStorage.getItem(SEEN_KEY)
    ) {
      timer = setTimeout(() => {
        sessionStorage.setItem(SEEN_KEY, '1');
        setOpen(true);
      }, 12000);
    }

    return () => {
      window.removeEventListener('bhuladajyu:open-connect', onOpen);
      if (timer) clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Connect with BHULADAJYU"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-forest-deep/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl border border-gold/40 bg-[#FEF8ED] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close popup"
              className="absolute right-3 top-3 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full border border-forest/20 bg-white/85 text-forest transition hover:bg-forest hover:text-cream"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="bg-gradient-to-b from-[#FEF8ED] to-[#F7EEDB] px-6 pb-5 pt-7 text-center">
              <img
                src="/images/brand/bhuladajyu-logo-sm.webp"
                alt="BHULADAJYU"
                className="mx-auto h-16 w-auto object-contain"
              />
              <h2 className="mt-3 font-serif text-2xl font-bold text-forest">
                Connect With Us
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-charcoal/75">
                Follow our real mountain journeys, DM us anytime, or plan your customised Kumaon & Garhwal trip directly.
              </p>
            </div>

            <div className="space-y-2.5 px-6 pb-6 pt-4">
              <a
                href={buildWhatsAppUrl(WHATSAPP_PRESETS.general, config.whatsappNumber)}
                target="_blank"
                rel="noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-forest-deep shadow-sm transition hover:bg-gold-light"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp · +91 79066 81573
              </a>

              <a
                href={`mailto:${email}`}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-forest/20 bg-white px-5 py-2.5 text-xs font-semibold text-forest transition hover:bg-forest hover:text-cream"
              >
                <Mail className="h-4 w-4" />
                {email}
              </a>

              <div className="pt-2">
                <p className="mb-2 text-center text-[10px] font-bold uppercase tracking-[0.18em] text-earth">
                  Follow @bhuladajyu
                </p>
                <div className="flex justify-center">
                  <SocialLinks light={false} showLabel />
                </div>
              </div>

              <div className="border-t border-forest/10 pt-3 text-center">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    openEnquiry({});
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-geru hover:underline"
                >
                  Open Custom Trip Form
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Quick direct profile text links for clarity */}
              <p className="pt-1 text-center text-[10px] text-charcoal/55">
                <a href={instagram} target="_blank" rel="noreferrer" className="hover:underline">Instagram</a>
                {' · '}
                <a href={facebook} target="_blank" rel="noreferrer" className="hover:underline">Facebook</a>
                {' · '}
                bhuladajyu.com
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
