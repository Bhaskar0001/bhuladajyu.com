import { Helmet } from 'react-helmet-async';

const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://bhuladajyu.com').replace(/\/$/, '');

export default function SeoHead({
  title,
  description,
  path = '/',
  image = '/images/brand/bhuladajyu-logo.webp',
  schema = null,
}) {
  const fullTitle = title
    ? `${title} | BHULADAJYU`
    : 'BHULADAJYU — Find Your Way to the Mountains.';
  const desc =
    description ||
    'BHULADAJYU (Bhula Dajyu) — Kumaon & Garhwal travel, mountain stays, WFH homestays, temple circuits, treks and customised journeys in Uttarakhand, India.';
  const canonical = `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
  const ogImage = image.startsWith('http') ? image : `${SITE_URL}${image}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={canonical} />
      <meta property="og:site_name" content="BHULADAJYU" />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={ogImage} />
      {schema && (
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      )}
    </Helmet>
  );
}
