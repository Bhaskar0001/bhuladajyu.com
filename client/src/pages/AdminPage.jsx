import { useEffect, useState } from 'react';
import {
  Lock,
  LogOut,
  RefreshCw,
  CheckCircle2,
  XCircle,
  Plus,
  Trash2,
  Video,
  Save,
  Info,
} from 'lucide-react';
import { adminRequest, loginAdmin } from '../api/client.js';
import { getFriendlyErrorMessage } from '../utils/friendlyError.js';
import { useAuth } from '../context/AuthContext.jsx';
import SeoHead from '../components/common/SeoHead.jsx';
import VerificationBadge from '../components/common/VerificationBadge.jsx';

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

const EMPTY_STAY = {
  name: '',
  slug: '',
  locationLabel: '',
  summary: '',
  propertyType: 'partner-homestay',
  confirmedAmenitiesText: '',
  heroUrl: '',
  verificationStatus: 'unverified',
  isPublished: true,
};

export default function AdminPage() {
  const { token, user, checking, login, logout } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  const [tab, setTab] = useState('enquiries');
  const [overview, setOverview] = useState(null);
  const [integrations, setIntegrations] = useState({ email: {}, mediaStorage: {} });
  const [enquiries, setEnquiries] = useState([]);
  const [destinations, setDestinations] = useState([]);
  const [tours, setTours] = useState([]);
  const [stays, setStays] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [manifest, setManifest] = useState(null);
  const [siteCfg, setSiteCfg] = useState(null);
  const [apiMsg, setApiMsg] = useState('');
  const [newRev, setNewRev] = useState(EMPTY_TESTIMONIAL);
  const [newStay, setNewStay] = useState(EMPTY_STAY);
  const [savingCfg, setSavingCfg] = useState(false);

  const loadAll = async (tk) => {
    setApiMsg('');
    try {
      const [ov, enq, dst, trs, sts, rvs, cfg] = await Promise.all([
        adminRequest('/api/admin/overview', tk),
        adminRequest('/api/admin/enquiries', tk),
        adminRequest('/api/admin/destinations', tk),
        adminRequest('/api/admin/tours', tk),
        adminRequest('/api/admin/stays', tk),
        adminRequest('/api/admin/reviews', tk),
        adminRequest('/api/admin/config', tk),
      ]);
      setOverview(ov.data);
      setIntegrations(ov.integrations || cfg.integrations || {});
      setEnquiries(enq.data);
      setDestinations(dst.data);
      setTours(trs.data);
      setStays(sts.data);
      setReviews(rvs.data);
      setSiteCfg(cfg.data);
    } catch (err) {
      setApiMsg(err.message);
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

  const updateEnquiryStatus = async (id, status) => {
    await adminRequest(`/api/admin/enquiries/${id}`, token, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    loadAll(token);
  };

  const updateDestinationStatus = async (id, verificationStatus) => {
    await adminRequest(`/api/admin/destinations/${id}`, token, {
      method: 'PUT',
      body: JSON.stringify({ verificationStatus }),
    });
    loadAll(token);
  };

  const handleAddTestimonial = async (e) => {
    e.preventDefault();
    setApiMsg('');
    try {
      await adminRequest('/api/admin/reviews', token, {
        method: 'POST',
        body: JSON.stringify(newRev),
      });
      setNewRev(EMPTY_TESTIMONIAL);
      setApiMsg('Testimonial saved.');
      loadAll(token);
    } catch (err) {
      setApiMsg(err.message);
    }
  };

  const updateReviewStatus = async (id, status) => {
    await adminRequest(`/api/admin/reviews/${id}`, token, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    loadAll(token);
  };

  const deleteReview = async (id) => {
    await adminRequest(`/api/admin/reviews/${id}`, token, { method: 'DELETE' });
    loadAll(token);
  };

  const handleAddStay = async (e) => {
    e.preventDefault();
    setApiMsg('');
    try {
      const slug =
        newStay.slug.trim() ||
        newStay.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      const confirmedAmenities = newStay.confirmedAmenitiesText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      await adminRequest('/api/admin/stays', token, {
        method: 'POST',
        body: JSON.stringify({
          name: newStay.name,
          slug,
          locationLabel: newStay.locationLabel,
          summary: newStay.summary,
          propertyType: newStay.propertyType,
          confirmedAmenities,
          verificationStatus: newStay.verificationStatus,
          isPublished: newStay.isPublished,
          heroImage: {
            url: newStay.heroUrl.trim() || '/images/stays/kotesarai-home.webp',
            alt: newStay.name,
            isRepresentativePlaceholder: !newStay.heroUrl.trim(),
          },
        }),
      });
      setNewStay(EMPTY_STAY);
      setApiMsg('Property / stay added! Published stays appear automatically inside the Homepage Stay Slider & /stays.');
      loadAll(token);
    } catch (err) {
      setApiMsg(err.message);
    }
  };

  const toggleStayPublish = async (stay) => {
    await adminRequest(`/api/admin/stays/${stay._id}`, token, {
      method: 'PUT',
      body: JSON.stringify({ isPublished: !stay.isPublished }),
    });
    loadAll(token);
  };

  const deleteStay = async (id) => {
    await adminRequest(`/api/admin/stays/${id}`, token, { method: 'DELETE' });
    loadAll(token);
  };

  const saveSiteConfig = async (e) => {
    e.preventDefault();
    setSavingCfg(true);
    setApiMsg('');
    try {
      await adminRequest('/api/admin/config', token, {
        method: 'PUT',
        body: JSON.stringify(siteCfg),
      });
      setApiMsg('Site configuration saved to MongoDB.');
    } catch (err) {
      setApiMsg(err.message);
    } finally {
      setSavingCfg(false);
    }
  };

  if (checking) {
    return <div className="py-40 text-center font-serif text-2xl text-forest">Checking session...</div>;
  }

  if (!user) {
    return (
      <>
        <SeoHead title="Owner Verification Console" path="/admin" />
        <section className="mx-auto max-w-md px-5 pb-24 pt-36">
          <div className="border border-forest/15 bg-cream-soft p-8 shadow-editorial">
            <div className="flex h-11 w-11 items-center justify-center bg-forest text-cream">
              <Lock className="h-5 w-5" />
            </div>
            <h1 className="mt-5 font-serif text-3xl text-forest">Owner Console</h1>
            <p className="mt-1 text-xs leading-relaxed text-charcoal/70">
              JWT-protected workspace for enquiries, written & video testimonials, stays, destinations, circuits, media manifest and site/compliance settings. Requires MongoDB + seeded admin account.
            </p>
            {authError && (
              <div className="mt-4 border border-earth/50 bg-earth/10 p-3 text-xs text-earth-dark">
                {authError}
              </div>
            )}
            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label className="hk-label">Admin Email</label>
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="hk-input" placeholder="admin@hiddenkumaon.in" />
              </div>
              <div>
                <label className="hk-label">Password</label>
                <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="hk-input" />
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
      <SeoHead title="Owner Console" path="/admin" />
      <section className="mx-auto max-w-7xl px-5 pb-24 pt-28 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-forest/15 pb-6">
          <div>
            <p className="hk-eyebrow">Signed in as {user.email} ({user.role})</p>
            <h1 className="mt-1 font-serif text-4xl text-forest">BHULADAJYU Admin Console</h1>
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
              <strong>Email provider:</strong> {integrations?.email?.configured ? `Configured (${integrations.email.provider})` : 'Pending setup — configure SMTP_* or RESEND_API_KEY in server/.env'}
            </span>
          </div>
          <div className="flex items-start gap-2 border border-gold/40 bg-gold/10 p-3 text-[11px] text-earth-dark">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <span>
              <strong>Video upload storage:</strong> {integrations?.mediaStorage?.configured ? `Configured (${integrations.mediaStorage.provider})` : 'Pending setup — configure CLOUDINARY_* or S3_* or paste verified URLs'}
            </span>
          </div>
        </div>

        {apiMsg && (
          <div className="mt-4 border border-forest/30 bg-forest/10 p-3 text-xs text-forest">
            {apiMsg}
          </div>
        )}

        {overview && (
          <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {[
              ['Enquiries', overview.enquiries],
              ['New Leads', overview.newEnquiries],
              ['Destinations', overview.destinations],
              ['Circuits', overview.tours],
              ['Stays', overview.stays],
              ['Pending Reviews', overview.pendingReviews],
            ].map(([label, val]) => (
              <div key={label} className="border border-forest/15 bg-cream-soft p-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-earth">{label}</p>
                <p className="mt-1 font-serif text-3xl text-forest">{val}</p>
              </div>
            ))}
          </div>
        )}

        <div className="mt-8 flex flex-wrap gap-2 border-b border-forest/15 pb-4">
          {['enquiries', 'testimonials', 'stays', 'destinations', 'tours', 'media', 'settings'].map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] ${
                tab === key ? 'bg-forest text-cream' : 'border border-forest/20 text-forest hover:bg-forest/5'
              }`}
            >
              {key}
            </button>
          ))}
        </div>

        <div className="mt-6">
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

          {tab === 'testimonials' && (
            <div className="space-y-8">
              <form onSubmit={handleAddTestimonial} className="border border-forest/15 bg-cream-soft p-6">
                <h2 className="inline-flex items-center gap-2 font-serif text-2xl text-forest">
                  <Plus className="h-5 w-5 text-gold-deep" /> Add Written or Video Testimonial
                </h2>
                <p className="mt-1 text-xs text-charcoal/65">
                  Direct file upload requires CLOUDINARY_* or S3_* backend storage. Until configured, paste a verified HTTPS or local `/videos/...` URL and preview before publishing.
                </p>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className="hk-label">Type</label>
                    <select value={newRev.mediaType} onChange={(e) => setNewRev({ ...newRev, mediaType: e.target.value })} className="hk-input">
                      <option value="written">Written Review</option>
                      <option value="video">Video Testimonial</option>
                    </select>
                  </div>
                  <div>
                    <label className="hk-label">Guest Name *</label>
                    <input required value={newRev.guestName} onChange={(e) => setNewRev({ ...newRev, guestName: e.target.value })} className="hk-input" />
                  </div>
                  <div>
                    <label className="hk-label">City / Origin</label>
                    <input value={newRev.guestLocation} onChange={(e) => setNewRev({ ...newRev, guestLocation: e.target.value })} className="hk-input" />
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className="hk-label">Associated Stay / Circuit</label>
                    <input value={newRev.associatedLabel} onChange={(e) => setNewRev({ ...newRev, associatedLabel: e.target.value })} className="hk-input" placeholder="e.g. Local Village Himalayan Home" />
                  </div>
                  <div>
                    <label className="hk-label">Visit Date Label</label>
                    <input value={newRev.travelDateLabel} onChange={(e) => setNewRev({ ...newRev, travelDateLabel: e.target.value })} className="hk-input" placeholder="e.g. Nov 2026" />
                  </div>
                  <div>
                    <label className="hk-label">Publish Status</label>
                    <select value={newRev.status} onChange={(e) => setNewRev({ ...newRev, status: e.target.value })} className="hk-input">
                      <option value="pending">Unpublished (Pending)</option>
                      <option value="approved">Published (Approved)</option>
                    </select>
                  </div>
                </div>

                {newRev.mediaType === 'video' && (
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="hk-label">Video URL (HTTPS or /videos/...)</label>
                      <input value={newRev.videoUrl} onChange={(e) => setNewRev({ ...newRev, videoUrl: e.target.value })} className="hk-input" placeholder="/videos/..." />
                    </div>
                    <div>
                      <label className="hk-label">Thumbnail Image URL</label>
                      <input value={newRev.thumbnailUrl} onChange={(e) => setNewRev({ ...newRev, thumbnailUrl: e.target.value })} className="hk-input" placeholder="/images/..." />
                    </div>
                  </div>
                )}

                {newRev.mediaType === 'video' && newRev.videoUrl && (
                  <div className="mt-4 max-w-md border border-forest/20 bg-forest-deep p-2">
                    <p className="mb-1 inline-flex items-center gap-1 text-[10px] uppercase tracking-wider text-gold-light">
                      <Video className="h-3.5 w-3.5" /> Video Preview
                    </p>
                    <video src={newRev.videoUrl} poster={newRev.thumbnailUrl} controls className="aspect-video w-full bg-black" />
                  </div>
                )}

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="hk-label">Headline</label>
                    <input value={newRev.headline} onChange={(e) => setNewRev({ ...newRev, headline: e.target.value })} className="hk-input" />
                  </div>
                  <div>
                    <label className="hk-label">Rating</label>
                    <select value={newRev.rating} onChange={(e) => setNewRev({ ...newRev, rating: Number(e.target.value) })} className="hk-input">
                      {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} Stars</option>)}
                    </select>
                  </div>
                </div>

                <div className="mt-4">
                  <label className="hk-label">Caption / Review Text *</label>
                  <textarea required rows={3} value={newRev.comment} onChange={(e) => setNewRev({ ...newRev, comment: e.target.value })} className="hk-input" />
                </div>

                <button type="submit" className="hk-btn-primary mt-5">
                  Save Testimonial
                </button>
              </form>

              <div className="space-y-4">
                {reviews.map((r) => (
                  <div key={r._id} className="flex flex-wrap items-start justify-between gap-4 border border-forest/15 bg-cream-soft p-5 text-xs">
                    <div className="max-w-2xl">
                      <p className="font-semibold text-forest">
                        [{r.mediaType}] {r.guestName} ({r.rating}/5) — <span className="uppercase">{r.status}</span>
                      </p>
                      <p className="mt-1 text-charcoal/75">{r.comment}</p>
                      {r.videoUrl && <p className="mt-1 font-mono text-[10px] text-earth">{r.videoUrl}</p>}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button type="button" onClick={() => updateReviewStatus(r._id, 'approved')} className="inline-flex items-center gap-1 bg-forest px-3 py-1.5 text-cream">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Publish
                      </button>
                      <button type="button" onClick={() => updateReviewStatus(r._id, 'pending')} className="inline-flex items-center gap-1 border border-gold/50 px-3 py-1.5 text-earth-dark">
                        Unpublish
                      </button>
                      <button type="button" onClick={() => updateReviewStatus(r._id, 'rejected')} className="inline-flex items-center gap-1 border border-earth/40 px-3 py-1.5 text-earth-dark">
                        <XCircle className="h-3.5 w-3.5" /> Reject
                      </button>
                      <button type="button" onClick={() => deleteReview(r._id)} className="inline-flex items-center gap-1 border border-red-300 px-3 py-1.5 text-red-700">
                        <Trash2 className="h-3.5 w-3.5" /> Delete
                      </button>
                    </div>
                  </div>
                ))}
                {reviews.length === 0 && (
                  <p className="border border-forest/15 bg-cream-soft p-8 text-center text-xs text-charcoal/60">
                    No testimonials in database yet. Zero fake reviews seeded.
                  </p>
                )}
              </div>
            </div>
          )}

          {tab === 'stays' && (
            <div className="space-y-6">
              <form onSubmit={handleAddStay} className="border border-forest/15 bg-cream-soft p-6 text-xs">
                <h2 className="inline-flex items-center gap-2 font-serif text-2xl text-forest">
                  <Plus className="h-5 w-5 text-gold-deep" /> Add New Property / Stay
                </h2>
                <p className="mt-1 text-charcoal/65">
                  Any published stay added here automatically shows up inside the Homepage Stay Slider & `/stays` page.
                </p>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="hk-label">Property Name *</label>
                    <input required value={newStay.name} onChange={(e) => setNewStay({ ...newStay, name: e.target.value })} className="hk-input" placeholder="e.g. Deghat Valley Home" />
                  </div>
                  <div>
                    <label className="hk-label">Location Reference *</label>
                    <input required value={newStay.locationLabel} onChange={(e) => setNewStay({ ...newStay, locationLabel: e.target.value })} className="hk-input" placeholder="e.g. Near Golna Pul, Deghat" />
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className="hk-label">Hero Photo URL</label>
                    <input value={newStay.heroUrl} onChange={(e) => setNewStay({ ...newStay, heroUrl: e.target.value })} className="hk-input" placeholder="/images/stays/..." />
                  </div>
                  <div>
                    <label className="hk-label">Verification Status</label>
                    <select value={newStay.verificationStatus} onChange={(e) => setNewStay({ ...newStay, verificationStatus: e.target.value })} className="hk-input">
                      <option value="verified">Verified</option>
                      <option value="renovation-in-progress">Renovation In Progress</option>
                      <option value="unverified">Unverified</option>
                    </select>
                  </div>
                  <div className="flex items-end">
                    <label className="flex cursor-pointer items-center gap-2 pb-3 font-medium text-forest">
                      <input type="checkbox" checked={newStay.isPublished} onChange={(e) => setNewStay({ ...newStay, isPublished: e.target.checked })} className="h-4 w-4 accent-forest" />
                      Publish live on site
                    </label>
                  </div>
                </div>
                <div className="mt-4">
                  <label className="hk-label">Short Summary *</label>
                  <textarea required rows={2} value={newStay.summary} onChange={(e) => setNewStay({ ...newStay, summary: e.target.value })} className="hk-input" />
                </div>
                <div className="mt-4">
                  <label className="hk-label">Confirmed Amenities (comma-separated)</label>
                  <input value={newStay.confirmedAmenitiesText} onChange={(e) => setNewStay({ ...newStay, confirmedAmenitiesText: e.target.value })} className="hk-input" placeholder="Mountain views, Power backup, Wi-Fi installed..." />
                </div>
                <button type="submit" className="hk-btn-primary mt-5">
                  Save Property to Slider
                </button>
              </form>

              <div className="space-y-4">
                {stays.map((s) => (
                  <div key={s._id} className="flex flex-wrap items-start justify-between gap-4 border border-forest/15 bg-cream-soft p-5 text-xs">
                    <div className="max-w-2xl">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-serif text-2xl text-forest">{s.name}</h3>
                        <VerificationBadge status={s.verificationStatus} label={s.isPublished ? 'Live in slider' : 'Unpublished placeholder'} />
                      </div>
                      <p className="mt-1 text-charcoal/70">{s.locationLabel}</p>
                      {s.internalNotes && <p className="mt-2 bg-earth/10 p-2 text-earth-dark">Internal: {s.internalNotes}</p>}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button type="button" onClick={() => toggleStayPublish(s)} className="border border-forest/30 px-3 py-1.5 font-semibold text-forest hover:bg-forest hover:text-cream">
                        {s.isPublished ? 'Unpublish' : 'Publish'}
                      </button>
                      <button type="button" onClick={() => deleteStay(s._id)} className="inline-flex items-center gap-1 border border-red-300 px-3 py-1.5 text-red-700">
                        <Trash2 className="h-3.5 w-3.5" /> Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'destinations' && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {destinations.map((d) => (
                <div key={d._id} className="flex items-start justify-between gap-4 border border-forest/15 bg-cream-soft p-4 text-xs">
                  <div>
                    <p className="font-serif text-xl text-forest">{d.name}</p>
                    <p className="text-charcoal/65">{d.district} · {d.isPublished ? 'Published' : 'Unpublished'}</p>
                    <div className="mt-2"><VerificationBadge status={d.verificationStatus} /></div>
                  </div>
                  <select value={d.verificationStatus} onChange={(ev) => updateDestinationStatus(d._id, ev.target.value)} className="border border-forest/20 bg-cream px-2 py-1 text-xs">
                    <option value="unverified">unverified</option>
                    <option value="partial">partial</option>
                    <option value="verified">verified</option>
                  </select>
                </div>
              ))}
            </div>
          )}

          {tab === 'tours' && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {tours.map((t) => (
                <div key={t._id} className="border border-forest/15 bg-cream-soft p-5 text-xs">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-deep">{t.code} · {t.durationLabel}</p>
                  <h3 className="mt-1 font-serif text-2xl text-forest">{t.title}</h3>
                  <div className="mt-2"><VerificationBadge status={t.verificationStatus} /></div>
                </div>
              ))}
            </div>
          )}

          {tab === 'media' && (
            <div className="border border-forest/15 bg-cream-soft p-6 text-xs">
              <h2 className="font-serif text-2xl text-forest">Media Manifest Inventory</h2>
              <p className="mt-1 text-charcoal/70">
                Total catalogued assets: <strong>{manifest?.totalAssets || 0}</strong>. Direct cloud upload requires CLOUDINARY_* or S3_* configuration in `server/.env`.
              </p>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {(manifest?.assets || []).slice(0, 12).map((a) => (
                  <div key={a.localPath} className="border border-forest/10 bg-cream p-3">
                    <p className="font-semibold text-forest">{a.destinationDepicted}</p>
                    <p className="mt-0.5 font-mono text-[10px] text-charcoal/60">{a.localPath} ({a.sizeKB} KB)</p>
                    <p className="mt-1 text-[10px] text-earth">{a.usageStatus}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'settings' && siteCfg && (
            <form onSubmit={saveSiteConfig} className="space-y-6 border border-forest/15 bg-cream-soft p-6 text-xs">
              <h2 className="font-serif text-2xl text-forest">Contact, Social Links & Compliance Placeholders</h2>
              <p className="text-charcoal/70">
                Leave email, social or registration fields blank until verified — blank links are automatically hidden from the public website.
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="hk-label">Business WhatsApp (digits)</label>
                  <input value={siteCfg.whatsappNumber || ''} onChange={(e) => setSiteCfg({ ...siteCfg, whatsappNumber: e.target.value })} className="hk-input" />
                </div>
                <div>
                  <label className="hk-label">Public Business Email</label>
                  <input type="email" value={siteCfg.businessEmail || ''} onChange={(e) => setSiteCfg({ ...siteCfg, businessEmail: e.target.value })} className="hk-input" placeholder="Pending owner input" />
                </div>
                <div>
                  <label className="hk-label">Internal Notification Email</label>
                  <input type="email" value={siteCfg.notificationEmail || ''} onChange={(e) => setSiteCfg({ ...siteCfg, notificationEmail: e.target.value })} className="hk-input" placeholder="Pending owner input" />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="hk-label">Instagram URL</label>
                  <input value={siteCfg.socialLinks?.instagram || ''} onChange={(e) => setSiteCfg({ ...siteCfg, socialLinks: { ...(siteCfg.socialLinks || {}), instagram: e.target.value } })} className="hk-input" placeholder="https://instagram.com/..." />
                </div>
                <div>
                  <label className="hk-label">Facebook URL</label>
                  <input value={siteCfg.socialLinks?.facebook || ''} onChange={(e) => setSiteCfg({ ...siteCfg, socialLinks: { ...(siteCfg.socialLinks || {}), facebook: e.target.value } })} className="hk-input" placeholder="https://facebook.com/..." />
                </div>
                <div>
                  <label className="hk-label">YouTube URL</label>
                  <input value={siteCfg.socialLinks?.youtube || ''} onChange={(e) => setSiteCfg({ ...siteCfg, socialLinks: { ...(siteCfg.socialLinks || {}), youtube: e.target.value } })} className="hk-input" placeholder="https://youtube.com/..." />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="hk-label">Tourism Registration (Do not invent)</label>
                  <input value={siteCfg.compliance?.tourismRegistration || ''} onChange={(e) => setSiteCfg({ ...siteCfg, compliance: { ...(siteCfg.compliance || {}), tourismRegistration: e.target.value } })} className="hk-input" placeholder="Leave blank until confirmed" />
                </div>
                <div>
                  <label className="hk-label">Homestay Registration</label>
                  <input value={siteCfg.compliance?.homestayRegistration || ''} onChange={(e) => setSiteCfg({ ...siteCfg, compliance: { ...(siteCfg.compliance || {}), homestayRegistration: e.target.value } })} className="hk-input" placeholder="Leave blank until confirmed" />
                </div>
                <div>
                  <label className="hk-label">Insurance Info</label>
                  <input value={siteCfg.compliance?.insuranceInfo || ''} onChange={(e) => setSiteCfg({ ...siteCfg, compliance: { ...(siteCfg.compliance || {}), insuranceInfo: e.target.value } })} className="hk-input" placeholder="Leave blank until confirmed" />
                </div>
                <div>
                  <label className="hk-label">Safety Certification</label>
                  <input value={siteCfg.compliance?.safetyCertification || ''} onChange={(e) => setSiteCfg({ ...siteCfg, compliance: { ...(siteCfg.compliance || {}), safetyCertification: e.target.value } })} className="hk-input" placeholder="Leave blank until confirmed" />
                </div>
              </div>

              <div>
                <label className="hk-label">Custom Pricing Statement</label>
                <textarea rows={2} value={siteCfg.pricingStatement || ''} onChange={(e) => setSiteCfg({ ...siteCfg, pricingStatement: e.target.value })} className="hk-input" />
              </div>

              <button type="submit" disabled={savingCfg} className="hk-btn-primary">
                <Save className="h-4 w-4" />
                {savingCfg ? 'Saving...' : 'Save Settings'}
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
