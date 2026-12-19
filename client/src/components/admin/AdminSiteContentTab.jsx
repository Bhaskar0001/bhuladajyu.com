import { Plus, Trash2, Save, Eye, EyeOff } from 'lucide-react';

const SECTION_LABELS = [
  ['showAbout', 'About BHULADAJYU'],
  ['showStays', 'Stays Showcase Slider'],
  ['showCharDham', 'Char Dham Yatra Cards'],
  ['showDestinations', 'Featured Destinations'],
  ['showVideos', 'Watch Kumaon Move (Videos)'],
  ['showCircuits', 'Proposed Circuits'],
  ['showTreks', 'Hidden Trails & Treks'],
  ['showCulture', 'Culture, Food & Shrines'],
  ['showGallery', 'Photo Gallery Strip'],
  ['showTestimonials', 'Guest Testimonials Slider'],
  ['showFaqs', 'FAQs Block'],
];

export default function AdminSiteContentTab({ siteCfg, setSiteCfg, onSave, saving }) {
  if (!siteCfg) return null;

  const hero = siteCfg.hero || {};
  const about = siteCfg.about || {};
  const sections = siteCfg.sections || {};
  const slides = Array.isArray(hero.slides) ? hero.slides : [];
  const charDhamCards = Array.isArray(siteCfg.charDhamCards) ? siteCfg.charDhamCards : [];
  const homeVideos = Array.isArray(siteCfg.homeVideos) ? siteCfg.homeVideos : [];
  const faqs = Array.isArray(siteCfg.faqs) ? siteCfg.faqs : [];

  const updateHero = (patch) => setSiteCfg({ ...siteCfg, hero: { ...hero, ...patch } });
  const updateAbout = (patch) => setSiteCfg({ ...siteCfg, about: { ...about, ...patch } });
  const toggleSection = (key) =>
    setSiteCfg({ ...siteCfg, sections: { ...sections, [key]: sections[key] === false } });

  return (
    <form onSubmit={onSave} className="space-y-8">
      {/* 1. Brand, Contact & Pricing */}
      <div className="space-y-4 border border-forest/15 bg-cream-soft p-6">
        <h3 className="font-serif text-2xl text-forest">Brand, WhatsApp, Email & Social Links</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div><label className="hk-label">Brand Name</label><input value={siteCfg.brandName || ''} onChange={(e) => setSiteCfg({ ...siteCfg, brandName: e.target.value })} className="hk-input" /></div>
          <div><label className="hk-label">Tagline</label><input value={siteCfg.tagline || ''} onChange={(e) => setSiteCfg({ ...siteCfg, tagline: e.target.value })} className="hk-input" /></div>
          <div><label className="hk-label">WhatsApp (digits)</label><input value={siteCfg.whatsappNumber || ''} onChange={(e) => setSiteCfg({ ...siteCfg, whatsappNumber: e.target.value })} className="hk-input" /></div>
          <div><label className="hk-label">Business Email</label><input type="email" value={siteCfg.businessEmail || ''} onChange={(e) => setSiteCfg({ ...siteCfg, businessEmail: e.target.value })} className="hk-input" placeholder="hello@bhuladajyu.com" /></div>
          <div><label className="hk-label">Notification Email (Private)</label><input type="email" value={siteCfg.notificationEmail || ''} onChange={(e) => setSiteCfg({ ...siteCfg, notificationEmail: e.target.value })} className="hk-input" /></div>
          <div><label className="hk-label">Operating Base Label</label><input value={siteCfg.operatingBase || ''} onChange={(e) => setSiteCfg({ ...siteCfg, operatingBase: e.target.value })} className="hk-input" /></div>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div><label className="hk-label">Instagram URL</label><input value={siteCfg.socialLinks?.instagram || ''} onChange={(e) => setSiteCfg({ ...siteCfg, socialLinks: { ...(siteCfg.socialLinks || {}), instagram: e.target.value } })} className="hk-input" placeholder="https://instagram.com/..." /></div>
          <div><label className="hk-label">Facebook URL</label><input value={siteCfg.socialLinks?.facebook || ''} onChange={(e) => setSiteCfg({ ...siteCfg, socialLinks: { ...(siteCfg.socialLinks || {}), facebook: e.target.value } })} className="hk-input" /></div>
          <div><label className="hk-label">YouTube URL</label><input value={siteCfg.socialLinks?.youtube || ''} onChange={(e) => setSiteCfg({ ...siteCfg, socialLinks: { ...(siteCfg.socialLinks || {}), youtube: e.target.value } })} className="hk-input" /></div>
        </div>
        <div>
          <label className="hk-label">Pricing Philosophy Statement</label>
          <textarea rows={2} value={siteCfg.pricingStatement || ''} onChange={(e) => setSiteCfg({ ...siteCfg, pricingStatement: e.target.value })} className="hk-input" />
        </div>
      </div>

      {/* 2. Homepage Section Visibility Switches */}
      <div className="space-y-4 border border-forest/15 bg-cream-soft p-6">
        <h3 className="font-serif text-2xl text-forest">Show / Hide Homepage Sections</h3>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {SECTION_LABELS.map(([key, label]) => {
            const on = sections[key] !== false;
            return (
              <button
                key={key}
                type="button"
                onClick={() => toggleSection(key)}
                className={`flex items-center justify-between border px-3 py-2.5 text-left text-xs font-semibold transition ${
                  on
                    ? 'border-forest bg-forest text-cream'
                    : 'border-forest/20 bg-cream text-charcoal/55'
                }`}
              >
                <span>{label}</span>
                {on ? <Eye className="h-3.5 w-3.5 shrink-0" /> : <EyeOff className="h-3.5 w-3.5 shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Hero Text & Slides */}
      <div className="space-y-4 border border-forest/15 bg-cream-soft p-6">
        <h3 className="font-serif text-2xl text-forest">Homepage Hero Text & Slideshow</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div><label className="hk-label">Top Eyebrow Label</label><input value={hero.eyebrow || ''} onChange={(e) => updateHero({ eyebrow: e.target.value })} className="hk-input" /></div>
          <div><label className="hk-label">Headline</label><input value={hero.headline || ''} onChange={(e) => updateHero({ headline: e.target.value })} className="hk-input" /></div>
          <div><label className="hk-label">Subheading</label><input value={hero.subheading || ''} onChange={(e) => updateHero({ subheading: e.target.value })} className="hk-input" /></div>
          <div><label className="hk-label">Supporting Text</label><input value={hero.supportingText || ''} onChange={(e) => updateHero({ supportingText: e.target.value })} className="hk-input" /></div>
          <div><label className="hk-label">Primary Button Label</label><input value={hero.primaryCtaLabel || ''} onChange={(e) => updateHero({ primaryCtaLabel: e.target.value })} className="hk-input" /></div>
          <div><label className="hk-label">Secondary Button Label</label><input value={hero.secondaryCtaLabel || ''} onChange={(e) => updateHero({ secondaryCtaLabel: e.target.value })} className="hk-input" /></div>
        </div>

        <div className="space-y-2 border-t border-forest/10 pt-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold uppercase tracking-wider text-forest">Custom Hero Slides ({slides.length} — empty keeps default built-in reel)</p>
            <button
              type="button"
              onClick={() =>
                updateHero({
                  slides: [...slides, { type: 'image', src: '', poster: '', label: 'Mountain View', durationMs: 7000, playFull: false }],
                })
              }
              className="inline-flex items-center gap-1 border border-forest/25 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-forest hover:bg-forest hover:text-cream"
            >
              <Plus className="h-3.5 w-3.5" /> Add Slide
            </button>
          </div>
          {slides.map((sl, idx) => (
            <div key={idx} className="grid grid-cols-1 gap-2 border border-forest/10 bg-cream p-3 sm:grid-cols-6">
              <select value={sl.type} onChange={(e) => updateHero({ slides: slides.map((x, i) => (i === idx ? { ...x, type: e.target.value } : x)) })} className="hk-input text-xs">
                <option value="image">Image</option>
                <option value="video">Video</option>
              </select>
              <input placeholder="URL (/images/... or https://...)" value={sl.src} onChange={(e) => updateHero({ slides: slides.map((x, i) => (i === idx ? { ...x, src: e.target.value } : x)) })} className="hk-input text-xs sm:col-span-2" />
              <input placeholder="Caption label" value={sl.label || ''} onChange={(e) => updateHero({ slides: slides.map((x, i) => (i === idx ? { ...x, label: e.target.value } : x)) })} className="hk-input text-xs" />
              <input type="number" placeholder="ms" value={sl.durationMs || 7000} onChange={(e) => updateHero({ slides: slides.map((x, i) => (i === idx ? { ...x, durationMs: Number(e.target.value) || 7000 } : x)) })} className="hk-input text-xs" />
              <button type="button" onClick={() => updateHero({ slides: slides.filter((_, i) => i !== idx) })} className="inline-flex items-center justify-center border border-red-200 px-2 text-red-700 hover:bg-red-50">
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 4. About Section */}
      <div className="space-y-4 border border-forest/15 bg-cream-soft p-6">
        <h3 className="font-serif text-2xl text-forest">About Section (Home Page)</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div><label className="hk-label">Eyebrow</label><input value={about.eyebrow || ''} onChange={(e) => updateAbout({ eyebrow: e.target.value })} className="hk-input" /></div>
          <div><label className="hk-label">Owner Portrait URL</label><input value={about.ownerImage || ''} onChange={(e) => updateAbout({ ownerImage: e.target.value })} className="hk-input" /></div>
        </div>
        <div><label className="hk-label">Heading</label><input value={about.heading || ''} onChange={(e) => updateAbout({ heading: e.target.value })} className="hk-input" /></div>
        <div><label className="hk-label">Body Copy</label><textarea rows={3} value={about.body || ''} onChange={(e) => updateAbout({ body: e.target.value })} className="hk-input" /></div>
      </div>

      {/* 5. Char Dham Cards */}
      <div className="space-y-4 border border-forest/15 bg-cream-soft p-6">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-2xl text-forest">Char Dham Yatra Cards ({charDhamCards.length})</h3>
          <button
            type="button"
            onClick={() =>
              setSiteCfg({
                ...siteCfg,
                charDhamCards: [...charDhamCards, { num: `0${charDhamCards.length + 1}`, title: '', sub: '', desc: '', image: '' }],
              })
            }
            className="inline-flex items-center gap-1 border border-forest/25 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-forest hover:bg-forest hover:text-cream"
          >
            <Plus className="h-3.5 w-3.5" /> Add Card
          </button>
        </div>
        <p className="text-xs text-charcoal/60">Leave empty to show the built-in 4 Char Dham cards (Yamunotri, Gangotri, Kedarnath, Badrinath).</p>
        <div className="space-y-2">
          {charDhamCards.map((c, idx) => (
            <div key={idx} className="grid grid-cols-1 gap-2 border border-forest/10 bg-cream p-3 sm:grid-cols-6">
              <input placeholder="01" value={c.num || ''} onChange={(e) => setSiteCfg({ ...siteCfg, charDhamCards: charDhamCards.map((x, i) => (i === idx ? { ...x, num: e.target.value } : x)) })} className="hk-input text-xs" />
              <input placeholder="Title" value={c.title} onChange={(e) => setSiteCfg({ ...siteCfg, charDhamCards: charDhamCards.map((x, i) => (i === idx ? { ...x, title: e.target.value } : x)) })} className="hk-input text-xs" />
              <input placeholder="Subtitle" value={c.sub || ''} onChange={(e) => setSiteCfg({ ...siteCfg, charDhamCards: charDhamCards.map((x, i) => (i === idx ? { ...x, sub: e.target.value } : x)) })} className="hk-input text-xs" />
              <input placeholder="Description" value={c.desc || ''} onChange={(e) => setSiteCfg({ ...siteCfg, charDhamCards: charDhamCards.map((x, i) => (i === idx ? { ...x, desc: e.target.value } : x)) })} className="hk-input text-xs sm:col-span-2" />
              <button type="button" onClick={() => setSiteCfg({ ...siteCfg, charDhamCards: charDhamCards.filter((_, i) => i !== idx) })} className="inline-flex items-center justify-center border border-red-200 px-2 text-red-700"><Trash2 className="h-3.5 w-3.5" /></button>
            </div>
          ))}
        </div>
      </div>

      {/* 6. Home Videos */}
      <div className="space-y-4 border border-forest/15 bg-cream-soft p-6">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-2xl text-forest">Watch Kumaon Move — Video Cards ({homeVideos.length})</h3>
          <button
            type="button"
            onClick={() =>
              setSiteCfg({
                ...siteCfg,
                homeVideos: [...homeVideos, { id: `vid-${Date.now()}`, title: '', sub: '', src: '', poster: '' }],
              })
            }
            className="inline-flex items-center gap-1 border border-forest/25 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-forest hover:bg-forest hover:text-cream"
          >
            <Plus className="h-3.5 w-3.5" /> Add Video
          </button>
        </div>
        <div className="space-y-2">
          {homeVideos.map((v, idx) => (
            <div key={idx} className="grid grid-cols-1 gap-2 border border-forest/10 bg-cream p-3 sm:grid-cols-5">
              <input placeholder="Title" value={v.title} onChange={(e) => setSiteCfg({ ...siteCfg, homeVideos: homeVideos.map((x, i) => (i === idx ? { ...x, title: e.target.value } : x)) })} className="hk-input text-xs" />
              <input placeholder="Subtitle" value={v.sub || ''} onChange={(e) => setSiteCfg({ ...siteCfg, homeVideos: homeVideos.map((x, i) => (i === idx ? { ...x, sub: e.target.value } : x)) })} className="hk-input text-xs" />
              <input placeholder="MP4 URL" value={v.src} onChange={(e) => setSiteCfg({ ...siteCfg, homeVideos: homeVideos.map((x, i) => (i === idx ? { ...x, src: e.target.value } : x)) })} className="hk-input text-xs" />
              <input placeholder="Poster URL" value={v.poster || ''} onChange={(e) => setSiteCfg({ ...siteCfg, homeVideos: homeVideos.map((x, i) => (i === idx ? { ...x, poster: e.target.value } : x)) })} className="hk-input text-xs" />
              <button type="button" onClick={() => setSiteCfg({ ...siteCfg, homeVideos: homeVideos.filter((_, i) => i !== idx) })} className="inline-flex items-center justify-center border border-red-200 px-2 text-red-700"><Trash2 className="h-3.5 w-3.5" /></button>
            </div>
          ))}
        </div>
      </div>

      {/* 7. FAQs Editor */}
      <div className="space-y-4 border border-forest/15 bg-cream-soft p-6">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-2xl text-forest">Site FAQs ({faqs.length})</h3>
          <button
            type="button"
            onClick={() =>
              setSiteCfg({
                ...siteCfg,
                faqs: [...faqs, { group: 'General', q: '', a: '' }],
              })
            }
            className="inline-flex items-center gap-1 border border-forest/25 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-forest hover:bg-forest hover:text-cream"
          >
            <Plus className="h-3.5 w-3.5" /> Add FAQ
          </button>
        </div>
        <div className="space-y-2">
          {faqs.map((fq, idx) => (
            <div key={idx} className="grid grid-cols-1 gap-2 border border-forest/10 bg-cream p-3 sm:grid-cols-6">
              <input placeholder="Group" value={fq.group || 'General'} onChange={(e) => setSiteCfg({ ...siteCfg, faqs: faqs.map((x, i) => (i === idx ? { ...x, group: e.target.value } : x)) })} className="hk-input text-xs" />
              <input placeholder="Question" value={fq.q} onChange={(e) => setSiteCfg({ ...siteCfg, faqs: faqs.map((x, i) => (i === idx ? { ...x, q: e.target.value } : x)) })} className="hk-input text-xs sm:col-span-2" />
              <input placeholder="Answer" value={fq.a} onChange={(e) => setSiteCfg({ ...siteCfg, faqs: faqs.map((x, i) => (i === idx ? { ...x, a: e.target.value } : x)) })} className="hk-input text-xs sm:col-span-2" />
              <button type="button" onClick={() => setSiteCfg({ ...siteCfg, faqs: faqs.filter((_, i) => i !== idx) })} className="inline-flex items-center justify-center border border-red-200 px-2 text-red-700"><Trash2 className="h-3.5 w-3.5" /></button>
            </div>
          ))}
        </div>
      </div>

      {/* 8. Compliance */}
      <div className="space-y-4 border border-forest/15 bg-cream-soft p-6">
        <h3 className="font-serif text-2xl text-forest">Compliance & Registration (Optional)</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div><label className="hk-label">Tourism Registration</label><input value={siteCfg.compliance?.tourismRegistration || ''} onChange={(e) => setSiteCfg({ ...siteCfg, compliance: { ...(siteCfg.compliance || {}), tourismRegistration: e.target.value } })} className="hk-input" /></div>
          <div><label className="hk-label">Homestay Registration</label><input value={siteCfg.compliance?.homestayRegistration || ''} onChange={(e) => setSiteCfg({ ...siteCfg, compliance: { ...(siteCfg.compliance || {}), homestayRegistration: e.target.value } })} className="hk-input" /></div>
          <div><label className="hk-label">Insurance Info</label><input value={siteCfg.compliance?.insuranceInfo || ''} onChange={(e) => setSiteCfg({ ...siteCfg, compliance: { ...(siteCfg.compliance || {}), insuranceInfo: e.target.value } })} className="hk-input" /></div>
          <div><label className="hk-label">Safety Certification</label><input value={siteCfg.compliance?.safetyCertification || ''} onChange={(e) => setSiteCfg({ ...siteCfg, compliance: { ...(siteCfg.compliance || {}), safetyCertification: e.target.value } })} className="hk-input" /></div>
        </div>
      </div>

      <div className="sticky bottom-4 flex justify-end">
        <button type="submit" disabled={saving} className="hk-btn-primary shadow-xl">
          <Save className="h-4 w-4" />
          {saving ? 'Saving Site Content...' : 'Save All Site Content Live'}
        </button>
      </div>
    </form>
  );
}
