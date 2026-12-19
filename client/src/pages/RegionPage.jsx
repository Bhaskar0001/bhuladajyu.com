import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { fetchDestinations } from '../api/client.js';
import SeoHead from '../components/common/SeoHead.jsx';
import Breadcrumbs from '../components/common/Breadcrumbs.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import AmbientVideo from '../components/common/AmbientVideo.jsx';

const CLUSTERS = [
  {
    id: 'core-salt-deghat',
    tag: 'Cluster A · Core Region',
    title: 'Western Almora Off-Beat Belt',
    desc: 'Operating from Deghat across distinct hidden villages & ridges: Local Village, Dotiyal, Nagchula Khal, Manila, Sarainkhet, Kalinka Mandir and Kamleshwar Mahadev.',
  },
  {
    id: 'extended-ramganga',
    tag: 'Cluster B · Extended Kumaon Gateway',
    title: 'Ramnagar, Marchula & Ramganga Valley',
    desc: 'Treats Corbett/Ramnagar purely as a gateway into emerald river gorges and forest roads leading upward via Bhatrojkhan.',
  },
  {
    id: 'gairsain-adi-badri',
    tag: 'Cluster C · Extended Heritage (Chamoli)',
    title: 'Gairsain & Adi Badri',
    desc: 'Chamoli district, Garhwal — bridging Kumaon village travel with the ancient carved stone Panch Badri temple complex.',
  },
  {
    id: 'doodhatoli-pauri',
    tag: 'Cluster D · Extended Highlands (Pauri Garhwal)',
    title: 'Doodhatoli, Pilsain & Binsar Mahadev (Pauri)',
    desc: 'Oak forests, bugyal meadows and the deodar Shiva shrine in Pauri Garhwal — completely separate from Binsar near Ranikhet.',
  },
  {
    id: 'garhwal-extension',
    tag: 'Cluster E · Separate Multi-Day Extension',
    title: 'Budh Kedar (Tehri Garhwal)',
    desc: 'Located in the Bal Ganga valley of Tehri Garhwal. Always planned as a separate multi-day journey with dedicated overnights.',
  },
];

export default function RegionPage() {
  const [destinations, setDestinations] = useState([]);

  useEffect(() => {
    fetchDestinations().then((r) => setDestinations(r.data));
  }, []);

  return (
    <>
      <SeoHead
        title="The Region — Off-Beat Kumaon Core & Extended Kumaon–Garhwal Network"
        description="Understand the true geography of BHULADAJYU: clearly distinguishing the operating base in Deghat and surrounding off-beat villages from extended Ramganga, Chamoli and Garhwal circuits."
        path="/region"
      />

      <AmbientVideo
        src="/videos/destinations/monsoon-ridge-drive.mp4"
        poster="/images/owner/misty-terraced-valley.webp"
        alt="Misty green Kumaon hills and winding mountain road"
        priority
        showControls
        className="flex min-h-[72vh] items-end pb-14 pt-36 text-cream sm:min-h-[82vh] sm:pb-20"
        overlayClassName="bg-gradient-to-t from-forest-deep/85 via-forest-deep/20 to-forest-deep/40"
      >
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
          <Breadcrumbs items={[{ label: 'The Region' }]} light />
          <SectionHeading
            eyebrow="Geographic Clarity"
            title="Five Distinct Mountain Clusters. Zero Geographic Shortcuts."
            description="BHULADAJYU never misleads travellers into thinking distant Garhwal pilgrimage sites sit next door to western Almora. Operating from Deghat, here is how our diverse off-beat locations actually connect."
            light
          />
        </div>
      </AmbientVideo>

      <div className="aipan-zigzag" aria-hidden="true" />
      <section className="pahadi-bg py-16 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-12 px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CLUSTERS.map((c) => {
              const items = destinations.filter((d) => d.cluster === c.id);
              return (
                <div key={c.id} className="flex flex-col border border-forest/15 bg-cream-soft p-7">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-deep">
                    {c.tag}
                  </span>
                  <h2 className="mt-2 font-serif text-2xl text-forest">{c.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/75">{c.desc}</p>
                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-forest/10 pt-4">
                    {items.map((d) => (
                      <Link
                        key={d.slug}
                        to={`/destinations/${d.slug}`}
                        className="border border-forest/15 bg-cream px-2.5 py-1 text-[11px] font-medium text-forest hover:bg-forest hover:text-cream"
                      >
                        {d.name}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center">
            <Link to="/tours" className="hk-btn-primary">
              Explore Proposed Circuits Connecting These Clusters
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
