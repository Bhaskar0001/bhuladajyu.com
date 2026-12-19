import SeoHead from '../components/common/SeoHead.jsx';
import Breadcrumbs from '../components/common/Breadcrumbs.jsx';

export default function LegalPage({ type = 'privacy' }) {
  const meta = {
    privacy: { title: 'Privacy Policy', path: '/privacy' },
    terms: { title: 'Terms, Conditions & Disclaimers', path: '/terms' },
    cancellation: { title: 'Cancellation & Refund Policy', path: '/cancellation-policy' },
  }[type] || { title: 'Privacy Policy', path: '/privacy' };

  return (
    <>
      <SeoHead title={meta.title} path={meta.path} />

      <section className="mx-auto max-w-4xl px-5 pb-20 pt-32 sm:px-8 sm:pt-36">
        <Breadcrumbs items={[{ label: meta.title }]} />
        <h1 className="font-serif text-4xl font-medium text-forest sm:text-5xl">{meta.title}</h1>
        <p className="mt-2 text-xs uppercase tracking-[0.16em] text-charcoal/55">
          MVP Draft Policy · Legal & regulatory review pending owner verification
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-charcoal/80">
          {type === 'privacy' && (
            <>
              <p>
                BHULADAJYU collects only information you voluntarily submit through enquiry, contact or testimonial forms (such as your name, contact/WhatsApp number, optional email, travel dates, group size and custom message).
              </p>
              <p>
                Your details are used strictly to customise itineraries, coordinate owner-operated stays/transport/guides and moderate genuine testimonials. We never sell guest data to third parties.
              </p>
              <p>
                Private property GPS coordinates and residential addresses are not publicly exposed and are shared only when needed for confirmed travel.
              </p>
            </>
          )}

          {type === 'cancellation' && (
            <>
              <p>
                <strong>Enquiry stage:</strong> No online payment is collected on this website. Enquiries may be modified or withdrawn at any time with zero charge.
              </p>
              <p>
                <strong>Confirmed customised bookings:</strong> Because every BHULADAJYU stay, transport arrangement and trek is customised with negotiated pricing, exact advance deposit, rescheduling, weather-disruption and refund terms are agreed in writing directly with the guest prior to payment.
              </p>
              <p>
                <strong>Mountain weather & safety:</strong> Heavy rain, landslides, forest advisories or road closures in Uttarakhand can require route changes or postponement. Final refund/credit handling is documented transparently at booking confirmation.
              </p>
            </>
          )}

          {type === 'terms' && (
            <>
              <p>
                <strong>Enquiry-first & negotiable pricing:</strong> Submitting an enquiry does not create a confirmed booking. Every itinerary, availability window and negotiated quote is confirmed directly with the guest before commitment.
              </p>
              <p>
                <strong>Provisional routes & trek information:</strong> Circuit sequences and trekking details (including Pilsain – Binsar Mahadev – Dudhatoli) remain provisional until starting points, road conditions, seasonal access, guides and permissions are verified.
              </p>
              <p>
                <strong>Media & placeholders:</strong> Real owner-supplied media and clearly labelled temporary placeholders are transparently tracked in our asset manifest. Placeholder information is never presented as confirmed factual claims.
              </p>
              <p>
                <strong>Compliance status:</strong> Tourism registrations, homestay approvals, insurance coverage and safety certifications are published only once supplied and verified by the owner. This draft does not claim legal compliance without independent review.
              </p>
            </>
          )}
        </div>
      </section>
    </>
  );
}
