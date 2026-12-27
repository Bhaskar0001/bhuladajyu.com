import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Car,
  Compass,
  Flame,
  Home,
  Leaf,
  Mail,
  MapPin,
  MessageCircle,
  Mountain,
  ShieldCheck,
} from 'lucide-react';
import SeoHead from '../components/common/SeoHead.jsx';
import SocialLinks from '../components/common/SocialLinks.jsx';
import Breadcrumbs from '../components/common/Breadcrumbs.jsx';
import CinematicReveal from '../components/animations/CinematicReveal.jsx';
import { buildWhatsAppUrl, WHATSAPP_PRESETS } from '../config/siteConfig.js';
import { useSiteConfig } from '../context/SiteConfigContext.jsx';
import { AipanLotus } from '../components/pahadi/PahadiDecor.jsx';

const OFFERINGS = [
  {
    icon: Home,
    title: 'Mountain Stays',
    body: 'Experience comfortable stays and genuine mountain hospitality.',
  },
  {
    icon: Compass,
    title: 'Customised Trips',
    body: 'Explore Kumaon through journeys designed around your interests.',
  },
  {
    icon: Mountain,
    title: 'Trekking & Adventure',
    body: 'Discover mountain trails, forests, meadows and breathtaking landscapes.',
  },
  {
    icon: Flame,
    title: 'Temple & Heritage Circuits',
    body: 'Explore ancient temples, spiritual destinations and local heritage.',
  },
  {
    icon: Leaf,
    title: 'Local Experiences',
    body: 'Discover Kumaoni food, traditions, village life and local stories.',
  },
  {
    icon: Car,
    title: 'Transport & Local Guides',
    body: 'Travel with local support, taxi services and experienced guides.',
  },
];

export default function AboutPage() {
  const { config } = useSiteConfig();

  return (
    <>
      <SeoHead
        title="About BHULADAJYU — Find Your Way to the Mountains"
        description="BHULADAJYU is a travel and hospitality brand rooted in Kumaon, Uttarakhand, India — offering mountain stays, customised trips, trekking, temple circuits, local experiences, taxis and guides."
        path="/about"
        image="/images/brand/bhuladajyu-logo.webp"
      />

      {/* Hero with official BHULADAJYU logo showcase */}
      <section className="pahadi-forest-bg pb-16 pt-32 text-cream sm:pb-20 sm:pt-36">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Breadcrumbs items={[{ label: 'About Us' }]} light />

          <div className="mt-6 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="hk-eyebrow-light">
                A Travel & Hospitality Brand Rooted in Kumaon
              </span>
              <h1 className="mt-4 font-serif text-5xl font-bold leading-[1.04] sm:text-6xl lg:text-7xl">
                BHULADAJYU
              </h1>
              <p className="mt-3 font-serif text-2xl italic text-gold-light sm:text-3xl">
                Find Your Way to the Mountains.
              </p>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-cream/85 sm:text-lg">
                Some journeys take you to places. Some bring you closer to them.
              </p>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-cream/78 sm:text-base">
                BHULADAJYU is a Kumaon-rooted travel and hospitality brand created for people who want to experience the mountains beyond ordinary tourism — hidden villages, winding mountain roads, forest trails, ancient temples and the warmth of local Kumaoni hospitality.
              </p>
              <div className="mt-8 flex flex-wrap gap-3.5">
                <a
                  href={buildWhatsAppUrl(WHATSAPP_PRESETS.general, config.whatsappNumber)}
                  target="_blank"
                  rel="noreferrer"
                  className="hk-btn-gold"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp · +91 7906681573
                </a>
                <Link to="/destinations" className="hk-btn-outline-light">
                  Explore Destinations
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="flex justify-center lg:col-span-5">
              <div className="overflow-hidden rounded-pahadi-lg border border-gold/40 bg-[#FEF9EE] p-5 shadow-editorial sm:p-6">
                <img
                  src="/images/brand/bhuladajyu-logo.webp"
                  alt="BHULADAJYU — Find Your Way to the Mountains official logo"
                  className="h-auto w-full max-w-md object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="aipan-zigzag" aria-hidden="true" />

      {/* What We Offer */}
      <section className="pahadi-bg py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="text-center">
            <span className="hk-eyebrow">What We Offer</span>
            <h2 className="mt-3 font-serif text-4xl font-bold text-forest sm:text-5xl">
              Everything for a Memorable Himalayan Journey
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-charcoal/78 sm:text-base">
              From peaceful mountain stays and customised journeys to trekking, local guides, transport and cultural experiences, we bring everything together.
            </p>
            <AipanLotus className="mt-5" />
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {OFFERINGS.map((item) => {
              const Icon = item.icon;
              return (
                <CinematicReveal
                  key={item.title}
                  className="flex flex-col rounded-pahadi border border-forest/12 bg-cream-soft p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-editorial"
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-forest text-gold-light">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-serif text-2xl font-bold text-forest">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/78">{item.body}</p>
                </CinematicReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Owner Details & Our Home */}
      <section className="border-t border-forest/12 bg-cream-soft py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <figure className="overflow-hidden rounded-pahadi-lg border-4 border-cream bg-forest-deep shadow-editorial">
              <img
                src="/images/owner/founder-portrait.webp"
                alt="BHULADAJYU founder in the Kumaon mountains"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover object-top"
              />
              <figcaption className="bg-forest px-5 py-3.5 text-center text-xs font-medium tracking-[0.14em] text-gold-light">
                BHULADAJYU · Owner-Operated in Kumaon
              </figcaption>
            </figure>
          </div>

          <CinematicReveal className="space-y-6 lg:col-span-7">
            <div>
              <span className="hk-eyebrow">Our Home</span>
              <h2 className="mt-3 font-serif text-4xl font-bold text-forest sm:text-5xl">
                Kumaon, Uttarakhand, India.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-charcoal/80">
                Starting from the beautiful mountain region around Deghat and Salt, Almora, our journey is about introducing travellers to the lesser-explored beauty of Kumaon and beyond.
              </p>
            </div>

            <div className="rounded-pahadi border border-gold/40 bg-cream p-6 sm:p-7">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-deep">
                Our Philosophy
              </span>
              <p className="mt-2 font-serif text-2xl font-bold italic text-forest sm:text-3xl">
                Travel deeper. Explore further. Connect with the mountains.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/78 sm:text-base">
                We believe the best journeys are not just about destinations. They are about the people you meet, the places you discover and the memories you carry home.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-xl border border-forest/12 bg-cream p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-forest">Location</p>
                  <p className="mt-0.5 text-sm text-charcoal/80">Kumaon, Uttarakhand, India</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-xl border border-forest/12 bg-cream p-4">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-forest">Direct Contact</p>
                  <p className="mt-0.5 text-sm font-semibold text-charcoal">+91 7906681573</p>
                  <a
                    href={`mailto:${config.businessEmail || 'bhuladajyu@gmail.com'}`}
                    className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-forest hover:text-geru hover:underline"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    {config.businessEmail || 'bhuladajyu@gmail.com'}
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-forest/12 bg-cream p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-forest">
                    Follow & Connect With Us
                  </p>
                  <p className="mt-0.5 text-xs text-charcoal/70">@bhuladajyu on Instagram & Facebook</p>
                </div>
                <SocialLinks light={false} showLabel />
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={buildWhatsAppUrl(WHATSAPP_PRESETS.general, config.whatsappNumber)}
                target="_blank"
                rel="noreferrer"
                className="hk-btn-primary"
              >
                <MessageCircle className="h-4 w-4" />
                Plan Your Journey on WhatsApp
              </a>
              <Link to="/contact" className="hk-btn-outline">
                Send Enquiry Form
              </Link>
            </div>
          </CinematicReveal>
        </div>
      </section>
    </>
  );
}
