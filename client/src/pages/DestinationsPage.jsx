import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Search, MapPin, Compass } from 'lucide-react';
import { fetchDestinations } from '../api/client.js';
import SeoHead from '../components/common/SeoHead.jsx';
import Breadcrumbs from '../components/common/Breadcrumbs.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import MediaFrame from '../components/common/MediaFrame.jsx';
import AmbientVideo from '../components/common/AmbientVideo.jsx';
import VerificationBadge from '../components/common/VerificationBadge.jsx';
import CinematicReveal from '../components/animations/CinematicReveal.jsx';

const CLUSTER_FILTERS = [
  { id: 'all', label: 'All Regions' },
  { id: 'core-salt-deghat', label: 'Off-Beat Villages' },
  { id: 'dwarahat-ranikhet', label: 'Dwarahat & Ranikhet' },
  { id: 'doodhatoli-pauri', label: 'Binsar & Dudhatoli' },
  { id: 'pauri-garhwal', label: 'Pauri Garhwal' },
  { id: 'extended-ramganga', label: 'Marchula & Ramganga' },
  { id: 'gairsain-adi-badri', label: 'Gairsain & Adi Badri' },
  { id: 'garhwal-extension', label: 'Garhwal Extensions' },
];

const PILLAR_FILTERS = [
  { id: 'all', label: 'All Experiences' },
  { id: 'religious', label: 'Religious & Temples' },
  { id: 'religious-trek', label: 'Religious Treks' },
  { id: 'adventure-trek', label: 'Fun & Adventure Treks' },
  { id: 'nature-trek', label: 'Nature & Forest' },
  { id: 'heritage-culture', label: 'Heritage & Culture' },
  { id: 'wfh-stay', label: 'WFH-Only Stays' },
];

export default function DestinationsPage() {
  const [destinations, setDestinations] = useState([]);
  const [cluster, setCluster] = useState('all');
  const [pillar, setPillar] = useState('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    fetchDestinations().then((r) => setDestinations(r.data));
  }, []);

  const visible = destinations.filter((d) => {
    const matchCluster = cluster === 'all' || d.cluster === cluster;
    const matchPillar = pillar === 'all' || (d.experiencePillars || []).includes(pillar);
    const q = query.trim().toLowerCase();
    const aliasBlob = [d.name, d.nameHi, d.alternateSpelling, d.district, d.clusterLabel, d.primaryCategory, ...(d.aliases || [])]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();
    const matchQ = !q || aliasBlob.includes(q) || (d.summary || '').toLowerCase().includes(q);
    return matchCluster && matchPillar && matchQ;
  });

  // Related suggestions based on matched destinations' nearbyRelations
  const relatedSlugs = new Set();
  if (query.trim()) {
    visible.forEach((d) => (d.nearbyRelations || []).forEach((r) => relatedSlugs.add(r.slug)));
  }
  const visibleSlugs = new Set(visible.map((v) => v.slug));
  const relatedSuggestions = query.trim()
    ? destinations.filter((d) => relatedSlugs.has(d.slug) && !visibleSlugs.has(d.slug)).slice(0, 4)
    : [];

  return (
    <>
      <SeoHead
        title="Complete Kumaon & Garhwal Destination Explorer (50 Places)"
        description="Search temples, villages, rivers, heritage sites, trekking destinations and viewpoints across Local Village, Manila, Sarainkhet, Almora, Dwarahat, Ranikhet, Pauri Garhwal, Dudhatoli, Adi Badri & Devprayag."
        path="/destinations"
      />

      <AmbientVideo
        src="/videos/destinations/sunny-valley-road.mp4"
        poster="/images/owner/sunny-river-valley.webp"
        alt="Sunlit Kumaon mountain road and green pine valley"
        priority
        showControls
        className="flex min-h-[68vh] items-end pb-14 pt-36 text-cream sm:min-h-[78vh] sm:pb-20"
        overlayClassName="bg-gradient-to-t from-forest-deep/85 via-forest-deep/18 to-forest-deep/38"
      >
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
          <Breadcrumbs items={[{ label: 'Destinations' }]} light />
          <SectionHeading
            eyebrow="Connected Kumaon & Garhwal Explorer"
            title="50 Destinations. Search by Name, Local Alias or Experience."
            description="Every temple, village, river valley, heritage site and trek connects intelligently to nearby places, stays and customised WhatsApp itineraries."
            light
          />
        </div>
      </AmbientVideo>

      <div className="aipan-zigzag" aria-hidden="true" />
      <section className="pahadi-bg py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          {/* Smart alias search + experience pillar tabs */}
          <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full max-w-xl">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/45" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search temple, village, district or spelling (e.g. Local Village, Peersain, Jageshwar, Taleshwar)..."
                aria-label="Search destinations"
                className="hk-input pl-10"
              />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-earth">
              Showing {visible.length} of {destinations.length} Destinations
            </p>
          </div>

          <div className="mb-4 flex flex-wrap gap-2">
            {PILLAR_FILTERS.map((pf) => (
              <button
                key={pf.id}
                type="button"
                onClick={() => setPillar(pf.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.15em] transition-colors ${
                  pillar === pf.id
                    ? 'bg-gold text-forest-deep'
                    : 'border border-gold/45 bg-gold/5 text-earth-dark hover:bg-gold/15'
                }`}
              >
                <Compass className="h-3 w-3" />
                {pf.label}
              </button>
            ))}
          </div>

          <div className="mb-10 flex flex-wrap gap-2 border-b border-forest/15 pb-6">
            {CLUSTER_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setCluster(f.id)}
                className={`px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors ${
                  cluster === f.id
                    ? 'bg-forest text-cream'
                    : 'border border-forest/20 bg-cream-soft text-forest hover:bg-forest/5'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Related suggestions when searching */}
          {relatedSuggestions.length > 0 && (
            <div className="mb-8 border border-forest/15 bg-cream-soft p-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-deep">
                Related Connected Destinations
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {relatedSuggestions.map((rs) => (
                  <Link
                    key={rs.slug}
                    to={`/destinations/${rs.slug}`}
                    className="border border-forest/20 bg-cream px-3 py-1.5 text-xs font-medium text-forest hover:bg-forest hover:text-cream"
                  >
                    {rs.name} ({rs.district})
                  </Link>
                ))}
              </div>
            </div>
          )}

          {visible.length === 0 ? (
            <div className="border border-forest/15 bg-cream-soft p-12 text-center">
              <p className="font-serif text-2xl text-forest">No matching destinations found.</p>
              <button
                type="button"
                onClick={() => {
                  setCluster('all');
                  setPillar('all');
                  setQuery('');
                }}
                className="hk-btn-outline mt-4"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {visible.map((dest, idx) => (
                <CinematicReveal key={dest.slug} delay={Math.min(idx * 0.02, 0.2)}>
                  <Link
                    to={`/destinations/${dest.slug}`}
                    className="group flex h-full flex-col border border-forest/12 bg-cream-soft transition-shadow duration-500 hover:shadow-editorial"
                  >
                    <MediaFrame
                      src={dest.heroImage?.url}
                      alt={dest.heroImage?.alt || dest.name}
                      aspect="aspect-[16/10]"
                      isPlaceholder={dest.heroImage?.isRepresentativePlaceholder}
                      placeholderText="Representative visual"
                      imgClassName="group-hover:scale-105"
                    />
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-deep">
                          {dest.isCoreRegion ? 'Core Region' : 'Extended Region'}
                        </span>
                        <VerificationBadge
                          status={dest.verificationStatus}
                          label={dest.mapPinVerified ? 'Pin Verified' : 'Pin Pending'}
                        />
                      </div>

                      <h2 className="mt-3 font-serif text-2xl font-medium text-forest">{dest.name}</h2>
                      <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-earth">
                        <MapPin className="h-3.5 w-3.5" />
                        {dest.district}
                      </p>
                      <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-charcoal/75">
                        {dest.summary}
                      </p>

                      <div className="mt-5 flex items-center justify-between border-t border-forest/10 pt-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-forest">
                        <span>Explore Place</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </div>
                    </div>
                  </Link>
                </CinematicReveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
