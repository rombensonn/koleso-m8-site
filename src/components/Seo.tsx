import { Helmet } from 'react-helmet-async';
import { absoluteUrl } from '../data/seo';

type SeoProps = {
  title: string;
  description: string;
  canonical: string;
  ogImage?: string;
  noindex?: boolean;
  structuredData?: object | object[];
};

export function Seo({ title, description, canonical, ogImage = '/images/og-koleso-m8.svg', noindex, structuredData }: SeoProps) {
  const canonicalUrl = canonical.startsWith('http') ? canonical : absoluteUrl(canonical);
  const imageUrl = ogImage.startsWith('http') ? ogImage : absoluteUrl(ogImage);
  const data = Array.isArray(structuredData) ? structuredData : structuredData ? [structuredData] : [];

  return (
    <Helmet>
      <html lang="ru" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="ru_RU" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={imageUrl} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />
      {data.map((item, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(item)}
        </script>
      ))}
    </Helmet>
  );
}
