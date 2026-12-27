import { Clock, MapPin, ShieldCheck } from 'lucide-react';
import SeoHead from '../components/common/SeoHead.jsx';
import Breadcrumbs from '../components/common/Breadcrumbs.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import SocialLinks from '../components/common/SocialLinks.jsx';
import EnquiryForm from '../components/common/EnquiryForm.jsx';

export default function ContactPage() {
  return (
    <>
      <SeoHead
        title="Plan a Trip & Contact — BHULADAJYU"
        description="Send an enquiry for Local Village, Manila, Sarainkhet, Pilsain, Marchula, Adi Badri or Dudhatoli journeys (operating from Deghat). Human-verified planning with zero instant checkout."
        path="/contact"
      />

      <section className="bg-forest pb-16 pt-32 text-cream sm:pb-20 sm:pt-36">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Breadcrumbs items={[{ label: 'Contact & Enquiry' }]} light />
          <SectionHeading
            eyebrow="Enquiry-First Planning"
            title="Start a Conversation About Your Mountain Window"
            description="No call centres or fake urgency banners. Share your rough dates and interests, and we’ll come back with honest seasonal advice, route realism and transparent pricing."
            light
          />
        </div>
      </section>

      <div className="aipan-zigzag" aria-hidden="true" />
      <section className="pahadi-bg py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="border border-forest/15 bg-cream-soft p-6 sm:p-10 lg:col-span-8">
            <h2 className="mb-6 font-serif text-3xl text-forest">Custom Trip Enquiry Form</h2>
            <EnquiryForm sourcePage="/contact" />
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="border border-forest/15 bg-cream p-6">
              <MapPin className="h-5 w-5 text-gold-deep" />
              <h3 className="mt-3 font-serif text-2xl text-forest">Base Region</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/78">
                Operating from Deghat, Almora district, Uttarakhand, India.
                Extended regional planning across Ramganga, Chamoli, Pauri & Tehri Garhwal.
              </p>
            </div>

            <div className="border border-forest/15 bg-cream p-6">
              <Clock className="h-5 w-5 text-gold-deep" />
              <h3 className="mt-3 font-serif text-2xl text-forest">Response Expectations</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/78">
                Every enquiry is saved directly to our MongoDB backend (when deployed) with a reference ID, followed by human verification of roads, local stays and weather windows.
              </p>
            </div>

            <div className="rounded-pahadi border border-forest/15 bg-forest p-6 text-cream">
              <ShieldCheck className="h-5 w-5 text-gold-light" />
              <h3 className="mt-3 font-serif text-2xl">Connect With Us</h3>
              <p className="mt-2 text-xs leading-relaxed text-cream/78">
                WhatsApp: <strong>+91 7906681573</strong>
                <br />
                Email:{' '}
                <a href="mailto:bhuladajyu@gmail.com" className="underline underline-offset-2 hover:text-gold-light">
                  bhuladajyu@gmail.com
                </a>
              </p>
              <SocialLinks light className="mt-4" />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
