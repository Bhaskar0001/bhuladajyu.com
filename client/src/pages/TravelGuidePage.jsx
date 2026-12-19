import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import { fetchArticles } from '../api/client.js';
import SeoHead from '../components/common/SeoHead.jsx';
import Breadcrumbs from '../components/common/Breadcrumbs.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import MediaFrame from '../components/common/MediaFrame.jsx';

export default function TravelGuidePage() {
  const [articles, setArticles] = useState([]);
  const [category, setCategory] = useState('All');

  useEffect(() => {
    fetchArticles().then((r) => setArticles(r.data));
  }, []);

  const categories = ['All', ...new Set(articles.map((a) => a.category))];
  const visible = category === 'All' ? articles : articles.filter((a) => a.category === category);

  return (
    <>
      <SeoHead
        title="Travel Guides & Stories — BHULADAJYU Journal"
        description="Honest Uttarakhand travel guides: off-beat Kumaon villages, Corbett to Kumaon road trips, Adi Badri Panch Badri, Pauri Binsar Mahadev clarification, Pahadi food and workation planning."
        path="/travel-guide"
      />

      <section className="bg-forest pb-16 pt-32 text-cream sm:pb-20 sm:pt-36">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Breadcrumbs items={[{ label: 'Travel Guide' }]} light />
          <SectionHeading
            eyebrow="The BHULADAJYU Journal"
            title="Useful Field Notes Before You Hit the Hills"
            description="No keyword-stuffed filler. Every guide exists to help travellers avoid common mapping mistakes, pick the right season and understand real rural Kumaon."
            light
          />
        </div>
      </section>

      <div className="aipan-zigzag" aria-hidden="true" />
      <section className="pahadi-bg py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-10 flex flex-wrap gap-2 border-b border-forest/15 pb-5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] ${
                  category === cat
                    ? 'bg-forest text-cream'
                    : 'border border-forest/20 bg-cream-soft text-forest hover:bg-forest/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((art) => (
              <Link
                key={art.slug}
                to={`/travel-guide/${art.slug}`}
                className="group flex flex-col border border-forest/12 bg-cream-soft transition-shadow hover:shadow-editorial"
              >
                <MediaFrame
                  src={art.coverImage?.url}
                  alt={art.coverImage?.alt || art.title}
                  aspect="aspect-[16/10]"
                  isPlaceholder={art.coverImage?.isRepresentativePlaceholder}
                  placeholderText="Editorial visual"
                  imgClassName="group-hover:scale-105"
                />
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-deep">
                    <span>{art.category}</span>
                    <span className="inline-flex items-center gap-1 text-charcoal/55">
                      <BookOpen className="h-3 w-3" /> {art.readTime}
                    </span>
                  </div>
                  <h2 className="mt-3 font-serif text-2xl leading-snug text-forest">
                    {art.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal/75">
                    {art.excerpt}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-forest">
                    Read Guide
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
