import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageCircle, ShieldCheck, Mail } from 'lucide-react';
import BrandLogo from '../common/BrandLogo.jsx';
import SocialLinks from '../common/SocialLinks.jsx';
import CinematicReveal from '../animations/CinematicReveal.jsx';
import { useEnquiry } from '../../context/EnquiryContext.jsx';
import { useSiteConfig } from '../../context/SiteConfigContext.jsx';
import { AipanStrip } from '../pahadi/PahadiDecor.jsx';
import { buildWhatsAppUrl, WHATSAPP_PRESETS } from '../../config/siteConfig.js';

export default function Footer() {
  const { openEnquiry } = useEnquiry();
  const { config } = useSiteConfig();

  const socials = [
    { label: 'Instagram', url: config.socialLinks?.instagram },
    { label: 'Facebook', url: config.socialLinks?.facebook },
    { label: 'YouTube', url: config.socialLinks?.youtube },
  ].filter((s) => s.url && /^https?:\/\//i.test(s.url));

  const complianceItems = [
    config.compliance?.tourismRegistration,
    config.compliance?.homestayRegistration,
  ].filter(Boolean);

  return (
    <footer className="pahadi-forest-bg text-cream">
      <AipanStrip variant="geru" />
      <CinematicReveal>
        <div className="mx-auto max-w-7xl px-5 pb-12 pt-20 sm:px-8">
          <div className="grid grid-cols-1 gap-12 border-b border-cream/15 pb-14 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="inline-block overflow-hidden rounded-2xl bg-[#FEF9EE] p-3 shadow-editorial ring-1 ring-gold/40">
                <img
                  src="/images/brand/bhuladajyu-logo-sm.webp"
                  alt="BHULADAJYU — Find Your Way to the Mountains"
                  loading="lazy"
                  className="h-24 w-auto object-contain sm:h-28"
                />
              </div>
              <p className="mt-5 max-w-sm font-serif text-2xl italic leading-snug text-gold-light/95">
                “Find Your Way to the Mountains.”
              </p>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-cream/75">
                A travel & hospitality brand rooted in Kumaon, Uttarakhand — mountain stays, customised journeys, trekking, temple circuits, local food, taxis and guides.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppUrl(WHATSAPP_PRESETS.general, config.whatsappNumber)}
                  target="_blank"
                  rel="noreferrer"
                  className="hk-btn-gold"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => openEnquiry({})}
                  className="hk-btn-outline-light"
                >
                  Enquire
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-4 text-xs text-cream/65">
                Business WhatsApp: <strong className="text-cream">+91 7906681573</strong>
              </p>
              {config.businessEmail && (
                <a
                  href={`mailto:${config.businessEmail}`}
                  className="mt-1 inline-flex items-center gap-1.5 text-xs text-cream/80 hover:text-gold-light hover:underline"
                >
                  <Mail className="h-3.5 w-3.5" /> {config.businessEmail}
                </a>
              )}
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <SocialLinks light />
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new Event('bhuladajyu:open-connect'))}
                  className="rounded-full border border-gold-light/40 bg-gold/15 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-gold-light transition hover:bg-gold hover:text-forest-deep"
                >
                  Connect Card
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light">
                  Explore
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-cream/75">
                  <li><Link to="/region" className="hover:text-cream">The Region</Link></li>
                  <li><Link to="/destinations" className="hover:text-cream">Destinations</Link></li>
                  <li><Link to="/stays" className="hover:text-cream">Stays & Network</Link></li>
                  <li><Link to="/tours" className="hover:text-cream">Travel Circuits</Link></li>
                  <li><Link to="/treks" className="hover:text-cream">Trekking Experiences</Link></li>
                  <li><Link to="/food" className="hover:text-cream">Pahadi Food & Culture</Link></li>
                </ul>
              </div>

              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light">
                  Discover More
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-cream/75">
                  <li><Link to="/experiences" className="hover:text-cream">Local Experiences</Link></li>
                  <li><Link to="/gallery" className="hover:text-cream">Gallery & Videos</Link></li>
                  <li><Link to="/testimonials" className="hover:text-cream">Testimonials</Link></li>
                  <li><Link to="/workation" className="hover:text-cream">Workation</Link></li>
                  <li><Link to="/travel-guide" className="hover:text-cream">Travel Guides</Link></li>
                  <li><Link to="/faqs" className="hover:text-cream">FAQs</Link></li>
                </ul>
              </div>

              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light">
                  Company & Policies
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-cream/75">
                  <li><Link to="/about" className="hover:text-cream">About Us</Link></li>
                  <li><Link to="/contact" className="hover:text-cream">Contact Us</Link></li>
                  <li><Link to="/privacy" className="hover:text-cream">Privacy Policy</Link></li>
                  <li><Link to="/terms" className="hover:text-cream">Terms & Conditions</Link></li>
                  <li><Link to="/cancellation-policy" className="hover:text-cream">Cancellation & Refund</Link></li>
                  <li><Link to="/admin" className="text-cream/45 hover:text-gold-light">Owner Console</Link></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-cream/55 sm:flex-row sm:items-center">
            <p className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-gold-light/80" />
              {complianceItems.length > 0
                ? complianceItems.join(' · ')
                : 'Enquiry-first & customised pricing. No fake ratings, reviews or fixed rates.'}
            </p>
            <p>© {new Date().getFullYear()} BHULADAJYU · Kumaon, Uttarakhand, India</p>
          </div>
        </div>
      </CinematicReveal>
    </footer>
  );
}
