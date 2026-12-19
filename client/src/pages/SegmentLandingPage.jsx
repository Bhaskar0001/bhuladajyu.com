import { ArrowRight, ShieldCheck } from 'lucide-react';
import { useEnquiry } from '../context/EnquiryContext.jsx';
import SeoHead from '../components/common/SeoHead.jsx';
import Breadcrumbs from '../components/common/Breadcrumbs.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import MediaFrame from '../components/common/MediaFrame.jsx';

const SEGMENTS = {
  solo: {
    path: '/solo-travel',
    eyebrow: 'Solo Travel in Rural Uttarakhand',
    title: 'Walk Slowly. Feel Supported. Stay Truly Unhurried.',
    description:
      'Quiet mountain villages can feel intimidating to plan alone. We combine independent freedom with honest local route briefings, verified family stays and human check-ins.',
    image: '/images/experiences/mountain-road.webp',
    points: [
      'Pre-arranged daylight transfers from Ramnagar or Kathgodam',
      'Local contacts & emergency guidance briefed before arrival',
      'Calm reading mornings, forest walks and home-cooked Pahadi dinners',
      'No pressure to join crowded party hostels or forced group schedules',
    ],
    cta: 'Plan a Solo Escape',
    note: 'Solo travel enquiry — please share preferred dates and comfort priorities.',
  },
  women: {
    path: '/women-only-trips',
    eyebrow: 'Women-Only Group Departures',
    title: 'Thoughtful Small-Group Mountain Journeys Built on Transparency.',
    description:
      'Organised as clearly scoped small-group departures with transparent participation policies, vetted host families and practical safety arrangements confirmed before any booking.',
    image: '/images/experiences/village-walk.webp',
    points: [
      'Clear participant guidelines and small, respectful group sizes',
      'Pre-verified local accommodation and daylight-only mountain driving',
      'Direct emergency contact sheet and coordinator support throughout',
      'Cultural walks, local cooking sessions and scenic ridge mornings',
    ],
    cta: 'Register Interest for Next Departure',
    note: 'Women-only group departure enquiry.',
  },
  family: {
    path: '/family-trips',
    eyebrow: 'Family Journeys in Kumaon',
    title: 'Space for Generations to Slow Down Together.',
    description:
      'Skip cramped resort buffets and traffic jams. Give parents comfortable pacing, children real terraced farms and mountain sky, and everyone honest home-style Pahadi food.',
    image: '/images/region/salt-valley.webp',
    points: [
      'Unhurried driving days with frequent tea and viewpoint breaks',
      'Simple, nourishing home-cooked meals tailored for spice preferences',
      'Easy village lanes, temple heritage and calm Ramganga river views',
      'Rooming & accessibility confirmed personally before booking',
    ],
    cta: 'Plan a Family Trip',
    note: 'Family trip enquiry — please note adults, children ages and comfort needs.',
  },
};

export default function SegmentLandingPage({ variant = 'solo' }) {
  const { openEnquiry } = useEnquiry();
  const cfg = SEGMENTS[variant] || SEGMENTS.solo;

  return (
    <>
      <SeoHead title={cfg.eyebrow} description={cfg.description} path={cfg.path} />

      <section className="bg-forest pb-16 pt-32 text-cream sm:pb-20 sm:pt-36">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Breadcrumbs items={[{ label: cfg.eyebrow }]} light />
          <SectionHeading
            eyebrow={cfg.eyebrow}
            title={cfg.title}
            description={cfg.description}
            light
          />
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <MediaFrame
              src={cfg.image}
              alt={cfg.eyebrow}
              aspect="aspect-[16/11]"
              isPlaceholder
              placeholderText="Regional editorial visual"
            />
          </div>
          <div className="space-y-6 lg:col-span-6">
            <h2 className="font-serif text-3xl text-forest">How We Shape These Journeys</h2>
            <ul className="space-y-3 text-sm text-charcoal/80">
              {cfg.points.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
                  {pt}
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => openEnquiry({ travelStyle: variant, message: cfg.note })}
              className="hk-btn-primary"
            >
              {cfg.cta}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
