import { useState } from 'react';
import { CheckCircle2, MessageCircle, Loader2, ShieldCheck, Info } from 'lucide-react';
import { submitEnquiry } from '../../api/client.js';
import { getFriendlyErrorMessage } from '../../utils/friendlyError.js';
import { buildWhatsAppUrl } from '../../config/siteConfig.js';
import { useSiteConfig } from '../../context/SiteConfigContext.jsx';
import { fallbackDestinations, fallbackStays, fallbackTours } from '../../data/fallbackData.js';

export default function EnquiryForm({
  initial = {},
  sourcePage = '/',
  compact = false,
  onSuccess,
}) {
  const { config, integrations } = useSiteConfig();

  const [form, setForm] = useState({
    guestName: '',
    phone: '',
    email: '',
    checkIn: '',
    checkOut: '',
    adults: 2,
    children: 0,
    selectedPackage: initial.selectedPackage || '',
    selectedProperty: initial.selectedProperty || '',
    selectedDestination: initial.selectedDestination || '',
    stayRequirement: initial.stayRequirement || '',
    trekRequirement: initial.trekRequirement || '',
    travelStyle: initial.travelStyle || '',
    pickupPoint: '',
    dietaryNeeds: '',
    message: initial.message || '',
    consentGiven: false,
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.consentGiven) {
      setError('Please tick the consent box so our team can respond to your enquiry.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitEnquiry({
        ...form,
        adults: Number(form.adults) || 2,
        children: Number(form.children) || 0,
        sourcePage,
      });
      setResult(res.data);
      if (onSuccess) onSuccess(res.data);
    } catch (err) {
      const msg =
        err.details?.length > 0
          ? err.details.map((d) => d.message || d).join(' ')
          : getFriendlyErrorMessage(err, 'enquiry');
      setError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const waMessage = [
    'Hello BHULADAJYU! I am interested in planning a Kumaon trip.',
    form.guestName ? `Name: ${form.guestName}` : '',
    form.selectedPackage ? `Circuit: ${form.selectedPackage}` : '',
    form.selectedDestination ? `Destination: ${form.selectedDestination}` : '',
    form.selectedProperty ? `Stay: ${form.selectedProperty}` : '',
    form.stayRequirement ? `Stay Need: ${form.stayRequirement}` : '',
    form.trekRequirement ? `Trek Need: ${form.trekRequirement}` : '',
    form.checkIn ? `Dates: ${form.checkIn}${form.checkOut ? ` to ${form.checkOut}` : ''}` : '',
    `Guests: ${form.adults} adult(s), ${form.children} child(ren)`,
    form.message ? `Notes: ${form.message}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const waUrl = buildWhatsAppUrl(waMessage, config.whatsappNumber);

  if (result) {
    return (
      <div className="border border-forest/20 bg-cream-soft p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-forest" />
          <div>
            <p className="hk-eyebrow">Enquiry Saved</p>
            <h3 className="mt-1 font-serif text-3xl text-forest">
              Thank you — let’s customise your journey directly.
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-charcoal/80">
              Your reference ID is{' '}
              <strong className="font-semibold text-forest">{result.referenceId}</strong>.{' '}
              This is an enquiry — <strong>not a confirmed booking or charge</strong>. Every journey is customised and pricing is discussed personally with you.
            </p>
            {!result.emailProviderConfigured && (
              <p className="mt-3 inline-flex items-center gap-1.5 bg-gold/15 px-3 py-1.5 text-[11px] text-earth-dark">
                <Info className="h-3.5 w-3.5 shrink-0" />
                Email auto-notification provider is pending setup — for fastest reply, tap WhatsApp below.
              </p>
            )}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a href={result.whatsappUrl || waUrl} target="_blank" rel="noreferrer" className="hk-btn-gold">
            <MessageCircle className="h-4 w-4" />
            Continue on WhatsApp (+91 7906681573)
          </a>
          <button type="button" onClick={() => setResult(null)} className="hk-btn-outline">
            Send Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {!compact && (
        <div className="mb-5 flex items-center gap-2.5 border border-forest/15 bg-forest/5 px-4 py-3 text-xs text-forest">
          <ShieldCheck className="h-4 w-4 shrink-0 text-gold-deep" />
          <span>
            {config.pricingStatement}
          </span>
        </div>
      )}

      {!integrations?.email?.configured && !compact && (
        <div className="flex items-start gap-2 border border-gold/40 bg-gold/10 px-3.5 py-2.5 text-[11px] text-earth-dark">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-deep" />
          <span>
            Enquiries are saved to our database when connected. Automated email alerts are pending provider credentials — WhatsApp (<strong>+91 7906681573</strong>) is active for instant replies.
          </span>
        </div>
      )}

      {error && (
        <div role="alert" className="border border-earth/50 bg-earth/10 px-4 py-3 text-xs text-earth-dark">
          <p>{error}</p>
          <a
            href={waUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-flex items-center gap-1.5 font-semibold underline"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            Send this brief directly on WhatsApp (+91 7906681573)
          </a>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="hk-name" className="hk-label">Guest Name *</label>
          <input
            id="hk-name"
            name="guestName"
            type="text"
            required
            value={form.guestName}
            onChange={handleChange}
            placeholder="Your name"
            className="hk-input"
          />
        </div>
        <div>
          <label htmlFor="hk-phone" className="hk-label">Contact / WhatsApp Number *</label>
          <input
            id="hk-phone"
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={handleChange}
            placeholder="+91 ..."
            className="hk-input"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="hk-email" className="hk-label">Email Address (Optional)</label>
          <input
            id="hk-email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className="hk-input"
          />
        </div>
        <div>
          <label htmlFor="hk-pickup" className="hk-label">Pickup / Starting City</label>
          <input
            id="hk-pickup"
            name="pickupPoint"
            type="text"
            value={form.pickupPoint}
            onChange={handleChange}
            placeholder="Ramnagar, Kathgodam, Delhi NCR..."
            className="hk-input"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div>
          <label htmlFor="hk-checkin" className="hk-label">From Date</label>
          <input id="hk-checkin" name="checkIn" type="date" value={form.checkIn} onChange={handleChange} className="hk-input" />
        </div>
        <div>
          <label htmlFor="hk-checkout" className="hk-label">To Date</label>
          <input id="hk-checkout" name="checkOut" type="date" value={form.checkOut} onChange={handleChange} className="hk-input" />
        </div>
        <div>
          <label htmlFor="hk-adults" className="hk-label">Adults</label>
          <input id="hk-adults" name="adults" type="number" min="1" max="30" value={form.adults} onChange={handleChange} className="hk-input" />
        </div>
        <div>
          <label htmlFor="hk-children" className="hk-label">Children</label>
          <input id="hk-children" name="children" type="number" min="0" max="20" value={form.children} onChange={handleChange} className="hk-input" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="hk-package" className="hk-label">Travel Circuit</label>
          <select id="hk-package" name="selectedPackage" value={form.selectedPackage} onChange={handleChange} className="hk-input">
            <option value="">Custom / suggest best route</option>
            {fallbackTours.map((t) => (
              <option key={t.slug} value={t.title}>
                {t.code ? `${t.code}: ` : ''}{t.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="hk-dest" className="hk-label">Destination Interest</label>
          <select id="hk-dest" name="selectedDestination" value={form.selectedDestination} onChange={handleChange} className="hk-input">
            <option value="">Entire Kumaon & Garhwal network</option>
            {fallbackDestinations.map((d) => (
              <option key={d.slug} value={d.name}>{d.name} ({d.district})</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="hk-stayreq" className="hk-label">Stay Requirement</label>
          <select id="hk-stayreq" name="stayRequirement" value={form.stayRequirement} onChange={handleChange} className="hk-input">
            <option value="">Recommend stay options</option>
            {fallbackStays.map((s) => (
              <option key={s.slug} value={s.name}>{s.name}</option>
            ))}
            <option value="2-BHK floor enquiry (Local Village)">2-BHK floor enquiry (Local Village)</option>
            <option value="1-BHK floor enquiry (Local Village)">1-BHK floor enquiry (Local Village)</option>
            <option value="Multiple buildings / group stay">Multiple buildings / group stay</option>
            <option value="No stay needed (transport/guide only)">Transport / guide only</option>
          </select>
        </div>

        <div>
          <label htmlFor="hk-trekreq" className="hk-label">Trekking Requirement</label>
          <select id="hk-trekreq" name="trekRequirement" value={form.trekRequirement} onChange={handleChange} className="hk-input">
            <option value="">No trek / undecided</option>
            <option value="Pilsain – Binsar Mahadev – Dudhatoli Highland Trek">Pilsain – Binsar Mahadev – Dudhatoli Trek</option>
            <option value="Pilsain / Peersain to Binsar Mahadev">Pilsain / Peersain to Binsar Mahadev</option>
            <option value="Binsar Mahadev to Dudhatoli">Binsar Mahadev to Dudhatoli</option>
            <option value="Easy village / forest walks">Easy village & forest walks</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="hk-msg" className="hk-label">Custom Message / Questions</label>
        <textarea
          id="hk-msg"
          name="message"
          rows={compact ? 2 : 3}
          value={form.message}
          onChange={handleChange}
          placeholder="Dates, transport needs, food preferences, or anything you’d like to customise..."
          className="hk-input resize-y"
        />
      </div>

      <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-charcoal/80">
        <input
          type="checkbox"
          name="consentGiven"
          checked={form.consentGiven}
          onChange={handleChange}
          className="mt-0.5 h-4 w-4 accent-forest"
          required
        />
        <span>
          I consent to BHULADAJYU contacting me to discuss customised itinerary, availability and negotiable pricing.
        </span>
      </label>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <button type="submit" disabled={submitting} className="hk-btn-primary disabled:opacity-60">
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Saving Enquiry...
            </>
          ) : (
            'Send Enquiry'
          )}
        </button>
        <a href={waUrl} target="_blank" rel="noreferrer" className="hk-btn-outline">
          <MessageCircle className="h-4 w-4" />
          WhatsApp Directly
        </a>
      </div>
    </form>
  );
}
