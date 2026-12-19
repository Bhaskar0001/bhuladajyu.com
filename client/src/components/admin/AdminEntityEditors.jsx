import { useState } from 'react';
import { X, Plus, Trash2, ArrowUp, ArrowDown, Save } from 'lucide-react';

function splitLines(text) {
  return String(text || '')
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean);
}

function joinLines(arr) {
  return Array.isArray(arr) ? arr.join('\n') : '';
}

function ModalShell({ title, subtitle, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-forest-deep/75 p-4 backdrop-blur-sm sm:p-8">
      <div className="my-4 w-full max-w-3xl border border-forest/20 bg-cream-soft shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-forest/15 bg-cream-soft px-6 py-4">
          <div>
            <h3 className="font-serif text-2xl text-forest">{title}</h3>
            {subtitle && <p className="text-xs text-charcoal/60">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-forest/20 p-2 text-forest transition hover:bg-forest hover:text-cream"
            aria-label="Close editor"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

export function DestinationEditorModal({ item, onClose, onSave, saving }) {
  const isEdit = Boolean(item?._id);
  const [form, setForm] = useState({
    name: item?.name || '',
    nameHi: item?.nameHi || '',
    slug: item?.slug || '',
    district: item?.district || 'Almora',
    cluster: item?.cluster || 'core-salt-deghat',
    clusterLabel: item?.clusterLabel || 'Core Off-Beat Kumaon Region',
    primaryCategory: item?.primaryCategory || 'hidden-offbeat',
    tagline: item?.tagline || '',
    summary: item?.summary || '',
    description: item?.description || '',
    bestSeason: item?.bestSeason || 'October to April',
    suggestedDuration: item?.suggestedDuration || 'Day visit / 1 night',
    howToReach: item?.howToReach || '',
    highlightsText: joinLines(item?.highlights),
    heroUrl: item?.heroImage?.url || '',
    heroAlt: item?.heroImage?.alt || '',
    heroCaption: item?.heroImage?.caption || '',
    isRepresentativePlaceholder: Boolean(item?.heroImage?.isRepresentativePlaceholder),
    lat: item?.coordinates?.lat ?? '',
    lng: item?.coordinates?.lng ?? '',
    isCoreRegion: Boolean(item?.isCoreRegion),
    isPublished: item?.isPublished ?? true,
    featured: Boolean(item?.featured),
    sortOrder: item?.sortOrder ?? 100,
    verificationStatus: item?.verificationStatus || 'partial',
  });

  const submit = (e) => {
    e.preventDefault();
    const slug =
      form.slug.trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-') ||
      form.name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-');
    onSave({
      ...(isEdit ? { _id: item._id } : {}),
      name: form.name.trim(),
      nameHi: form.nameHi.trim(),
      slug,
      district: form.district.trim(),
      cluster: form.cluster,
      clusterLabel: form.clusterLabel.trim(),
      primaryCategory: form.primaryCategory,
      tagline: form.tagline.trim(),
      summary: form.summary.trim(),
      description: form.description.trim(),
      bestSeason: form.bestSeason.trim(),
      suggestedDuration: form.suggestedDuration.trim(),
      howToReach: form.howToReach.trim(),
      highlights: splitLines(form.highlightsText),
      heroImage: {
        url: form.heroUrl.trim() || '/images/destinations/deghat/cover.webp',
        alt: form.heroAlt.trim() || form.name.trim(),
        caption: form.heroCaption.trim(),
        credit: item?.heroImage?.credit || 'BHULADAJYU Owner Archive',
        licence: item?.heroImage?.licence || 'Owner Supplied',
        isRepresentativePlaceholder: form.isRepresentativePlaceholder,
      },
      coordinates: {
        lat: form.lat === '' ? null : Number(form.lat),
        lng: form.lng === '' ? null : Number(form.lng),
        source: item?.coordinates?.source || 'Admin entry',
      },
      isCoreRegion: form.isCoreRegion,
      isPublished: form.isPublished,
      featured: form.featured,
      sortOrder: Number(form.sortOrder) || 100,
      verificationStatus: form.verificationStatus,
    });
  };

  return (
    <ModalShell
      title={isEdit ? `Edit Destination · ${item.name}` : 'Add New Destination'}
      subtitle="Changes save directly to MongoDB and reflect across /destinations, cards & search."
      onClose={onClose}
    >
      <form onSubmit={submit} className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="hk-label">Name *</label>
            <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="hk-input" />
          </div>
          <div>
            <label className="hk-label">Hindi Name</label>
            <input value={form.nameHi} onChange={(e) => setForm({ ...form, nameHi: e.target.value })} className="hk-input" />
          </div>
          <div>
            <label className="hk-label">URL Slug (auto if blank)</label>
            <input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} className="hk-input" placeholder="e.g. garjiya-devi" />
          </div>
          <div>
            <label className="hk-label">District *</label>
            <input required value={form.district} onChange={(e) => setForm({ ...form, district: e.target.value })} className="hk-input" />
          </div>
          <div>
            <label className="hk-label">Region Cluster</label>
            <select value={form.cluster} onChange={(e) => setForm({ ...form, cluster: e.target.value })} className="hk-input">
              <option value="core-salt-deghat">Core Off-Beat Kumaon</option>
              <option value="extended-ramganga">Extended Kumaon & Ramganga</option>
              <option value="doodhatoli-pauri">Doodhatoli & Pauri Garhwal</option>
              <option value="gairsain-adi-badri">Gairsain & Adi Badri</option>
              <option value="dwarahat-ranikhet">Dwarahat & Ranikhet</option>
              <option value="garhwal-extension">Garhwal Extension</option>
              <option value="almora-kumaon">Almora Kumaon</option>
              <option value="pauri-garhwal">Pauri Garhwal</option>
              <option value="binsar-dudhatoli-highland">Binsar Dudhatoli Highland</option>
            </select>
          </div>
          <div>
            <label className="hk-label">Category</label>
            <select value={form.primaryCategory} onChange={(e) => setForm({ ...form, primaryCategory: e.target.value })} className="hk-input">
              <option value="temples-religious">Temples & Religious</option>
              <option value="ancient-heritage-arch">Ancient Heritage</option>
              <option value="villages-rural">Villages & Rural</option>
              <option value="viewpoints">Viewpoints</option>
              <option value="forests-wildlife">Forests & Wildlife</option>
              <option value="rivers-waterfalls">Rivers & Waterfalls</option>
              <option value="trekking-bugyals">Trekking & Bugyals</option>
              <option value="markets-culture">Markets & Culture</option>
              <option value="hidden-offbeat">Hidden Off-Beat</option>
            </select>
          </div>
        </div>

        <div>
          <label className="hk-label">Tagline</label>
          <input value={form.tagline} onChange={(e) => setForm({ ...form, tagline: e.target.value })} className="hk-input" />
        </div>
        <div>
          <label className="hk-label">Short Card Summary *</label>
          <textarea required rows={2} value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} className="hk-input" />
        </div>
        <div>
          <label className="hk-label">Full Description</label>
          <textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="hk-input" />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="hk-label">Hero Photo URL *</label>
            <input required value={form.heroUrl} onChange={(e) => setForm({ ...form, heroUrl: e.target.value })} className="hk-input" placeholder="/images/destinations/.../cover.webp or https://..." />
          </div>
          <div>
            <label className="hk-label">Photo Alt Text</label>
            <input value={form.heroAlt} onChange={(e) => setForm({ ...form, heroAlt: e.target.value })} className="hk-input" />
          </div>
        </div>
        {form.heroUrl && (
          <img src={form.heroUrl} alt={form.heroAlt || 'Preview'} className="h-36 w-full border border-forest/15 object-cover" />
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="hk-label">Best Season</label>
            <input value={form.bestSeason} onChange={(e) => setForm({ ...form, bestSeason: e.target.value })} className="hk-input" />
          </div>
          <div>
            <label className="hk-label">Duration</label>
            <input value={form.suggestedDuration} onChange={(e) => setForm({ ...form, suggestedDuration: e.target.value })} className="hk-input" />
          </div>
          <div>
            <label className="hk-label">Sort Order</label>
            <input type="number" value={form.sortOrder} onChange={(e) => setForm({ ...form, sortOrder: e.target.value })} className="hk-input" />
          </div>
        </div>

        <div>
          <label className="hk-label">Highlights (one per line)</label>
          <textarea rows={3} value={form.highlightsText} onChange={(e) => setForm({ ...form, highlightsText: e.target.value })} className="hk-input" />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="hk-label">Latitude</label>
            <input value={form.lat} onChange={(e) => setForm({ ...form, lat: e.target.value })} className="hk-input" placeholder="e.g. 29.8866" />
          </div>
          <div>
            <label className="hk-label">Longitude</label>
            <input value={form.lng} onChange={(e) => setForm({ ...form, lng: e.target.value })} className="hk-input" placeholder="e.g. 79.2077" />
          </div>
        </div>

        <div className="flex flex-wrap gap-5 pt-1 text-xs font-semibold text-forest">
          <label className="flex items-center gap-2"><input type="checkbox" checked={form.isPublished} onChange={(e) => setForm({ ...form, isPublished: e.target.checked })} /> Published</label>
          <label className="flex items-center gap-2"><input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} /> Featured on Home</label>
          <label className="flex items-center gap-2"><input type="checkbox" checked={form.isCoreRegion} onChange={(e) => setForm({ ...form, isCoreRegion: e.target.checked })} /> Core Region</label>
          <label className="flex items-center gap-2"><input type="checkbox" checked={form.isRepresentativePlaceholder} onChange={(e) => setForm({ ...form, isRepresentativePlaceholder: e.target.checked })} /> Show &ldquo;Representative Visual&rdquo; Badge</label>
        </div>

        <div className="flex justify-end gap-3 border-t border-forest/10 pt-4">
          <button type="button" onClick={onClose} className="hk-btn-secondary">Cancel</button>
          <button type="submit" disabled={saving} className="hk-btn-primary">
            <Save className="h-4 w-4" />
            {saving ? 'Saving...' : 'Save Destination'}
          </button>
        </div>
      </form>
    </ModalShell>
  );
}

export function TourEditorModal({ item, onClose, onSave, saving }) {
  const isEdit = Boolean(item?._id);
  const [form, setForm] = useState({
    code: item?.code || '',
    title: item?.title || '',
    titleHi: item?.titleHi || '',
    slug: item?.slug || '',
    subtitle: item?.subtitle || '',
    durationLabel: item?.durationLabel || '3 Days / 2 Nights (Proposed)',
    category: item?.category || 'regional-circuit',
    summary: item?.summary || '',
    overview: item?.overview || '',
    startingGateway: item?.startingGateway || '',
    bestSeason: item?.bestSeason || 'October to April',
    heroUrl: item?.heroImage?.url || '',
    heroAlt: item?.heroImage?.alt || '',
    experiencesText: joinLines(item?.experiencesIncluded),
    isPublished: item?.isPublished ?? true,
    featured: Boolean(item?.featured),
    sortOrder: item?.sortOrder ?? 10,
    stops: Array.isArray(item?.proposedStops) && item.proposedStops.length > 0
      ? item.proposedStops.map((s) => ({ ...s }))
      : [{ order: 1, name: '', dayLabel: 'Stop 1', destinationSlug: '', image: '', notes: '', pinVerified: true }],
  });

  const updateStop = (idx, patch) => {
    setForm((prev) => ({
      ...prev,
      stops: prev.stops.map((s, i) => (i === idx ? { ...s, ...patch } : s)),
    }));
  };

  const moveStop = (idx, dir) => {
    setForm((prev) => {
      const next = [...prev.stops];
      const target = idx + dir;
      if (target < 0 || target >= next.length) return prev;
      [next[idx], next[target]] = [next[target], next[idx]];
      return { ...prev, stops: next.map((s, i) => ({ ...s, order: i + 1 })) };
    });
  };

  const addStop = () => {
    setForm((prev) => ({
      ...prev,
      stops: [
        ...prev.stops,
        { order: prev.stops.length + 1, name: '', dayLabel: `Stop ${prev.stops.length + 1}`, destinationSlug: '', image: '', notes: '', pinVerified: true },
      ],
    }));
  };

  const removeStop = (idx) => {
    setForm((prev) => ({
      ...prev,
      stops: prev.stops.filter((_, i) => i !== idx).map((s, i) => ({ ...s, order: i + 1 })),
    }));
  };

  const submit = (e) => {
    e.preventDefault();
    const slug =
      form.slug.trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-') ||
      form.title.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-');
    onSave({
      ...(isEdit ? { _id: item._id } : {}),
      code: form.code.trim(),
      title: form.title.trim(),
      titleHi: form.titleHi.trim(),
      slug,
      subtitle: form.subtitle.trim(),
      durationLabel: form.durationLabel.trim(),
      category: form.category,
      summary: form.summary.trim(),
      overview: form.overview.trim(),
      startingGateway: form.startingGateway.trim(),
      bestSeason: form.bestSeason.trim(),
      experiencesIncluded: splitLines(form.experiencesText),
      heroImage: {
        url: form.heroUrl.trim() || '/images/experiences/mountain-road.webp',
        alt: form.heroAlt.trim() || form.title.trim(),
        credit: item?.heroImage?.credit || 'BHULADAJYU Archive',
        isRepresentativePlaceholder: false,
      },
      proposedStops: form.stops
        .filter((s) => s.name.trim())
        .map((s, i) => ({
          order: i + 1,
          name: s.name.trim(),
          dayLabel: (s.dayLabel || '').trim(),
          destinationSlug: (s.destinationSlug || '').trim(),
          image: (s.image || '').trim(),
          notes: (s.notes || '').trim(),
          pinVerified: Boolean(s.pinVerified),
        })),
      isPublished: form.isPublished,
      featured: form.featured,
      sortOrder: Number(form.sortOrder) || 10,
    });
  };

  return (
    <ModalShell
      title={isEdit ? `Edit Trip / Circuit · ${item.title}` : 'Add New Trip / Circuit'}
      subtitle="Edit every title, photo, stop order, note and custom stop image shown on /tours."
      onClose={onClose}
    >
      <form onSubmit={submit} className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="hk-label">Code</label>
            <input value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} className="hk-input" placeholder="Circuit B" />
          </div>
          <div className="sm:col-span-2">
            <label className="hk-label">Trip Title *</label>
            <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="hk-input" />
          </div>
          <div>
            <label className="hk-label">Duration Label *</label>
            <input required value={form.durationLabel} onChange={(e) => setForm({ ...form, durationLabel: e.target.value })} className="hk-input" />
          </div>
          <div>
            <label className="hk-label">Category</label>
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="hk-input">
              <option value="regional-circuit">Regional Circuit</option>
              <option value="road-trip">Road Trip</option>
              <option value="river-valley">River Valley</option>
              <option value="heritage">Heritage</option>
              <option value="highland-trek">Highland Trek</option>
              <option value="short-escape">Short Escape</option>
            </select>
          </div>
          <div>
            <label className="hk-label">Sort Order</label>
            <input type="number" value={form.sortOrder} onChange={(e) => setForm({ ...form, sortOrder: e.target.value })} className="hk-input" />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="hk-label">Hindi Title</label>
            <input value={form.titleHi} onChange={(e) => setForm({ ...form, titleHi: e.target.value })} className="hk-input" />
          </div>
          <div>
            <label className="hk-label">URL Slug (auto if blank)</label>
            <input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} className="hk-input" />
          </div>
        </div>

        <div>
          <label className="hk-label">Summary *</label>
          <textarea required rows={2} value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} className="hk-input" />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="hk-label">Hero Photo URL *</label>
            <input required value={form.heroUrl} onChange={(e) => setForm({ ...form, heroUrl: e.target.value })} className="hk-input" />
          </div>
          <div>
            <label className="hk-label">Starting Gateway</label>
            <input value={form.startingGateway} onChange={(e) => setForm({ ...form, startingGateway: e.target.value })} className="hk-input" />
          </div>
        </div>

        {/* Interactive Stops Builder */}
        <div className="space-y-3 border border-forest/15 bg-cream p-4">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-forest">
              Trip Stops ({form.stops.length}) — Reorder, Rename & Set Custom Photos
            </h4>
            <button type="button" onClick={addStop} className="inline-flex items-center gap-1 border border-forest/25 bg-cream-soft px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-forest hover:bg-forest hover:text-cream">
              <Plus className="h-3.5 w-3.5" /> Add Stop
            </button>
          </div>
          <div className="space-y-3">
            {form.stops.map((stop, idx) => (
              <div key={idx} className="space-y-2 border border-forest/10 bg-cream-soft p-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-gold-deep">Stop #{idx + 1}</span>
                  <div className="flex items-center gap-1">
                    <button type="button" onClick={() => moveStop(idx, -1)} disabled={idx === 0} className="border border-forest/15 p-1 text-forest disabled:opacity-30" aria-label="Move up"><ArrowUp className="h-3.5 w-3.5" /></button>
                    <button type="button" onClick={() => moveStop(idx, 1)} disabled={idx === form.stops.length - 1} className="border border-forest/15 p-1 text-forest disabled:opacity-30" aria-label="Move down"><ArrowDown className="h-3.5 w-3.5" /></button>
                    <button type="button" onClick={() => removeStop(idx)} className="border border-red-200 p-1 text-red-700" aria-label="Remove stop"><Trash2 className="h-3.5 w-3.5" /></button>
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  <input placeholder="Stop name *" value={stop.name} onChange={(e) => updateStop(idx, { name: e.target.value })} className="hk-input text-xs" />
                  <input placeholder="Badge (e.g. Sacred Stop)" value={stop.dayLabel} onChange={(e) => updateStop(idx, { dayLabel: e.target.value })} className="hk-input text-xs" />
                  <input placeholder="Destination slug (optional)" value={stop.destinationSlug} onChange={(e) => updateStop(idx, { destinationSlug: e.target.value })} className="hk-input text-xs" />
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <input placeholder="Custom stop photo URL (optional)" value={stop.image || ''} onChange={(e) => updateStop(idx, { image: e.target.value })} className="hk-input text-xs" />
                  <input placeholder="Short stop note" value={stop.notes} onChange={(e) => updateStop(idx, { notes: e.target.value })} className="hk-input text-xs" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <label className="hk-label">Experiences Included (one per line)</label>
          <textarea rows={2} value={form.experiencesText} onChange={(e) => setForm({ ...form, experiencesText: e.target.value })} className="hk-input" />
        </div>

        <div className="flex flex-wrap gap-5 text-xs font-semibold text-forest">
          <label className="flex items-center gap-2"><input type="checkbox" checked={form.isPublished} onChange={(e) => setForm({ ...form, isPublished: e.target.checked })} /> Published</label>
          <label className="flex items-center gap-2"><input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} /> Featured on Home</label>
        </div>

        <div className="flex justify-end gap-3 border-t border-forest/10 pt-4">
          <button type="button" onClick={onClose} className="hk-btn-secondary">Cancel</button>
          <button type="submit" disabled={saving} className="hk-btn-primary">
            <Save className="h-4 w-4" />
            {saving ? 'Saving...' : 'Save Trip / Circuit'}
          </button>
        </div>
      </form>
    </ModalShell>
  );
}

export function StayEditorModal({ item, onClose, onSave, saving }) {
  const isEdit = Boolean(item?._id);
  const [form, setForm] = useState({
    name: item?.name || '',
    nameHi: item?.nameHi || '',
    slug: item?.slug || '',
    locationLabel: item?.locationLabel || '',
    tagline: item?.tagline || '',
    propertyType: item?.propertyType || 'partner-homestay',
    statusLabel: item?.statusLabel || 'Enquire for availability & custom pricing',
    summary: item?.summary || '',
    description: item?.description || '',
    heroUrl: item?.heroImage?.url || '',
    heroAlt: item?.heroImage?.alt || '',
    amenitiesText: joinLines(item?.confirmedAmenities),
    optionsText: joinLines(item?.stayOptions),
    galleryUrlsText: joinLines((item?.gallery || []).map((g) => g.url)),
    workationReady: Boolean(item?.workationReady),
    isPublished: item?.isPublished ?? true,
    featured: Boolean(item?.featured),
    verificationStatus: item?.verificationStatus || 'verified',
  });

  const submit = (e) => {
    e.preventDefault();
    const slug =
      form.slug.trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-') ||
      form.name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-');
    onSave({
      ...(isEdit ? { _id: item._id } : {}),
      name: form.name.trim(),
      nameHi: form.nameHi.trim(),
      slug,
      locationLabel: form.locationLabel.trim(),
      tagline: form.tagline.trim(),
      propertyType: form.propertyType,
      statusLabel: form.statusLabel.trim(),
      summary: form.summary.trim(),
      description: form.description.trim(),
      confirmedAmenities: splitLines(form.amenitiesText),
      stayOptions: splitLines(form.optionsText),
      heroImage: {
        url: form.heroUrl.trim() || '/images/stays/kotesarai-balcony-river.webp',
        alt: form.heroAlt.trim() || form.name.trim(),
        credit: item?.heroImage?.credit || 'BHULADAJYU Owner Archive',
        isRepresentativePlaceholder: false,
      },
      gallery: splitLines(form.galleryUrlsText).map((url, i) => ({
        url,
        alt: `${form.name.trim()} view ${i + 1}`,
        caption: '',
        isRepresentativePlaceholder: false,
      })),
      workationReady: form.workationReady,
      isPublished: form.isPublished,
      featured: form.featured,
      verificationStatus: form.verificationStatus,
    });
  };

  return (
    <ModalShell
      title={isEdit ? `Edit Stay · ${item.name}` : 'Add New Property / Stay'}
      subtitle="Published stays automatically update the Homepage Stay Slider & /stays."
      onClose={onClose}
    >
      <form onSubmit={submit} className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div><label className="hk-label">Property Name *</label><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="hk-input" /></div>
          <div><label className="hk-label">Hindi Name</label><input value={form.nameHi} onChange={(e) => setForm({ ...form, nameHi: e.target.value })} className="hk-input" /></div>
          <div><label className="hk-label">Location Label *</label><input required value={form.locationLabel} onChange={(e) => setForm({ ...form, locationLabel: e.target.value })} className="hk-input" /></div>
          <div><label className="hk-label">URL Slug (auto if blank)</label><input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} className="hk-input" /></div>
          <div><label className="hk-label">Status Label</label><input value={form.statusLabel} onChange={(e) => setForm({ ...form, statusLabel: e.target.value })} className="hk-input" /></div>
          <div>
            <label className="hk-label">Property Type</label>
            <select value={form.propertyType} onChange={(e) => setForm({ ...form, propertyType: e.target.value })} className="hk-input">
              <option value="flagship-family-home">Flagship Family Home</option>
              <option value="partner-homestay">Partner Homestay</option>
              <option value="owner-placeholder">Unpublished Draft</option>
            </select>
          </div>
        </div>
        <div><label className="hk-label">Tagline</label><input value={form.tagline} onChange={(e) => setForm({ ...form, tagline: e.target.value })} className="hk-input" /></div>
        <div><label className="hk-label">Summary *</label><textarea required rows={2} value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} className="hk-input" /></div>
        <div><label className="hk-label">Full Description</label><textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="hk-input" /></div>
        <div><label className="hk-label">Hero Photo URL *</label><input required value={form.heroUrl} onChange={(e) => setForm({ ...form, heroUrl: e.target.value })} className="hk-input" /></div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div><label className="hk-label">Confirmed Amenities (one per line)</label><textarea rows={3} value={form.amenitiesText} onChange={(e) => setForm({ ...form, amenitiesText: e.target.value })} className="hk-input" /></div>
          <div><label className="hk-label">Gallery Photo URLs (one per line)</label><textarea rows={3} value={form.galleryUrlsText} onChange={(e) => setForm({ ...form, galleryUrlsText: e.target.value })} className="hk-input" /></div>
        </div>
        <div><label className="hk-label">Stay Options / Floors (one per line)</label><textarea rows={2} value={form.optionsText} onChange={(e) => setForm({ ...form, optionsText: e.target.value })} className="hk-input" /></div>
        <div className="flex flex-wrap gap-5 text-xs font-semibold text-forest">
          <label className="flex items-center gap-2"><input type="checkbox" checked={form.isPublished} onChange={(e) => setForm({ ...form, isPublished: e.target.checked })} /> Published</label>
          <label className="flex items-center gap-2"><input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} /> Featured</label>
          <label className="flex items-center gap-2"><input type="checkbox" checked={form.workationReady} onChange={(e) => setForm({ ...form, workationReady: e.target.checked })} /> Show in WFH Category</label>
        </div>
        <div className="flex justify-end gap-3 border-t border-forest/10 pt-4">
          <button type="button" onClick={onClose} className="hk-btn-secondary">Cancel</button>
          <button type="submit" disabled={saving} className="hk-btn-primary">
            <Save className="h-4 w-4" />
            {saving ? 'Saving...' : 'Save Property'}
          </button>
        </div>
      </form>
    </ModalShell>
  );
}

export function ArticleEditorModal({ item, onClose, onSave, saving }) {
  const isEdit = Boolean(item?._id);
  const [form, setForm] = useState({
    title: item?.title || '',
    slug: item?.slug || '',
    category: item?.category || 'Guide',
    readTimeLabel: item?.readTimeLabel || '4 min read',
    excerpt: item?.excerpt || '',
    heroUrl: item?.heroImage?.url || '',
    bodyText: (item?.sections || []).map((s) => `${s.heading}\n${s.body}`).join('\n\n'),
    isPublished: item?.isPublished ?? true,
  });

  const submit = (e) => {
    e.preventDefault();
    const slug =
      form.slug.trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-') ||
      form.title.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const sections = form.bodyText
      .split(/\n{2,}/)
      .map((blk) => blk.trim())
      .filter(Boolean)
      .map((blk) => {
        const lines = blk.split('\n');
        return lines.length > 1
          ? { heading: lines[0].trim(), body: lines.slice(1).join(' ').trim() }
          : { heading: '', body: lines[0].trim() };
      });
    onSave({
      ...(isEdit ? { _id: item._id } : {}),
      title: form.title.trim(),
      slug,
      category: form.category.trim(),
      readTimeLabel: form.readTimeLabel.trim(),
      excerpt: form.excerpt.trim(),
      heroImage: {
        url: form.heroUrl.trim() || '/images/destinations/deghat/cover.webp',
        alt: form.title.trim(),
        isRepresentativePlaceholder: false,
      },
      sections,
      isPublished: form.isPublished,
    });
  };

  return (
    <ModalShell
      title={isEdit ? `Edit Guide · ${item.title}` : 'Add Travel Guide Article'}
      subtitle="Published guides appear live on /travel-guide."
      onClose={onClose}
    >
      <form onSubmit={submit} className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div><label className="hk-label">Title *</label><input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="hk-input" /></div>
          <div><label className="hk-label">URL Slug (auto if blank)</label><input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} className="hk-input" /></div>
          <div><label className="hk-label">Category</label><input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="hk-input" /></div>
          <div><label className="hk-label">Read Time</label><input value={form.readTimeLabel} onChange={(e) => setForm({ ...form, readTimeLabel: e.target.value })} className="hk-input" /></div>
        </div>
        <div><label className="hk-label">Excerpt / Summary *</label><textarea required rows={2} value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} className="hk-input" /></div>
        <div><label className="hk-label">Hero Photo URL</label><input value={form.heroUrl} onChange={(e) => setForm({ ...form, heroUrl: e.target.value })} className="hk-input" /></div>
        <div><label className="hk-label">Sections (Heading on first line, text below; blank line between sections)</label><textarea rows={6} value={form.bodyText} onChange={(e) => setForm({ ...form, bodyText: e.target.value })} className="hk-input" /></div>
        <label className="flex items-center gap-2 text-xs font-semibold text-forest">
          <input type="checkbox" checked={form.isPublished} onChange={(e) => setForm({ ...form, isPublished: e.target.checked })} /> Published
        </label>
        <div className="flex justify-end gap-3 border-t border-forest/10 pt-4">
          <button type="button" onClick={onClose} className="hk-btn-secondary">Cancel</button>
          <button type="submit" disabled={saving} className="hk-btn-primary">
            <Save className="h-4 w-4" />
            {saving ? 'Saving...' : 'Save Article'}
          </button>
        </div>
      </form>
    </ModalShell>
  );
}
