import { ChevronDown, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, WHATSAPP_PRESETS } from '../config/siteConfig.js';
import { useSiteConfig } from '../context/SiteConfigContext.jsx';
import SeoHead from '../components/common/SeoHead.jsx';
import Breadcrumbs from '../components/common/Breadcrumbs.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';

const FAQ_GROUPS = [
  {
    heading: 'Stays & Local Village Flagship Property',
    items: [
      {
        q: 'What is confirmed at the Local Village flagship stay?',
        a: 'Located near Vivekanand Modern School, all three separate buildings have been renovated and are ready to host guests. Four bedrooms are confirmed, with one floor configured as a 2-BHK and another floor as a 1-BHK, balcony views of mountains and the river, Wi-Fi installed, and power backup available. We do not publish unconfirmed guest capacities or bathroom counts.',
      },
      {
        q: 'Are all other listed locations operational homestays?',
        a: 'No. Deghat (near Golna Pul / Ganga Nagar), Dotiyal, Nagchula Khal, Pilsain and Sarainkhet are listed separately with enquiry-based status until exact pins and amenities are verified. Dudhatoli is strictly a regional destination/experience, not a confirmed accommodation property.',
      },
      {
        q: 'Is Wi-Fi at Local Village high-speed?',
        a: 'Wi-Fi is installed and power backup is available, but measured speed test figures have not yet been supplied. We do not advertise it as high-speed Wi-Fi until real measurements are provided.',
      },
    ],
  },
  {
    heading: 'Pricing, Transport & Guides',
    items: [
      {
        q: 'Why are there no fixed package prices on the website?',
        a: 'Every journey is different. Contact us to discuss your travel dates, group size, accommodation and preferred experiences. We will customise the experience and discuss pricing with you — all packages are customised and fully negotiable.',
      },
      {
        q: 'Do you arrange taxis, stays and local guides?',
        a: 'Yes — through our own owner-operated local network supporting taxis and transportation, accommodation, local guides and on-ground travel coordination.',
      },
    ],
  },
  {
    heading: 'Routes, Treks & Honesty Policies',
    items: [
      {
        q: 'Is Binsar Mahadev (Pauri Garhwal) the same as Binsar near Ranikhet?',
        a: 'No. Binsar Mahadev in Pauri Garhwal is in a completely different district near the Dudhatoli forest belt and must never be confused with the Binsar sanctuary/temple area near Ranikhet.',
      },
      {
        q: 'How long is the Pilsain – Binsar Mahadev – Dudhatoli trek?',
        a: 'We keep exact distance, duration and difficulty provisional until our owner-operated starting route from Pilsain is verified. Official Pauri district records cite traditional routes via Thalisain/Peersain and ~12 km from Binsar Mahadev to Dudhatoli, while other tourism itineraries list different figures.',
      },
      {
        q: 'Why are there no reviews displayed yet?',
        a: 'We refuse to fabricate ratings, fake reviews or invented guest videos. Genuine written and video testimonials are published only after owner moderation on our Testimonials page.',
      },
    ],
  },
];

export default function FaqsPage() {
  const { config } = useSiteConfig();

  const cmsFaqs = Array.isArray(config.faqs) && config.faqs.length > 0 ? config.faqs : null;
  const groups = cmsFaqs
    ? Object.values(
        cmsFaqs.reduce((acc, item) => {
          const g = item.group || 'General';
          if (!acc[g]) acc[g] = { heading: g, items: [] };
          acc[g].items.push({ q: item.q, a: item.a });
          return acc;
        }, {})
      )
    : FAQ_GROUPS;

  return (
    <>
      <SeoHead
        title="Frequently Asked Questions — BHULADAJYU"
        description="Honest answers about Local Village flagship stay, customised negotiable pricing, owner-operated transport/guides, Wi-Fi, and the Pilsain–Binsar–Dudhatoli trek."
        path="/faqs"
      />

      <section className="bg-forest pb-16 pt-32 text-cream sm:pb-20 sm:pt-36">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Breadcrumbs items={[{ label: 'FAQs' }]} light />
          <SectionHeading
            eyebrow="Straight Answers"
            title="Frequently Asked Questions"
            description="Everything confirmed, what remains provisional, and how our enquiry-first customised travel planning works."
            light
          />
        </div>
      </section>

      <div className="aipan-zigzag" aria-hidden="true" />
      <section className="pahadi-bg py-16 sm:py-24">
        <div className="mx-auto max-w-4xl space-y-12 px-5 sm:px-8">
          {groups.map((group) => (
            <div key={group.heading}>
              <h2 className="font-serif text-3xl text-forest">{group.heading}</h2>
              <div className="mt-4 divide-y divide-forest/15 border-t border-forest/15">
                {group.items.map((item) => (
                  <details key={item.q} className="group py-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-xl font-medium text-forest">
                      {item.q}
                      <ChevronDown className="h-4 w-4 shrink-0 text-gold-deep transition-transform group-open:rotate-180" />
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed text-charcoal/80">{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          ))}

          <div className="bg-forest p-8 text-center text-cream">
            <h3 className="font-serif text-3xl">Still have a question?</h3>
            <p className="mt-2 text-sm text-cream/80">
              Ask us directly on WhatsApp — real local answers, zero pressure.
            </p>
            <a
              href={buildWhatsAppUrl(WHATSAPP_PRESETS.general, config.whatsappNumber)}
              target="_blank"
              rel="noreferrer"
              className="hk-btn-gold mt-6"
            >
              <MessageCircle className="h-4 w-4" />
              Message +91 79066 81573
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
