import { Wifi, BatteryCharging, Building2, Mountain, ArrowRight, CheckSquare, MessageCircle } from 'lucide-react';
import { useEnquiry } from '../context/EnquiryContext.jsx';
import { useSiteConfig } from '../context/SiteConfigContext.jsx';
import { buildWhatsAppUrl } from '../config/siteConfig.js';
import SeoHead from '../components/common/SeoHead.jsx';
import Breadcrumbs from '../components/common/Breadcrumbs.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import MediaFrame from '../components/common/MediaFrame.jsx';

export default function WorkationPage() {
  const { openEnquiry } = useEnquiry();
  const { config } = useSiteConfig();

  return (
    <>
      <SeoHead
        title="WFH-Only Homestay Packages — Local Village, Almora"
        description="Dedicated WFH-only mountain homestay category anchored at Local Village (3 renovated buildings, 2-BHK & 1-BHK floors, Wi-Fi installed & power backup available; measured speed pending)."
        path="/wfh-stays"
      />

      <section className="bg-forest pb-16 pt-32 text-cream sm:pb-20 sm:pt-36">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Breadcrumbs items={[{ label: 'WFH-Only Homestays' }]} light />
          <SectionHeading
            eyebrow="WFH-Only Home Stay Category"
            title="Work From the Quiet Hills. Honest Connectivity Only."
            description="A dedicated category for remote workers, solo creators and long-stay guests seeking calm terraced ridges at Local Village — with zero exaggerated speed promises."
            light
          />
        </div>
      </section>

      <div className="aipan-zigzag" aria-hidden="true" />
      <section className="pahadi-bg py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <div className="overflow-hidden rounded-pahadi-lg border-4 border-cream-soft shadow-editorial">
              <img
                src="/images/stays/kotesarai-balcony-river.webp"
                alt="Real balcony view overlooking river, green terraces and misty mountains at Local Village"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[
                { src: '/images/stays/kotesarai-river-valley-mist.webp', alt: 'River valley mist view' },
                { src: '/images/stays/kotesarai-monsoon-clouds.webp', alt: 'Monsoon clouds view' },
                { src: '/images/stays/kotesarai-village-balcony.webp', alt: 'Village & mountain view' },
              ].map((im) => (
                <div key={im.src} className="overflow-hidden rounded-xl border-2 border-cream-soft shadow-sm">
                  <img src={im.src} alt={im.alt} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                </div>
              ))}
            </div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-geru">
              Real owner-supplied views from our stays — not stock photos
            </p>
          </div>

          <div className="space-y-6 lg:col-span-6">
            <div className="flex items-start gap-3 border border-gold/60 bg-gold/10 p-5 text-sm text-earth-dark">
              <Wifi className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" />
              <p>
                <strong>Owner-confirmed status at Local Village:</strong> <strong>Wi-Fi is installed</strong> and <strong>power backup is available</strong>. Measured download/upload speeds have not yet been supplied — we do <strong>not</strong> advertise it as high-speed Wi-Fi until speed tests are confirmed.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="border border-forest/15 bg-cream-soft p-4">
                <Building2 className="h-5 w-5 text-gold-deep" />
                <p className="mt-2 font-serif text-xl text-forest">3 Renovated Buildings</p>
                <p className="mt-0.5 text-[11px] text-charcoal/65">4 confirmed bedrooms · 2-BHK & 1-BHK floors</p>
              </div>
              <div className="border border-forest/15 bg-cream-soft p-4">
                <Mountain className="h-5 w-5 text-gold-deep" />
                <p className="mt-2 font-serif text-xl text-forest">Balcony Views</p>
                <p className="mt-0.5 text-[11px] text-charcoal/65">Mountains & river valley</p>
              </div>
            </div>

            <h2 className="font-serif text-3xl text-forest">What Remote Guests Should Confirm On Enquiry</h2>
            <ul className="space-y-2.5 text-sm text-charcoal/80">
              {[
                'Latest measured Wi-Fi speed test & mobile hotspot carrier strength',
                'Exact floor option (2-BHK floor, 1-BHK floor, or quiet individual room)',
                'Custom negotiable long-stay pricing (weekly / monthly)',
                'Seasonal home-cooked Pahadi meal preferences',
                'Weekend road-trips or treks via owner-operated taxis & guides',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() =>
                  openEnquiry({
                    travelStyle: 'wfh-stay',
                    stayRequirement: 'WFH-Only long stay (Local Village)',
                    message: 'Interested in a WFH-Only homestay package — please share current Wi-Fi speed info and custom negotiable pricing.',
                  })
                }
                className="hk-btn-primary"
              >
                Enquire for WFH Stay
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href={buildWhatsAppUrl(
                  'Hello BHULADAJYU! I am interested in a WFH-Only homestay at Local Village. Please share Wi-Fi speed info and customised long-stay pricing.',
                  config.whatsappNumber
                )}
                target="_blank"
                rel="noreferrer"
                className="hk-btn-outline"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp WFH Team
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
