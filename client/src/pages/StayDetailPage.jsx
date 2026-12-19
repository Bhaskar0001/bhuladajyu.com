import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, Clock, Wifi, MessageCircle, BatteryCharging, Building2, Mountain } from 'lucide-react';
import { fetchStayBySlug } from '../api/client.js';
import { buildWhatsAppUrl, WHATSAPP_PRESETS } from '../config/siteConfig.js';
import { useSiteConfig } from '../context/SiteConfigContext.jsx';
import { useEnquiry } from '../context/EnquiryContext.jsx';
import SeoHead from '../components/common/SeoHead.jsx';
import Breadcrumbs from '../components/common/Breadcrumbs.jsx';
import MediaFrame from '../components/common/MediaFrame.jsx';
import VerificationBadge from '../components/common/VerificationBadge.jsx';
import LoadingCurtain from '../components/animations/LoadingCurtain.jsx';

export default function StayDetailPage() {
  const { slug } = useParams();
  const { openEnquiry } = useEnquiry();
  const { config } = useSiteConfig();
  const [stay, setStay] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchStayBySlug(slug)
      .then((r) => setStay(r.data))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <LoadingCurtain label="Loading property details..." />;
  if (!stay) {
    return (
      <section className="mx-auto max-w-3xl px-5 py-40 text-center">
        <h1 className="font-serif text-4xl text-forest">Property Not Available</h1>
        <p className="mt-3 text-sm text-charcoal/70">
          This listing may still be an unpublished internal placeholder pending location verification.
        </p>
        <Link to="/stays" className="hk-btn-primary mt-6">Back to Stays</Link>
      </section>
    );
  }

  return (
    <>
      <SeoHead
        title={`${stay.name} — BHULADAJYU`}
        description={stay.summary}
        path={`/stays/${stay.slug}`}
        image={stay.heroImage?.url}
      />

      <section className="bg-forest pb-14 pt-32 text-cream sm:pt-36">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Breadcrumbs items={[{ label: 'Stays', to: '/stays' }, { label: stay.name }]} light />
          <VerificationBadge status={stay.verificationStatus} label={stay.statusLabel} />
          <h1 className="mt-4 max-w-4xl font-serif text-4xl font-medium sm:text-6xl">
            {stay.name}
          </h1>
          <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-light">
            {stay.locationLabel}
          </p>
        </div>
      </section>

      <div className="aipan-zigzag" aria-hidden="true" />
      <section className="pahadi-bg py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            {/* Gallery */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {(stay.gallery?.length ? stay.gallery : [stay.heroImage]).map((img, i) => (
                <div key={`${img.url}-${i}`} className={i === 0 ? 'sm:col-span-2' : ''}>
                  <MediaFrame
                    src={img.url}
                    alt={img.alt}
                    aspect={i === 0 ? 'aspect-[16/9]' : 'aspect-[4/3]'}
                    isPlaceholder={img.isRepresentativePlaceholder}
                    placeholderText="Concept visual · Pending real photos"
                  />
                  {img.caption && (
                    <p className="mt-1.5 text-[11px] text-charcoal/60">{img.caption}</p>
                  )}
                </div>
              ))}
            </div>

            <div>
              <h2 className="font-serif text-3xl text-forest">Property Philosophy</h2>
              <p className="mt-3 text-base leading-relaxed text-charcoal/80">{stay.summary}</p>
              <p className="mt-4 text-base leading-relaxed text-charcoal/78">{stay.description}</p>
            </div>

            {/* Honest amenity audit */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="border border-forest/20 bg-cream-soft p-6">
                <h3 className="font-serif text-2xl text-forest">Currently Confirmed</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-charcoal/80">
                  {stay.confirmedAmenities?.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-earth/30 bg-earth/5 p-6">
                <h3 className="font-serif text-2xl text-earth-dark">
                  Pending On-Site Verification
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-earth-dark/90">
                  {stay.pendingVerificationItems?.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { icon: Building2, label: '3 Buildings', sub: 'All renovated & ready' },
                { icon: CheckCircle2, label: '4 Bedrooms', sub: '2-BHK + 1-BHK floors' },
                { icon: Mountain, label: 'Balcony Views', sub: 'Mountains & river' },
                { icon: BatteryCharging, label: 'Power Backup', sub: 'Wi-Fi installed*' },
              ].map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="border border-forest/15 bg-cream-soft p-4">
                    <Icon className="h-5 w-5 text-gold-deep" />
                    <p className="mt-2 font-serif text-xl text-forest">{stat.label}</p>
                    <p className="text-[11px] text-charcoal/65">{stat.sub}</p>
                  </div>
                );
              })}
            </div>

            <div className="flex items-start gap-3 border border-forest/15 bg-cream p-5 text-sm text-charcoal/80">
              <Wifi className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" />
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-forest">
                  *Wi-Fi & Power Backup Note
                </h3>
                <p className="mt-1 leading-relaxed">{stay.workationNote}</p>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-28 space-y-4 bg-forest p-7 text-cream shadow-editorial">
              <p className="hk-eyebrow-light">Customised & Negotiable Pricing</p>
              <h3 className="font-serif text-3xl leading-tight">
                Enquire About This Stay
              </h3>
              <p className="text-xs leading-relaxed text-cream/80">
                {config.pricingStatement}
              </p>
              <button
                type="button"
                onClick={() =>
                  openEnquiry({
                    selectedProperty: stay.name,
                    message: `Enquiry for ${stay.name} — please share availability and customised pricing.`,
                  })
                }
                className="hk-btn-gold w-full justify-center"
              >
                Custom Stay Enquiry
              </button>
              <a
                href={buildWhatsAppUrl(WHATSAPP_PRESETS.stay(stay.name), config.whatsappNumber)}
                target="_blank"
                rel="noreferrer"
                className="hk-btn-outline-light w-full justify-center"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Enquiry
              </a>
              <p className="text-[10px] leading-relaxed text-cream/60">
                Private GPS coordinates & residential street address are shared directly after enquiry confirmation.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
