import { useEffect, useState } from 'react';
import {
  Lock,
  LogOut,
  RefreshCw,
  CheckCircle2,
  XCircle,
  Plus,
  Trash2,
  Edit3,
  Video,
  Info,
  Eye,
  EyeOff,
} from 'lucide-react';
import { adminRequest, loginAdmin } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useSiteConfig } from '../context/SiteConfigContext.jsx';
import { getFriendlyErrorMessage } from '../utils/friendlyError.js';
import SeoHead from '../components/common/SeoHead.jsx';
import VerificationBadge from '../components/common/VerificationBadge.jsx';
import AdminSiteContentTab from '../components/admin/AdminSiteContentTab.jsx';
import {
  DestinationEditorModal,
  TourEditorModal,
  StayEditorModal,
  ArticleEditorModal,
} from '../components/admin/AdminEntityEditors.jsx';

const EMPTY_TESTIMONIAL = {
  mediaType: 'written',
  guestName: '',
  guestLocation: '',
  associatedLabel: '',
  travelDateLabel: '',
  rating: 5,
  headline: '',
  comment: '',
  videoUrl: '',
  thumbnailUrl: '',
  guestPhotoUrl: '',
  status: 'pending',
};

const TABS = [
  ['content', 'Site Content & Home'],
  ['destinations', 'Destinations'],
  ['tours', 'Trips & Circuits'],
  ['stays', 'Stays'],
  ['articles', 'Travel Guides'],
  ['testimonials', 'Testimonials'],
  ['enquiries', 'Enquiries'],
  ['media', 'Media Manifest'],
];

export default function AdminPage() {
  const { token, user, checking, login, logout } = useAuth();
  const { refreshConfig } = useSiteConfig();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  const [tab, setTab] = useState('content');
  const [overview, setOverview] = useState(null);
  const [integrations, setIntegrations] = useState({ email: {}, mediaStorage: {} });
  const [enquiries, setEnquiries] = useState([]);
  const [destinations, setDestinations] = useState([]);
  const [tours, setTours] = useState([]);
  const [stays, setStays] = useState([]);
  const [articles, setArticles] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [manifest, setManifest] = useState(null);
  const [siteCfg, setSiteCfg] = useState(null);

  const [apiMsg, setApiMsg] = useState('');
  const [apiErr, setApiErr] = useState('');
  const [saving, setSaving] = useState(false);

  // Entity modal editors: { type: 'destination'|'tour'|'stay'|'article', item: obj|null }
  const [editor, setEditor] = useState(null);
  const [newRev, setNewRev] = useState(EMPTY_TESTIMONIAL);
  const [searchFilter, setSearchFilter] = useState('');

  const flash = (msg, isError = false) => {
    if (isError) {
      setApiErr(msg);
      setApiMsg('');
    } else {
      setApiMsg(msg);
      setApiErr('');
    }
  };

  const loadAll = async (tk) => {
    setApiErr('');
    try {
      const [ov, enq, dst, trs, sts, art, rvs, cfg] = await Promise.all([
        adminRequest('/api/admin/overview', tk),
        adminRequest('/api/admin/enquiries', tk),
        adminRequest('/api/admin/destinations', tk),
        adminRequest('/api/admin/tours', tk),
        adminRequest('/api/admin/stays', tk),
        adminRequest('/api/admin/articles', tk),
        adminRequest('/api/admin/reviews', tk),
        adminRequest('/api/admin/config', tk),
      ]);
      setOverview(ov.data);
      setIntegrations(ov.integrations || cfg.integrations || {});
      setEnquiries(enq.data || []);
      setDestinations(dst.data || []);
      setTours(trs.data || []);
      setStays(sts.data || []);
      setArticles(art.data || []);
      setReviews(rvs.data || []);
      setSiteCfg(cfg.data);
    } catch (err) {
      flash(getFriendlyErrorMessage(err), true);
    }
    fetch('/asset-manifest.json')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d && setManifest(d))
      .catch(() => {});
  };

  useEffect(() => {
    if (token && user) loadAll(token);
  }, [token, user]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    if (!email.trim() || !password) {
      setAuthError('Please enter both your admin email and password.');
      return;
    }
    try {
      const data = await loginAdmin(email.trim(), password);
      login(data.token, data.user);
    } catch (err) {
      setAuthError(getFriendlyErrorMessage(err, 'login'));
    }
  };

  // Generic Save (Create / Update) for Destination, Tour, Stay, Article
  const saveEntity = async (resource, payload, label) => {
    setSaving(true);
    try {
      const isEdit = Boolean(payload._id);
      const body = { ...payload };
      delete body._id;
      if (isEdit) {
        await adminRequest(`/api/admin/${resource}/${payload._id}`, token, {
          method: 'PUT',
          body: JSON.stringify(body),
        });
      } else {
        await adminRequest(`/api/admin/${resource}`, token, {
          method: 'POST',
          body: JSON.stringify(body),
        });
      }
      setEditor(null);
      flash(`${label} ${isEdit ? 'updated' : 'created'} successfully! Changes are now live.`);
      await loadAll(token);
    } catch (err) {
      flash(getFriendlyErrorMessage(err), true);
    } finally {
      setSaving(false);
    }
  };

  const togglePublish = async (resource, item) => {
    try {
      await adminRequest(`/api/admin/${resource}/${item._id}`, token, {
        method: 'PUT',
        body: JSON.stringify({ isPublished: !item.isPublished }),
      });
      flash(`${item.name || item.title} is now ${!item.isPublished ? 'published' : 'hidden (draft)'}.`);
      await loadAll(token);
    } catch (err) {
      flash(getFriendlyErrorMessage(err), true);
    }
  };

  const deleteEntity = async (resource, item, label) => {
    const title = item.name || item.title || label;
    if (!window.confirm(`Permanently delete "${title}"? This cannot be undone.`)) return;
    try {
      await adminRequest(`/api/admin/${resource}/${item._id}`, token, { method: 'DELETE' });
      flash(`${label} "${title}" deleted.`);
      await loadAll(token);
    } catch (err) {
      flash(getFriendlyErrorMessage(err), true);
    }
  };

  const saveConfig = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await adminRequest('/api/admin/config', token, {
        method: 'PUT',
        body: JSON.stringify(siteCfg),
      });
      await refreshConfig();
      flash('All site content, hero, cards, toggles & settings saved live!');
    } catch (err) {
      flash(getFriendlyErrorMessage(err), true);
    } finally {
      setSaving(false);
    }
  };

  const updateEnquiryStatus = async (id, status) => {
    try {
      await adminRequest(`/api/admin/enquiries/${id}`, token, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      });
      flash(`Enquiry status updated to "${status}".`);
      await loadAll(token);
    } catch (err) {
      flash(getFriendlyErrorMessage(err), true);
    }
  };

  const handleAddTestimonial = async (e) => {
    e.preventDefault();
    try {
      await adminRequest('/api/admin/reviews', token, {
        method: 'POST',
        body: JSON.stringify({ ...newRev, rating: Number(newRev.rating) }),
      });
      setNewRev(EMPTY_TESTIMONIAL);
      flash('Testimonial saved.');
      await loadAll(token);
    } catch (err) {
      flash(getFriendlyErrorMessage(err), true);
    }
  };

  const moderateReview = async (id, status) => {
    try {
      await adminRequest(`/api/admin/reviews/${id}`, token, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      });
      flash(`Testimonial marked as ${status}.`);
      await loadAll(token);
    } catch (err) {
      flash(getFriendlyErrorMessage(err), true);
    }
  };

  const q = searchFilter.trim().toLowerCase();

  if (checking) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center pt-24 text-sm text-forest">
        Verifying admin session...
      </div>
    );
  }

  if (!token || !user) {
    return (
      <>
        <SeoHead title="Owner Admin Login" path="/admin" />
        <section className="mx-auto flex min-h-[85vh] max-w-md items-center px-5 py-32">
          <div className="w-full border border-forest/15 bg-cream-soft p-8 shadow-editorial">
            <div className="inline-flex h-11 w-11 items-center justify-center bg-forest text-cream">
              <Lock className="h-5 w-5" />
            </div>
            <h1 className="mt-5 font-serif text-3xl text-forest">Owner Console</h1>
            <p className="mt-1 text-xs leading-relaxed text-charcoal/70">
              Full site CMS for homepage sections, hero slides, destinations, trips, stays, guides, testimonials, enquiries, and settings.
            </p>
            {authError && (
              <div className="mt-4 border border-earth/50 bg-earth/10 p-3 text-xs text-earth-dark">
                {authError}
              </div>
            )}
            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label className="hk-label">Admin Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="hk-input"
                  placeholder="admin@bhuladajyu.in"
                />
              </div>
              <div>
                <label className="hk-label">Password</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="hk-input"
                />
              </div>
              <button type="submit" className="hk-btn-primary w-full justify-center">
                Sign In Securely
              </button>
            </form>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <SeoHead title="Owner Console · BHULADAJYU" path="/admin" />
      <section className="mx-auto max-w-7xl px-5 pb-24 pt-28 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-forest/15 pb-6">
          <div>
            <p className="hk-eyebrow">Signed in as {user.email} ({user.role})</p>
            <h1 className="mt-1 font-serif text-4xl text-forest">BHULADAJYU Site Controller</h1>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => loadAll(token)} className="hk-btn-outline">
              <RefreshCw className="h-3.5 w-3.5" /> Refresh
            </button>
            <button type="button" onClick={logout} className="hk-btn-primary">
              <LogOut className="h-3.5 w-3.5" /> Sign Out
            </button>
          </div>
        </div>

        {/* Integration status banners */}
        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="flex items-start gap-2 border border-gold/40 bg-gold/10 p-3 text-[11px] text-earth-dark">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <span>
              <strong>Email provider:</strong>{' '}
              {integrations?.email?.configured ? `Configured (${integrations.email.provider})` : 'Pending setup — configure SMTP_* or RESEND_API_KEY in server/.env'}
            </span>
          </div>
          <div className="flex items-start gap-2 border border-gold/40 bg-gold/10 p-3 text-[11px] text-earth-dark">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <span>
              <strong>Media upload storage:</strong>{' '}
              {integrations?.mediaStorage?.configured ? `Configured (${integrations.mediaStorage.provider})` : 'Paste any local /images/... or verified HTTPS URL directly'}
            </span>
          </div>
        </div>

        {apiMsg && (
          <div className="mt-4 border border-forest/30 bg-forest/10 p-3 text-xs font-medium text-forest">
            {apiMsg}
          </div>
        )}
        {apiErr && (
          <div className="mt-4 border border-red-300 bg-red-50 p-3 text-xs font-medium text-red-800">
            {apiErr}
          </div>
        )}

        {overview && (
          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {[
              ['Destinations', overview.destinations],
              ['Trips', overview.tours],
              ['Stays', overview.stays],
              ['Guides', overview.articles || 0],
              ['Enquiries', overview.enquiries],
              ['New Leads', overview.newEnquiries],
              ['Pending Reviews', overview.pendingReviews],
            ].map(([label, val]) => (
              <div key={label} className="border border-forest/15 bg-cream-soft p-3.5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-earth">{label}</p>
                <p className="mt-1 font-serif text-2xl text-forest">{val}</p>
              </div>
            ))}
          </div>
        )}

        <div className="mt-8 flex flex-wrap gap-2 border-b border-forest/15 pb-4">
          {TABS.map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                setTab(key);
                setSearchFilter('');
              }}
              className={`px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.15em] transition ${
                tab === key ? 'bg-forest text-cream' : 'border border-forest/20 text-forest hover:bg-forest/5'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mt-6">
          {/* 1. SITE CONTENT & HOME */}
          {tab === 'content' && (
            <AdminSiteContentTab
              siteCfg={siteCfg}
              setSiteCfg={setSiteCfg}
              onSave={saveConfig}
              saving={saving}
            />
          )}

          {/* 2. DESTINATIONS CRUD */}
          {tab === 'destinations' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <input
                  value={searchFilter}
                  onChange={(e) => setSearchFilter(e.target.value)}
                  placeholder="Search destinations..."
                  className="hk-input max-w-xs text-xs"
                />
                <button
                  type="button"
                  onClick={() => setEditor({ type: 'destination', item: null })}
                  className="hk-btn-primary"
                >
                  <Plus className="h-4 w-4" /> Add Destination
                </button>
              </div>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                {destinations
                  .filter((d) => !q || `${d.name} ${d.district} ${d.slug}`.toLowerCase().includes(q))
                  .map((d) => (
                    <div key={d._id} className="flex flex-col border border-forest/15 bg-cream-soft">
                      <img
                        src={d.heroImage?.url || '/images/destinations/deghat/cover.webp'}
                        alt={d.name}
                        className="h-36 w-full object-cover"
                      />
                      <div className="flex flex-1 flex-col p-4">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-serif text-lg text-forest">{d.name}</h3>
                            <p className="text-[11px] text-charcoal/60">{d.district} · {d.slug}</p>
                          </div>
                          <span className={`px-2 py-0.5 text-[10px] font-bold uppercase ${d.isPublished ? 'bg-forest/10 text-forest' : 'bg-earth/15 text-earth-dark'}`}>
                            {d.isPublished ? 'Live' : 'Draft'}
                          </span>
                        </div>
                        <p className="mt-2 line-clamp-2 text-xs text-charcoal/70">{d.summary}</p>
                        <div className="mt-auto flex flex-wrap gap-2 pt-4">
                          <button type="button" onClick={() => setEditor({ type: 'destination', item: d })} className="inline-flex items-center gap-1 border border-forest/25 px-2.5 py-1.5 text-[11px] font-semibold text-forest hover:bg-forest hover:text-cream">
                            <Edit3 className="h-3 w-3" /> Edit
                          </button>
                          <button type="button" onClick={() => togglePublish('destinations', d)} className="inline-flex items-center gap-1 border border-forest/20 px-2.5 py-1.5 text-[11px] font-semibold text-forest hover:bg-forest/5">
                            {d.isPublished ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                            {d.isPublished ? 'Hide' : 'Publish'}
                          </button>
                          <button type="button" onClick={() => deleteEntity('destinations', d, 'Destination')} className="ml-auto inline-flex items-center gap-1 border border-red-200 px-2.5 py-1.5 text-[11px] font-semibold text-red-700 hover:bg-red-50">
                            <Trash2 className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* 3. TRIPS & CIRCUITS CRUD */}
          {tab === 'tours' && (
            <div className="space-y-4">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setEditor({ type: 'tour', item: null })}
                  className="hk-btn-primary"
                >
                  <Plus className="h-4 w-4" /> Add Trip / Circuit
                </button>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {tours.map((tr) => (
                  <div key={tr._id} className="flex flex-col border border-forest/15 bg-cream-soft">
                    <img
                      src={tr.heroImage?.url || '/images/experiences/mountain-road.webp'}
                      alt={tr.title}
                      className="h-40 w-full object-cover"
                    />
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-wider text-gold-deep">{tr.code || tr.category} · {tr.durationLabel}</p>
                          <h3 className="font-serif text-xl text-forest">{tr.title}</h3>
                        </div>
                        <span className={`px-2 py-0.5 text-[10px] font-bold uppercase ${tr.isPublished ? 'bg-forest/10 text-forest' : 'bg-earth/15 text-earth-dark'}`}>
                          {tr.isPublished ? 'Live' : 'Draft'}
                        </span>
                      </div>
                      <p className="mt-2 line-clamp-2 text-xs text-charcoal/70">{tr.summary}</p>
                      <p className="mt-2 text-[11px] font-medium text-forest/80">
                        {(tr.proposedStops || []).length} stops: {(tr.proposedStops || []).map((s) => s.name).join(' → ')}
                      </p>
                      <div className="mt-auto flex flex-wrap gap-2 pt-4">
                        <button type="button" onClick={() => setEditor({ type: 'tour', item: tr })} className="inline-flex items-center gap-1 border border-forest/25 px-3 py-1.5 text-[11px] font-semibold text-forest hover:bg-forest hover:text-cream">
                          <Edit3 className="h-3 w-3" /> Edit Trip & Stops
                        </button>
                        <button type="button" onClick={() => togglePublish('tours', tr)} className="inline-flex items-center gap-1 border border-forest/20 px-3 py-1.5 text-[11px] font-semibold text-forest hover:bg-forest/5">
                          {tr.isPublished ? 'Hide' : 'Publish'}
                        </button>
                        <button type="button" onClick={() => deleteEntity('tours', tr, 'Trip')} className="ml-auto inline-flex items-center gap-1 border border-red-200 px-3 py-1.5 text-[11px] font-semibold text-red-700 hover:bg-red-50">
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. STAYS CRUD */}
          {tab === 'stays' && (
            <div className="space-y-4">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setEditor({ type: 'stay', item: null })}
                  className="hk-btn-primary"
                >
                  <Plus className="h-4 w-4" /> Add Property / Stay
                </button>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {stays.map((st) => (
                  <div key={st._id} className="flex flex-col border border-forest/15 bg-cream-soft">
                    <img
                      src={st.heroImage?.url || '/images/stays/kotesarai-balcony-river.webp'}
                      alt={st.name}
                      className="h-40 w-full object-cover"
                    />
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-serif text-xl text-forest">{st.name}</h3>
                          <p className="text-[11px] text-charcoal/65">{st.locationLabel}</p>
                        </div>
                        <VerificationBadge status={st.verificationStatus} />
                      </div>
                      <p className="mt-2 line-clamp-2 text-xs text-charcoal/70">{st.summary}</p>
                      <div className="mt-auto flex flex-wrap gap-2 pt-4">
                        <button type="button" onClick={() => setEditor({ type: 'stay', item: st })} className="inline-flex items-center gap-1 border border-forest/25 px-3 py-1.5 text-[11px] font-semibold text-forest hover:bg-forest hover:text-cream">
                          <Edit3 className="h-3 w-3" /> Edit Stay
                        </button>
                        <button type="button" onClick={() => togglePublish('stays', st)} className="inline-flex items-center gap-1 border border-forest/20 px-3 py-1.5 text-[11px] font-semibold text-forest hover:bg-forest/5">
                          {st.isPublished ? 'Hide' : 'Publish'}
                        </button>
                        <button type="button" onClick={() => deleteEntity('stays', st, 'Stay')} className="ml-auto inline-flex items-center gap-1 border border-red-200 px-3 py-1.5 text-[11px] font-semibold text-red-700 hover:bg-red-50">
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 5. TRAVEL GUIDES / ARTICLES CRUD */}
          {tab === 'articles' && (
            <div className="space-y-4">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setEditor({ type: 'article', item: null })}
                  className="hk-btn-primary"
                >
                  <Plus className="h-4 w-4" /> Add Travel Guide
                </button>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {articles.map((a) => (
                  <div key={a._id} className="flex flex-col border border-forest/15 bg-cream-soft p-5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-gold-deep">{a.category} · {a.readTimeLabel}</p>
                        <h3 className="font-serif text-xl text-forest">{a.title}</h3>
                      </div>
                      <span className={`px-2 py-0.5 text-[10px] font-bold uppercase ${a.isPublished ? 'bg-forest/10 text-forest' : 'bg-earth/15 text-earth-dark'}`}>
                        {a.isPublished ? 'Live' : 'Draft'}
                      </span>
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs text-charcoal/70">{a.excerpt}</p>
                    <div className="mt-auto flex flex-wrap gap-2 pt-4">
                      <button type="button" onClick={() => setEditor({ type: 'article', item: a })} className="inline-flex items-center gap-1 border border-forest/25 px-3 py-1.5 text-[11px] font-semibold text-forest hover:bg-forest hover:text-cream">
                        <Edit3 className="h-3 w-3" /> Edit Guide
                      </button>
                      <button type="button" onClick={() => togglePublish('articles', a)} className="inline-flex items-center gap-1 border border-forest/20 px-3 py-1.5 text-[11px] font-semibold text-forest hover:bg-forest/5">
                        {a.isPublished ? 'Hide' : 'Publish'}
                      </button>
                      <button type="button" onClick={() => deleteEntity('articles', a, 'Guide')} className="ml-auto inline-flex items-center gap-1 border border-red-200 px-3 py-1.5 text-[11px] font-semibold text-red-700 hover:bg-red-50">
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 6. TESTIMONIALS */}
          {tab === 'testimonials' && (
            <div className="space-y-8">
              <form onSubmit={handleAddTestimonial} className="border border-forest/15 bg-cream-soft p-6">
                <h2 className="inline-flex items-center gap-2 font-serif text-2xl text-forest">
                  <Plus className="h-5 w-5 text-gold-deep" /> Add Written or Video Testimonial
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className="hk-label">Type</label>
                    <select value={newRev.mediaType} onChange={(e) => setNewRev({ ...newRev, mediaType: e.target.value })} className="hk-input">
                      <option value="written">Written Review</option>
                      <option value="video">Video Testimonial</option>
                    </select>
                  </div>
                  <div><label className="hk-label">Guest Name *</label><input required value={newRev.guestName} onChange={(e) => setNewRev({ ...newRev, guestName: e.target.value })} className="hk-input" /></div>
                  <div><label className="hk-label">City / Origin</label><input value={newRev.guestLocation} onChange={(e) => setNewRev({ ...newRev, guestLocation: e.target.value })} className="hk-input" /></div>
                  <div><label className="hk-label">Associated Stay / Circuit</label><input value={newRev.associatedLabel} onChange={(e) => setNewRev({ ...newRev, associatedLabel: e.target.value })} className="hk-input" /></div>
                  <div><label className="hk-label">Visit Date Label</label><input value={newRev.travelDateLabel} onChange={(e) => setNewRev({ ...newRev, travelDateLabel: e.target.value })} className="hk-input" placeholder="e.g. Nov 2026" /></div>
                  <div>
                    <label className="hk-label">Status</label>
                    <select value={newRev.status} onChange={(e) => setNewRev({ ...newRev, status: e.target.value })} className="hk-input">
                      <option value="pending">Pending</option>
                      <option value="approved">Published</option>
                      <option value="rejected">Hidden</option>
                    </select>
                  </div>
                </div>
                {newRev.mediaType === 'video' && (
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div><label className="hk-label">Video URL</label><input value={newRev.videoUrl} onChange={(e) => setNewRev({ ...newRev, videoUrl: e.target.value })} className="hk-input" /></div>
                    <div><label className="hk-label">Thumbnail URL</label><input value={newRev.thumbnailUrl} onChange={(e) => setNewRev({ ...newRev, thumbnailUrl: e.target.value })} className="hk-input" /></div>
                  </div>
                )}
                <div className="mt-4">
                  <label className="hk-label">Review Text *</label>
                  <textarea required rows={3} value={newRev.comment} onChange={(e) => setNewRev({ ...newRev, comment: e.target.value })} className="hk-input" />
                </div>
                <button type="submit" className="hk-btn-primary mt-4">Save Testimonial</button>
              </form>

              <div className="space-y-3">
                {reviews.map((r) => (
                  <div key={r._id} className="flex flex-wrap items-start justify-between gap-4 border border-forest/15 bg-cream-soft p-5">
                    <div className="max-w-2xl">
                      <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest">
                        {r.mediaType === 'video' && <Video className="h-3.5 w-3.5 text-gold-deep" />}
                        {r.guestName} · {r.status}
                      </p>
                      <p className="mt-1 text-xs text-charcoal/80">{r.comment}</p>
                    </div>
                    <div className="flex gap-2">
                      <button type="button" onClick={() => moderateReview(r._id, 'approved')} className="inline-flex items-center gap-1 border border-forest/25 px-3 py-1.5 text-[11px] font-semibold text-forest hover:bg-forest hover:text-cream">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Publish
                      </button>
                      <button type="button" onClick={() => moderateReview(r._id, 'rejected')} className="inline-flex items-center gap-1 border border-earth/30 px-3 py-1.5 text-[11px] font-semibold text-earth-dark">
                        <XCircle className="h-3.5 w-3.5" /> Hide
                      </button>
                      <button type="button" onClick={() => deleteEntity('reviews', r, 'Testimonial')} className="inline-flex items-center gap-1 border border-red-200 px-3 py-1.5 text-[11px] font-semibold text-red-700">
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
                {reviews.length === 0 && (
                  <p className="border border-dashed border-forest/25 p-8 text-center text-xs text-charcoal/60">
                    Zero testimonials yet — add genuine guest reviews or video stories above.
                  </p>
                )}
              </div>
            </div>
          )}

          {/* 7. ENQUIRIES */}
          {tab === 'enquiries' && (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] border border-forest/15 bg-cream-soft text-left text-xs">
                <thead className="bg-forest text-cream">
                  <tr>
                    <th className="p-3">Ref</th>
                    <th className="p-3">Guest</th>
                    <th className="p-3">Trip / Stay / Trek</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-forest/10">
                  {enquiries.map((e) => (
                    <tr key={e._id}>
                      <td className="p-3 font-mono font-semibold text-forest">{e.referenceId}</td>
                      <td className="p-3">
                        <p className="font-semibold">{e.guestName}</p>
                        <p className="text-charcoal/65">{e.phone}{e.email ? ` · ${e.email}` : ''}</p>
                      </td>
                      <td className="p-3">
                        <p>{[e.selectedPackage, e.selectedDestination, e.stayRequirement, e.trekRequirement].filter(Boolean).join(' · ') || e.type}</p>
                        <p className="text-charcoal/65">{e.message}</p>
                      </td>
                      <td className="p-3">
                        <select value={e.status} onChange={(ev) => updateEnquiryStatus(e._id, ev.target.value)} className="border border-forest/20 bg-cream px-2 py-1 text-xs">
                          {['new', 'contacted', 'quoting', 'confirmed', 'closed'].map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                  {enquiries.length === 0 && (
                    <tr><td colSpan={4} className="p-6 text-center text-charcoal/60">No enquiries submitted yet.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {/* 8. MEDIA MANIFEST */}
          {tab === 'media' && manifest && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {(manifest.assets || []).map((a) => (
                <div key={a.localPath} className="border border-forest/15 bg-cream-soft p-3 text-xs">
                  {a.format?.startsWith('image/') && (
                    <img src={a.localPath} alt={a.altText || a.filename} className="mb-2 h-32 w-full object-cover" />
                  )}
                  <p className="truncate font-mono text-[10px] font-semibold text-forest">{a.localPath}</p>
                  <p className="mt-1 text-charcoal/70">{a.destinationDepicted}</p>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(a.localPath);
                      flash(`Copied path: ${a.localPath}`);
                    }}
                    className="mt-2 border border-forest/20 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-forest hover:bg-forest hover:text-cream"
                  >
                    Copy URL
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Modals for Add/Edit */}
      {editor?.type === 'destination' && (
        <DestinationEditorModal
          item={editor.item}
          onClose={() => setEditor(null)}
          onSave={(payload) => saveEntity('destinations', payload, 'Destination')}
          saving={saving}
        />
      )}
      {editor?.type === 'tour' && (
        <TourEditorModal
          item={editor.item}
          onClose={() => setEditor(null)}
          onSave={(payload) => saveEntity('tours', payload, 'Trip')}
          saving={saving}
        />
      )}
      {editor?.type === 'stay' && (
        <StayEditorModal
          item={editor.item}
          onClose={() => setEditor(null)}
          onSave={(payload) => saveEntity('stays', payload, 'Stay')}
          saving={saving}
        />
      )}
      {editor?.type === 'article' && (
        <ArticleEditorModal
          item={editor.item}
          onClose={() => setEditor(null)}
          onSave={(payload) => saveEntity('articles', payload, 'Guide')}
          saving={saving}
        />
      )}
    </>
  );
}
