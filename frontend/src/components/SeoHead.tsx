import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { APP_LOGO_URL } from '../config/app';
import { canonicalUrl, documentTitle, SEO, SITE_URL } from '../config/seo';

/**
 * Sets document title and meta tags from centralized SEO config (see `config/seo.ts`).
 * Uses `VITE_SITE_URL` when set for canonical and Open Graph URLs.
 */
export function SeoHead() {
  const { pathname } = useLocation();
  const title = documentTitle(pathname);
  const url = canonicalUrl(pathname);
  const ogImage =
    APP_LOGO_URL && SITE_URL ? `${SITE_URL}${APP_LOGO_URL}` : undefined;

  return (
    <Helmet>
      <title>{title}</title>
      {APP_LOGO_URL ? (
        <link rel="icon" href={APP_LOGO_URL} type="image/svg+xml" />
      ) : null}
      <meta name="description" content={SEO.description} />
      <meta name="keywords" content={SEO.keywords} />
      <meta name="author" content={SEO.author} />
      <meta name="robots" content="index, follow" />

      {url ? <link rel="canonical" href={url} /> : null}

      <meta property="og:type" content={SEO.ogType} />
      <meta property="og:site_name" content={SEO.siteName} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={SEO.description} />
      <meta property="og:locale" content={SEO.locale} />
      {url ? <meta property="og:url" content={url} /> : null}
      {ogImage ? <meta property="og:image" content={ogImage} /> : null}

      <meta name="twitter:card" content={SEO.twitterCard} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={SEO.description} />
      {ogImage ? <meta name="twitter:image" content={ogImage} /> : null}
    </Helmet>
  );
}
