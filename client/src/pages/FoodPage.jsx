import { Flame, Sprout, ArrowRight } from 'lucide-react';
import { useEnquiry } from '../context/EnquiryContext.jsx';
import SeoHead from '../components/common/SeoHead.jsx';
import Breadcrumbs from '../components/common/Breadcrumbs.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import MediaFrame from '../components/common/MediaFrame.jsx';
import CinematicReveal from '../components/animations/CinematicReveal.jsx';

const DISHES = [
  { name: 'Bhatt ki Churkani', note: 'Slow-cooked black mountain soybeans in an iron kadhai for deep, earthy richness.', season: 'Seasonal · Autumn/Winter favourite' },
  { name: 'Chainsoo', note: 'Roasted black gram pulse ground coarsely and simmered slowly with hill aromatics.', season: 'Seasonal · Cool mountain evenings' },
  { name: 'Kafuli', note: 'Thick, nourishing green curry prepared from spinach and seasonal leafy greens.', season: 'Winter greens dependent' },
  { name: 'Mandua Roti', note: 'Warm rustic finger-millet flatbread served with ghee and local salt/chutney.', season: 'Staple grain · Seasonal availability' },
  { name: 'Aloo ke Gutke', note: 'Golden hill potatoes tossed with jakhiya tempering and dry red chillies.', season: 'Available across most seasons' },
  { name: 'Jhangora ki Kheer', note: 'Delicately sweetened barnyard millet pudding scented gently for festive meals.', season: 'On request · Harvest/ingredient dependent' },
  { name: 'Sisunak Saag', note: 'Traditional wild stinging-nettle greens cooked carefully into a velvety winter dish.', season: 'Strictly seasonal · Local harvest' },
  { name: 'Bal Mithai', note: 'Iconic Almora regional sweet made with slow-reduced khoya coated in sugar pearls.', season: 'Regional sweet · Market sourcing' },
  { name: 'Singori', note: 'Fragrant khoya sweet wrapped inside aromatic malu leaves from the Kumaon hills.', season: 'Regional sweet · Seasonal freshness' },
];

export default function FoodPage() {
  const { openEnquiry } = useEnquiry();

  return (
    <>
      <SeoHead
        title="Pahadi Rasoi — Authentic Kumaoni Food & Kitchen Experiences"
        description="Discover bhatt ki churkani, chainsoo, kafuli, mandua roti, aloo ke gutke, jhangora ki kheer, sisunak saag, bal mithai and singori across BHULADAJYU."
        path="/food"
      />

      <section className="relative flex min-h-[58vh] items-end bg-forest-deep text-cream">
        <img
          src="/images/food/pahadi-thali.webp"
          alt="Traditional Kumaoni Pahadi thali on brass kansa plate"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/92 via-forest-deep/55 to-forest-deep/30" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-14 pt-32 sm:px-8">
          <Breadcrumbs items={[{ label: 'Pahadi Rasoi' }]} light />
          <span className="hk-eyebrow-light inline-flex items-center gap-1.5">
            <Flame className="h-3.5 w-3.5" /> Taste the Real Mountains
          </span>
          <h1 className="mt-3 max-w-3xl font-serif text-5xl font-medium sm:text-6xl">
            Pahadi Rasoi
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-cream/85 sm:text-base">
            Food shaped by terraced farms, iron cookware, mountain millets and the generosity of village kitchens. Menus are always seasonal and subject to ingredient availability.
          </p>
        </div>
      </section>

      <div className="aipan-zigzag" aria-hidden="true" />
      <section className="pahadi-bg py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Heritage Dishes"
              title="Nine Flavours of the Kumaon Hills"
              description="Only dishes that can actually be prepared cleanly and locally are served on any given trip. Share dietary preferences when you enquire."
            />
            <span className="inline-flex shrink-0 items-center gap-1.5 border border-gold/50 bg-gold/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-earth-dark">
              <Sprout className="h-3.5 w-3.5" /> Seasonal · Availability Dependent
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {DISHES.map((d, idx) => (
              <CinematicReveal key={d.name} delay={Math.min(idx * 0.04, 0.25)}>
                <div className="h-full border border-forest/15 bg-cream-soft p-6">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-deep">
                    {d.season}
                  </span>
                  <h2 className="mt-2 font-serif text-2xl text-forest">{d.name}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/75">{d.note}</p>
                </div>
              </CinematicReveal>
            ))}
          </div>

          <div className="mt-16 grid grid-cols-1 items-center gap-10 border border-forest/15 bg-cream p-7 sm:p-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <MediaFrame
                src="/images/experiences/village-kitchen.webp"
                alt="Traditional clay mud chulha hearth with iron kadhai and copper vessels"
                aspect="aspect-[16/10]"
                isPlaceholder
                placeholderText="Kitchen concept visual"
              />
            </div>
            <div className="lg:col-span-6">
              <h2 className="font-serif text-3xl text-forest sm:text-4xl">
                Cook Alongside a Local Family
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/78">
                When host availability permits, guests can join a calm afternoon cooking session — roasting millets, learning how jakhiya tempering smells over warm oil, and hearing stories tied to mountain harvests.
              </p>
              <button
                type="button"
                onClick={() =>
                  openEnquiry({
                    message: 'Interested in traditional Pahadi Rasoi meals and village cooking experience.',
                  })
                }
                className="hk-btn-primary mt-6"
              >
                Request Food Experience
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
