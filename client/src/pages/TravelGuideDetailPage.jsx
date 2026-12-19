import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { fetchArticleBySlug } from '../api/client.js';
import { useEnquiry } from '../context/EnquiryContext.jsx';
import SeoHead from '../components/common/SeoHead.jsx';
import Breadcrumbs from '../components/common/Breadcrumbs.jsx';
import MediaFrame from '../components/common/MediaFrame.jsx';
import LoadingCurtain from '../components/animations/LoadingCurtain.jsx';

export default function TravelGuideDetailPage() {
  const { slug } = useParams();
  const { openEnquiry } = useEnquiry();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchArticleBySlug(slug)
      .then((r) => setArticle(r.data))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <LoadingCurtain label="Opening field guide..." />;
  if (!article) {
    return (
      <section className="mx-auto max-w-3xl px-5 py-40 text-center">
        <h1 className="font-serif text-4xl text-forest">Guide Not Found</h1>
        <Link to="/travel-guide" className="hk-btn-primary mt-6">Back to Travel Guide</Link>
      </section>
    );
  }

  return (
    <>
      <SeoHead
        title={article.title}
        description={article.excerpt}
        path={`/travel-guide/${article.slug}`}
        image={article.coverImage?.url}
      />

      <article className="pb-20 pt-32 sm:pt-36">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <Breadcrumbs
            items={[{ label: 'Travel Guide', to: '/travel-guide' }, { label: article.category }]}
          />
          <span className="hk-eyebrow">{article.category} · {article.readTime}</span>
          <h1 className="mt-3 font-serif text-4xl font-medium leading-[1.08] text-forest sm:text-6xl">
            {article.title}
          </h1>
          <p className="mt-4 font-serif text-2xl italic leading-snug text-earth">
            {article.excerpt}
          </p>

          <div className="mt-8">
            <MediaFrame
              src={article.coverImage?.url}
              alt={article.coverImage?.alt || article.title}
              aspect="aspect-[16/9]"
              isPlaceholder={article.coverImage?.isRepresentativePlaceholder}
              placeholderText="Editorial visual · Owner photos pending"
            />
          </div>

          <div className="mt-10 space-y-8">
            {article.sections?.map((sec) => (
              <section key={sec.heading}>
                <h2 className="font-serif text-3xl text-forest">{sec.heading}</h2>
                <p className="mt-3 text-base leading-relaxed text-charcoal/82">{sec.body}</p>
              </section>
            ))}
          </div>

          {article.relatedDestinations?.length > 0 && (
            <div className="mt-12 border-t border-forest/15 pt-8">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-deep">
                Explore Mentioned Places
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {article.relatedDestinations.map((dSlug) => (
                  <Link
                    key={dSlug}
                    to={`/destinations/${dSlug}`}
                    className="border border-forest/20 bg-cream-soft px-3.5 py-2 text-xs font-medium capitalize text-forest hover:bg-forest hover:text-cream"
                  >
                    {dSlug.replace(/-/g, ' ')}
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="mt-12 bg-forest p-8 text-cream">
            <h3 className="font-serif text-3xl">Planning this route yourself?</h3>
            <p className="mt-2 text-sm text-cream/80">
              Ask us for current seasonal road notes and verified stay availability — zero commitment.
            </p>
            <button
              type="button"
              onClick={() => openEnquiry({ message: `Question after reading: ${article.title}` })}
              className="hk-btn-gold mt-5"
            >
              Ask a Local Planner
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </article>
    </>
  );
}
