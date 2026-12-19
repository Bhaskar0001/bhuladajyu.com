import { ArrowRight } from 'lucide-react';
import { useEnquiry } from '../context/EnquiryContext.jsx';
import SeoHead from '../components/common/SeoHead.jsx';
import Breadcrumbs from '../components/common/Breadcrumbs.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import MediaFrame from '../components/common/MediaFrame.jsx';
import HiddenTrailsSection from '../components/sections/HiddenTrailsSection.jsx';

const EXPERIENCES = [
  {
    title: 'Cook With a Local Family',
    desc: 'Join a seasonal Pahadi kitchen session focused on millets, forest greens and slow iron-skillet cooking (arranged with host consent).',
    img: '/images/experiences/village-kitchen.webp',
  },
  {
    title: 'Guided Village Walks',
    desc: 'Walk stone-paved lanes past slate roofs, terraced farms and quiet mountain shrines while learning local history respectfully.',
    img: '/images/experiences/village-walk.webp',
  },
  {
    title: 'Forest & Ridge Road Trips',
    desc: 'Unhurried drives through pine-shaded corridors connecting Marchula, Manila, Sarainkhet, Dotiyal and Local Village.',
    img: '/images/experiences/mountain-road.webp',
  },
  {
    title: 'Highland Nature Walks',
    desc: 'Guided forest exploration around Doodhatoli and neighbouring ridges — subject to weather, fitness check and local permits.',
    img: '/images/treks/binsar-bugyal-panorama.webp',
  },
  {
    title: 'Heritage & Storytelling',
    desc: 'Context-rich visits to Kalinka Mandir, Adi Badri (Chamoli) and Binsar Mahadev (Pauri Garhwal).',
    img: '/images/destinations/adi-badri/cover.webp',
  },
  {
    title: 'Quiet Photography Days',
    desc: 'Golden-hour ridges, misty terraced farms and unhurried valley light — zero staged clichés, respectful of residents’ privacy.',
    img: '/images/region/salt-valley.webp',
  },
];

export default function ExperiencesPage() {
  const { openEnquiry } = useEnquiry();

  return (
    <>
      <SeoHead
        title="Village Experiences & Cultural Immersion — BHULADAJYU"
        description="Authentic Pahadi cooking, guided village walks, forest road trips, heritage storytelling and mountain photography arranged safely with local hosts."
        path="/experiences"
      />

      <section className="bg-forest pb-16 pt-32 text-cream sm:pb-20 sm:pt-36">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Breadcrumbs items={[{ label: 'Experiences' }]} light />
          <SectionHeading
            eyebrow="Hosted by Local Communities"
            title="Real Moments, Arranged Safely & Respectfully"
            description="We only offer experiences that are genuinely available, safe for the season and welcomed by the local families hosting them."
            light
          />
        </div>
      </section>

      <div className="aipan-zigzag" aria-hidden="true" />
      <section className="pahadi-bg py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {EXPERIENCES.map((exp) => (
              <article key={exp.title} className="flex flex-col border border-forest/15 bg-cream-soft">
                <MediaFrame
                  src={exp.img}
                  alt={exp.title}
                  aspect="aspect-[16/10]"
                  isPlaceholder
                  placeholderText="Representative experience visual"
                />
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="font-serif text-2xl text-forest">{exp.title}</h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal/75">{exp.desc}</p>
                  <button
                    type="button"
                    onClick={() => openEnquiry({ message: `Interested in experience: ${exp.title}` })}
                    className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-forest hover:text-gold-deep"
                  >
                    Ask Availability
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <HiddenTrailsSection dark />
    </>
  );
}
