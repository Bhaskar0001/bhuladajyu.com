import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import L from 'leaflet';
import { MapPin, AlertCircle, ArrowUpRight, Compass, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, WHATSAPP_PRESETS } from '../../config/siteConfig.js';
import { useSiteConfig } from '../../context/SiteConfigContext.jsx';

const MAP_FILTERS = [
  { id: 'all', label: 'All', match: () => true },
  { id: 'temples', label: 'Temples', match: (d) => ['temples-religious', 'ancient-heritage-arch'].includes(d.primaryCategory) || (d.experiencePillars || []).includes('religious') },
  { id: 'nature', label: 'Nature', match: (d) => ['forests-wildlife', 'rivers-waterfalls', 'viewpoints'].includes(d.primaryCategory) },
  { id: 'trekking', label: 'Trekking', match: (d) => d.primaryCategory === 'trekking-bugyals' || (d.experiencePillars || []).some((p) => p.includes('trek')) },
  { id: 'villages', label: 'Villages', match: (d) => d.primaryCategory === 'villages-rural' },
  { id: 'heritage', label: 'Heritage', match: (d) => ['ancient-heritage-arch', 'historical-archaeological'].includes(d.primaryCategory) || (d.experiencePillars || []).includes('heritage-culture') },
  { id: 'stays', label: 'Stays', match: (d) => (d.relatedStaySlugs || []).length > 0 || (d.experiencePillars || []).includes('wfh-stay') },
  { id: 'food-culture', label: 'Food & Culture', match: (d) => ['markets-culture', 'food-crafts'].includes(d.primaryCategory) },
];

const PIN_STYLE = {
  'temples-religious': { color: '#C39A55', shape: 'diamond' },
  'ancient-heritage-arch': { color: '#9E7837', shape: 'diamond' },
  'historical-archaeological': { color: '#805D43', shape: 'square' },
  'trekking-bugyals': { color: '#294D3E', shape: 'triangle' },
  'forests-wildlife': { color: '#214E42', shape: 'circle' },
  'rivers-waterfalls': { color: '#2A6F72', shape: 'circle' },
  'villages-rural': { color: '#173B32', shape: 'circle' },
  'viewpoints': { color: '#5E422E', shape: 'circle' },
  'markets-culture': { color: '#7A5438', shape: 'square' },
};

/**
 * Interactive Kumaon & Garhwal Destination Explorer Map.
 * - 8 category filters
 * - Verified public coordinates ONLY (never publishes private home GPS!)
 * - Distinct icons per category
 * - Preview card with photo, verification tier, detail link & WhatsApp trip builder CTA
 */
export default function RegionalMap({ destinations = [] }) {
  const { config } = useSiteConfig();
  const mapElRef = useRef(null);
  const mapRef = useRef(null);
  const markersLayerRef = useRef(null);

  const [activeFilter, setActiveFilter] = useState('all');
  const [selected, setSelected] = useState(null);

  const filterDef = MAP_FILTERS.find((f) => f.id === activeFilter) || MAP_FILTERS[0];
  const filtered = destinations.filter(filterDef.match);

  const pinnedDestinations = filtered.filter(
    (d) =>
      d.mapPinVerified &&
      typeof d.coordinates?.lat === 'number' &&
      typeof d.coordinates?.lng === 'number'
  );
  const unpinnedDestinations = filtered.filter(
    (d) =>
      !d.mapPinVerified ||
      typeof d.coordinates?.lat !== 'number' ||
      typeof d.coordinates?.lng !== 'number'
  );

  useEffect(() => {
    if (!mapElRef.current || mapRef.current) return;

    const map = L.map(mapElRef.current, {
      center: [29.82, 79.35],
      zoom: 9,
      scrollWheelZoom: false,
      zoomControl: true,
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
      maxZoom: 16,
    }).addTo(map);

    markersLayerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!mapRef.current || !markersLayerRef.current) return;
    const layer = markersLayerRef.current;
    layer.clearLayers();

    const bounds = [];

    pinnedDestinations.forEach((dest) => {
      const st = PIN_STYLE[dest.primaryCategory] || { color: dest.isCoreRegion ? '#173B32' : '#805D43', shape: 'circle' };
      const size = dest.isCoreRegion ? 16 : 13;
      const radius = st.shape === 'circle' ? '50%' : '2px';
      const rot = st.shape === 'diamond' ? 'rotate(45deg)' : 'none';

      const markerIcon = L.divIcon({
        className: 'hk-map-pin',
        html: `<div style="
          width:${size}px;
          height:${size}px;
          background:${st.color};
          border:2px solid #F5F0E6;
          border-radius:${radius};
          box-shadow:0 3px 10px rgba(15,40,34,0.45);
          transform:${rot};
        "></div>`,
        iconSize: [18, 18],
        iconAnchor: [9, 9],
      });

      const marker = L.marker([dest.coordinates.lat, dest.coordinates.lng], {
        icon: markerIcon,
      }).addTo(layer);

      marker.bindTooltip(`${dest.name} (${dest.district})`, { direction: 'top', offset: [0, -8] });
      marker.on('click', () => setSelected(dest));

      bounds.push([dest.coordinates.lat, dest.coordinates.lng]);
    });

    if (bounds.length > 0) {
      mapRef.current.fitBounds(bounds, { padding: [36, 36], maxZoom: 11 });
    }
  }, [activeFilter, destinations]);

  const focusDestination = (dest) => {
    setSelected(dest);
    if (
      mapRef.current &&
      dest.mapPinVerified &&
      typeof dest.coordinates?.lat === 'number' &&
      typeof dest.coordinates?.lng === 'number'
    ) {
      mapRef.current.flyTo([dest.coordinates.lat, dest.coordinates.lng], 11, { duration: 0.8 });
    }
  };

  return (
    <div className="border border-forest/15 bg-cream-soft shadow-editorial">
      {/* 8-Category Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-forest/15 bg-cream px-5 py-4">
        <div className="flex flex-wrap gap-2">
          {MAP_FILTERS.map((f) => {
            const count = destinations.filter(f.match).length;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setActiveFilter(f.id)}
                className={`px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors ${
                  activeFilter === f.id
                    ? 'bg-forest text-cream'
                    : 'border border-forest/20 text-forest hover:bg-forest/5'
                }`}
              >
                {f.label} ({count})
              </button>
            );
          })}
        </div>
        <p className="inline-flex items-center gap-1.5 text-[11px] text-charcoal/65">
          <Compass className="h-3.5 w-3.5 text-gold-deep" />
          Public verified pins only · Private home GPS unpublished
        </p>
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="max-h-[500px] overflow-y-auto border-b border-forest/15 lg:col-span-4 lg:border-b-0 lg:border-r">
          <ul className="divide-y divide-forest/10">
            {filtered.map((dest) => {
              const isSelected = selected?.slug === dest.slug;
              return (
                <li key={dest.slug}>
                  <button
                    type="button"
                    onClick={() => focusDestination(dest)}
                    className={`flex w-full items-start justify-between gap-3 px-5 py-3 text-left transition-colors ${
                      isSelected ? 'bg-forest text-cream' : 'hover:bg-cream'
                    }`}
                  >
                    <div>
                      <span className="font-serif text-lg font-medium leading-tight block">
                        {dest.name}
                      </span>
                      <p className={`mt-0.5 text-[10px] uppercase tracking-wider ${isSelected ? 'text-cream/75' : 'text-charcoal/55'}`}>
                        {dest.district} · {dest.isCoreRegion ? 'Core' : 'Extended'}
                      </p>
                    </div>
                    {dest.mapPinVerified ? (
                      <MapPin className={`mt-1 h-4 w-4 shrink-0 ${isSelected ? 'text-gold-light' : 'text-forest/60'}`} />
                    ) : (
                      <span className={`mt-1 shrink-0 px-1.5 py-0.5 text-[9px] font-semibold uppercase ${isSelected ? 'bg-gold text-forest-deep' : 'bg-earth/15 text-earth-dark'}`}>
                        Pending
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="relative lg:col-span-8">
          <div ref={mapElRef} className="h-[420px] w-full lg:h-[500px]" />

          {/* Preview card on selection */}
          {selected && (
            <div className="grid grid-cols-1 gap-4 border-t border-forest/15 bg-cream p-4 sm:grid-cols-12 sm:items-center">
              {selected.heroImage?.url && (
                <div className="sm:col-span-3">
                  <img
                    src={selected.heroImage.url}
                    alt={selected.name}
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
              )}
              <div className={selected.heroImage?.url ? 'sm:col-span-6' : 'sm:col-span-9'}>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-deep">
                    {selected.clusterLabel}
                  </span>
                  {!selected.mapPinVerified && (
                    <span className="inline-flex items-center gap-1 bg-earth/15 px-2 py-0.5 text-[10px] font-semibold text-earth-dark">
                      <AlertCircle className="h-3 w-3" /> Pin pending verification
                    </span>
                  )}
                </div>
                <h4 className="mt-1 font-serif text-2xl text-forest">{selected.name}</h4>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-charcoal/75">
                  {selected.summary}
                </p>
              </div>
              <div className="flex flex-col gap-2 sm:col-span-3">
                <Link to={`/destinations/${selected.slug}`} className="hk-btn-primary w-full justify-center px-3 py-2.5 text-[10px]">
                  Explore
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={buildWhatsAppUrl(WHATSAPP_PRESETS.destination(selected.name), config.whatsappNumber)}
                  target="_blank"
                  rel="noreferrer"
                  className="hk-btn-outline w-full justify-center px-3 py-2 text-[10px]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Plan Trip
                </a>
              </div>
            </div>
          )}
        </div>
      </div>

      {unpinnedDestinations.length > 0 && (
        <div className="border-t border-forest/10 bg-earth/5 px-5 py-3 text-xs text-earth-dark">
          <strong>Pin verification pending:</strong>{' '}
          {unpinnedDestinations.map((d) => d.name).join(', ')} — listed cleanly without fabricated map pins.
        </div>
      )}
    </div>
  );
}
