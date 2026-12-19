import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const NODES = [
  { id: 'marchula', label: 'Marchula', slug: 'marchula', x: 185, y: 315, kind: 'stay', desc: 'Emerald Ramganga valley gateway north of Ramnagar.' },
  { id: 'kotesarai', label: 'Local Village', slug: 'kotesarai', x: 370, y: 262, kind: 'stay', desc: 'Flagship renovated stay (3 buildings, 4 bedrooms, Wi-Fi* & power backup).' },
  { id: 'deghat', label: 'Deghat (Base)', slug: 'deghat', x: 356, y: 210, kind: 'forest', desc: 'Our operating base in western Almora & Prachin Maa Bhagwati Mandir.' },
  { id: 'binsar-pauri', label: 'Binsar Mahadev (Pauri)', slug: 'binsar-mahadev-pauri', x: 438, y: 175, kind: 'forest', desc: 'Pauri Garhwal Shiva temple (~2,480 m) on the Pilsain–Dudhatoli trek.' },
  { id: 'dudhatoli', label: 'Dudhatoli Ridge', slug: 'doodhatoli', x: 556, y: 132, kind: 'trek', desc: 'Dense oak forests, open bugyals & Veer Chandra Singh Garhwali heritage.' },
  { id: 'ranikhet', label: 'Ranikhet', slug: 'ranikhet', x: 560, y: 238, kind: 'stay', desc: 'Historic pine cantonment hill town & transit hub.' },
  { id: 'dwarahat', label: 'Dwarahat', slug: 'dwarahat', x: 645, y: 185, kind: 'temple', desc: 'Ancient Katyuri capital with 55 carved stone temples.' },
  { id: 'adi-badri', label: 'Adi Badri', slug: 'adi-badri', x: 745, y: 132, kind: 'temple', desc: 'Ancient Panch Badri stone temple complex in Chamoli.' },
];

const ROUTES = {
  village: {
    label: 'BHULADAJYU Village Circuit',
    path: 'M 185 315 L 370 262 L 530 232',
    ids: ['marchula', 'kotesarai', 'ranikhet'],
  },
  highland: {
    label: 'Marchula → Binsar → Dudhatoli',
    path: 'M 185 315 Q 290 250 356 210 Q 400 182 438 175 Q 505 190 556 132',
    ids: ['marchula', 'deghat', 'binsar-pauri', 'dudhatoli'],
  },
  heritage: {
    label: 'Dwarahat · Adi Badri Heritage',
    path: 'M 370 262 L 560 238 L 645 185 L 745 132',
    ids: ['kotesarai', 'ranikhet', 'dwarahat', 'adi-badri'],
  },
};

const NODE_COLORS = {
  stay: '#E8A84C',
  forest: '#142B3B',
  temple: '#B8721A',
  water: '#6FA6BD',
  trek: '#2E627A',
};

/**
 * Screenshot 4 inspired illustrated Pahadi schematic route map.
 * Explicitly labelled indicative / not to scale so guests never confuse schematic visuals with GPS lines.
 */
export default function KumaonSchematicMap() {
  const [activeRoute, setActiveRoute] = useState('village');
  const [selected, setSelected] = useState(NODES[1]);

  const route = ROUTES[activeRoute];

  return (
    <section className="pahadi-bg py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-6 text-center">
          <span className="hk-eyebrow">Indicative Route Overview</span>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-forest sm:text-5xl">
            How the Hidden Hills Connect
          </h2>
        </div>

        <div className="overflow-hidden rounded-pahadi-lg border border-sky-900/15 bg-[#E6EFF1] p-4 shadow-editorial sm:p-6">
          {/* Header bar */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-charcoal">
              <span className="h-2.5 w-2.5 rounded-full bg-geru-soft" />
              Active Route: {route.label}
            </div>

            <div className="flex flex-wrap gap-2">
              {Object.entries(ROUTES).map(([key, r]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveRoute(key)}
                  className={`rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-wider transition-colors ${
                    activeRoute === key
                      ? 'border-geru bg-geru text-cream'
                      : 'border-forest/15 bg-cream-soft text-charcoal/75 hover:bg-cream'
                  }`}
                >
                  {key}
                </button>
              ))}
            </div>
          </div>

          {/* Illustrated SVG Canvas */}
          <div className="relative overflow-hidden rounded-2xl border border-forest/10 bg-[#FFFFFF]">
            <svg viewBox="0 0 960 440" className="block h-auto w-full" role="img" aria-label="Illustrated indicative map of Kumaon and Garhwal destinations">
              {/* Soft grid */}
              <defs>
                <pattern id="hkGrid" width="48" height="48" patternUnits="userSpaceOnUse">
                  <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#E2E9EC" strokeWidth="0.6" />
                </pattern>
              </defs>
              <rect width="960" height="440" fill="url(#hkGrid)" />

              {/* Soft mountain wave foothills */}
              <path d="M0 365 Q240 280 480 340 T960 285 L960 440 L0 440 Z" fill="#EAF0F3" />

              {/* Dashed blue Himalayan ridge wave */}
              <path d="M0 155 Q240 95 480 148 T960 120" fill="none" stroke="#6FA6BD" strokeWidth="2" strokeDasharray="6 6" />
              {/* Dashed slate mid-hills wave */}
              <path d="M50 250 Q310 190 540 235 T900 195" fill="none" stroke="#A8C4D1" strokeWidth="1.8" strokeDasharray="5 5" />

              {/* Ramganga valley river curve */}
              <path d="M145 385 Q270 285 370 262 T540 195" fill="none" stroke="#6FA6BD" strokeOpacity="0.65" strokeWidth="8" strokeLinecap="round" />
              <text x="230" y="366" fill="#142B3B" fontSize="13" fontWeight="700" letterSpacing="2">
                RAMGANGA VALLEY
              </text>

              {/* Provisional faint background dotted connectors */}
              <path d="M 185 315 Q 290 250 356 210 Q 400 182 438 175 Q 505 190 556 132" fill="none" stroke="#A7BAC4" strokeWidth="1.8" strokeDasharray="4 5" />
              <path d="M 370 262 L 530 232 L 710 140 M 530 232 L 755 178 M 370 262 L 580 256" fill="none" stroke="#A7BAC4" strokeWidth="1.8" strokeDasharray="4 5" />

              {/* Active highlighted route */}
              <path
                d={route.path}
                fill="none"
                stroke="#E8A84C"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Legend */}
              <g transform="translate(26, 26)">
                <rect width="318" height="36" rx="8" fill="#F3F5F3" stroke="#D3DFE4" />
                <circle cx="20" cy="18" r="5" fill="#E8A84C" />
                <text x="32" y="22" fontSize="11" fill="#202B32" fontWeight="600">Village / Stay</text>
                <circle cx="132" cy="18" r="5" fill="#142B3B" />
                <text x="144" y="22" fontSize="11" fill="#202B32" fontWeight="600">Forest / Trek</text>
                <circle cx="242" cy="18" r="5" fill="#B8721A" />
                <text x="254" y="22" fontSize="11" fill="#202B32" fontWeight="600">Temple</text>
              </g>

              {/* Clickable pins */}
              {NODES.map((n) => {
                const isActive = selected?.id === n.id;
                const onRoute = route.ids.includes(n.id);
                const col = NODE_COLORS[n.kind] || '#8F3424';
                return (
                  <g
                    key={n.id}
                    className="cursor-pointer"
                    onClick={() => setSelected(n)}
                  >
                    {isActive && (
                      <circle cx={n.x} cy={n.y} r="17" fill={col} fillOpacity="0.18" />
                    )}
                    {n.kind === 'trek' ? (
                      <polygon
                        points={`${n.x},${n.y - 9} ${n.x + 8},${n.y + 7} ${n.x - 8},${n.y + 7}`}
                        fill={col}
                        stroke="#FFFBF3"
                        strokeWidth="2"
                      />
                    ) : (
                      <circle
                        cx={n.x}
                        cy={n.y}
                        r={onRoute || isActive ? 8.5 : 6.5}
                        fill={isActive ? col : '#FFFBF3'}
                        stroke={col}
                        strokeWidth="3"
                      />
                    )}
                    <text
                      x={n.x + (n.id === 'deghat' ? -56 : n.id === 'binsar-pauri' ? -60 : 14)}
                      y={n.y + (n.id === 'binsar-pauri' ? -14 : 4)}
                      fontSize="12"
                      fontWeight={isActive ? '700' : '600'}
                      fill={isActive ? '#142B3B' : '#202B32'}
                    >
                      {n.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Interactive footer bar */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-cream-soft px-4 py-3 text-xs">
            <div>
              <p className="font-serif text-lg font-semibold text-forest">{selected?.label}</p>
              <p className="text-charcoal/70">{selected?.desc}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="hidden text-[10px] text-charcoal/50 sm:inline">
                Indicative schematic · Not to scale
              </span>
              {selected?.slug && (
                <Link
                  to={`/destinations/${selected.slug}`}
                  className="inline-flex items-center gap-1 rounded-full bg-forest px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-cream hover:bg-geru"
                >
                  Open Guide
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
