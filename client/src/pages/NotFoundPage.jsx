import { Link } from 'react-router-dom';
import SeoHead from '../components/common/SeoHead.jsx';

export default function NotFoundPage() {
  return (
    <>
      <SeoHead title="Page Not Found" path="/404" />
      <section className="mx-auto max-w-2xl px-5 py-40 text-center">
        <p className="hk-eyebrow">404 · Trail Ended</p>
        <h1 className="mt-3 font-serif text-5xl text-forest">This mountain path isn’t mapped.</h1>
        <p className="mt-4 text-sm text-charcoal/75">
          Return to the valley hub to explore verified destinations, proposed circuits and homestay updates.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link to="/" className="hk-btn-primary">Back Home</Link>
          <Link to="/destinations" className="hk-btn-outline">Explore Destinations</Link>
        </div>
      </section>
    </>
  );
}
