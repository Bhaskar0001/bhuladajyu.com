import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X, Globe, ArrowUpRight, Mail } from 'lucide-react';
import BrandLogo from '../common/BrandLogo.jsx';
import SocialLinks from '../common/SocialLinks.jsx';
import { useScrollHeader } from '../../hooks/useScrollHeader.js';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { useEnquiry } from '../../context/EnquiryContext.jsx';
import { useSiteConfig } from '../../context/SiteConfigContext.jsx';

export default function Navbar() {
  const { pathname } = useLocation();
  const isHeroPage = [
    '/',
    '/region',
    '/destinations',
    '/tours',
    '/stays',
    '/treks',
    '/gallery',
    '/food',
    '/experiences/religious',
    '/experiences/adventure',
    '/experiences/heritage',
  ].includes(pathname) || pathname.startsWith('/destinations/') || pathname.startsWith('/tours/');
  const scrolled = useScrollHeader(56);
  const { lang, toggleLang, t } = useLanguage();
  const { openEnquiry } = useEnquiry();
  const { config } = useSiteConfig();
  const [menuOpen, setMenuOpen] = useState(false);

  const email = config.businessEmail || 'bhuladajyu@gmail.com';
  const instagram = config.socialLinks?.instagram || 'https://www.instagram.com/bhuladajyu/';
  const facebook = config.socialLinks?.facebook || 'https://www.facebook.com/share/1LgEZQJ6Mu/';

  const transparent = isHeroPage && !scrolled && !menuOpen;

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    if (menuOpen) {
      document.addEventListener('keydown', onKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const primaryLinks = [
    { to: '/destinations', label: t.nav.destinations },
    { to: '/tours', label: t.nav.tours },
    { to: '/treks', label: t.nav.treks },
    { to: '/stays', label: t.nav.stays },
    { to: '/experiences/religious', label: 'Culture & Shrines' },
    { to: '/about', label: 'About Us' },
  ];

  const drawerSecondary = [
    { to: '/experiences/religious', label: 'Religious Circuits' },
    { to: '/experiences/adventure', label: 'Fun & Adventure Treks' },
    { to: '/experiences/heritage', label: 'Heritage & Culture' },
    { to: '/wfh-stays', label: 'WFH-Only Stays' },
    { to: '/about', label: 'About Us' },
    { to: '/region', label: 'The Region' },
    { to: '/food', label: 'Pahadi Food & Culture' },
    { to: '/experiences', label: 'Local Experiences' },
    { to: '/faqs', label: 'FAQs' },
    { to: '/travel-guide', label: 'Travel Guide' },
    { to: '/contact', label: 'Contact Us' },
    { to: '/privacy', label: 'Privacy Policy' },
    { to: '/terms', label: 'Terms' },
    { to: '/cancellation-policy', label: 'Cancellation Policy' },
  ];

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b bg-[#FEF8ED] transition-all duration-300 ${
          scrolled
            ? 'border-gold/40 shadow-md'
            : 'border-gold/25 shadow-sm'
        }`}
      >
        {/* Slim top utility bar with Email, Instagram, Facebook & Quick Connect popup trigger */}
        {!scrolled && (
          <div className="border-b border-gold/20 bg-forest-deep text-[10px] text-cream/90">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3.5 py-1.5 sm:px-8">
              <div className="flex min-w-0 items-center gap-3">
                <a
                  href={`mailto:${email}`}
                  className="inline-flex min-w-0 items-center gap-1 truncate font-medium hover:text-gold-light"
                >
                  <Mail className="h-3 w-3 shrink-0 text-gold-light" />
                  <span className="truncate">{email}</span>
                </a>
                <span className="hidden text-cream/35 sm:inline">|</span>
                <span className="hidden font-semibold tracking-wider text-gold-light sm:inline">
                  +91 7906681573
                </span>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <a
                  href={instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="font-semibold uppercase tracking-[0.12em] hover:text-gold-light"
                >
                  IG
                </a>
                <a
                  href={facebook}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="font-semibold uppercase tracking-[0.12em] hover:text-gold-light"
                >
                  FB
                </a>
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new Event('bhuladajyu:open-connect'))}
                  className="hidden rounded-full border border-gold-light/40 bg-gold/15 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] text-gold-light transition hover:bg-gold hover:text-forest-deep sm:inline-flex"
                >
                  Connect
                </button>
              </div>
            </div>
          </div>
        )}

        <div className={`mx-auto flex max-w-7xl items-center justify-between gap-2 px-3.5 sm:px-8 ${scrolled ? 'py-1.5' : 'py-2'}`}>
          <BrandLogo />

          {/* Desktop Navigation — clean, airy with animated buransh underline */}
          <nav aria-label="Main navigation" className="hidden items-center gap-6 px-4 py-1 lg:flex">
            {primaryLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `relative pb-1 text-[11px] font-bold uppercase tracking-[0.14em] transition-colors ${
                    isActive
                      ? 'text-geru after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:rounded-full after:bg-geru'
                      : 'text-forest hover:text-geru'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
            <button
              type="button"
              onClick={toggleLang}
              data-no-translate="true"
              aria-label="Toggle English or Hindi language"
              className="inline-flex shrink-0 items-center gap-1 rounded-full border border-forest/20 bg-white/75 px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.08em] text-forest transition-colors hover:bg-forest hover:text-cream sm:gap-1.5 sm:px-3 sm:tracking-[0.14em]"
            >
              <Globe className="h-3.5 w-3.5" />
              {lang === 'en' ? 'हिंदी' : 'EN'}
            </button>

            <button
              type="button"
              onClick={() => openEnquiry({})}
              className="hidden items-center gap-1.5 rounded-full bg-gold px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.14em] text-forest-deep shadow-sm transition-all hover:-translate-y-0.5 hover:bg-gold-light sm:inline-flex"
            >
              {t.nav.contact}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-forest/20 bg-white/75 text-forest transition-colors hover:bg-forest hover:text-cream"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Elegant Slide-Over Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <div
            className="fixed inset-0 z-[80] flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation menu"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="absolute inset-0 bg-forest-deep/70 backdrop-blur-sm"
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex h-full w-full max-w-md flex-col justify-between overflow-y-auto bg-forest px-7 py-8 text-cream shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between border-b border-cream/15 pb-5">
                  <BrandLogo light showSub={false} />
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close navigation menu"
                    className="flex h-10 w-10 items-center justify-center border border-cream/25 text-cream hover:bg-cream hover:text-forest"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="mt-7 space-y-1.5">
                  <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                    Explore the Region
                  </p>
                  {primaryLinks.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="block border-b border-cream/10 py-3 font-serif text-3xl font-normal text-cream transition-colors hover:text-gold-light"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>

                <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-cream/80">
                  {drawerSecondary.map((item) => (
                    <Link key={item.to} to={item.to} className="hover:text-gold-light">
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-10 border-t border-cream/15 pt-6">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    openEnquiry({});
                  }}
                  className="hk-btn-gold w-full justify-center"
                >
                  Plan a Trip With Us
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <div className="mt-5 flex justify-center">
                  <SocialLinks light />
                </div>
                <p className="mt-3 text-center text-[11px] text-cream/60">
                  Enquiry-first · Zero instant charges · Human-verified routes
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
