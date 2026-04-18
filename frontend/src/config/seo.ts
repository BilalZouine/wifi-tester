import { PROJECT_SIGNATURE } from './signature';

/** Public site URL (no trailing slash). Set in `.env`: VITE_SITE_URL=https://yoursite.com */
export const SITE_URL = (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(
  /\/$/,
  '',
) ?? '';

const siteName = PROJECT_SIGNATURE.productName;

export const SEO = {
  siteName,
  /** Default &lt;title&gt; for the home route */
  defaultTitle: `${siteName} — local network speed test`,
  /** Primary meta description (keep under ~160 chars for snippets) */
  description: `${siteName} measures download and upload throughput to your own server on your LAN or Wi‑Fi. ${PROJECT_SIGNATURE.tagline}`,
  keywords: [
    siteName,
    'network speed test',
    'LAN throughput',
    'Wi-Fi speed test',
    'upload download test',
    'local server',
    'throughput',
  ].join(', '),
  author: PROJECT_SIGNATURE.author,
  locale: 'en_US',
  twitterCard: 'summary_large_image' as const,
  ogType: 'website' as const,
} as const;

/** Page-specific title segments (shown as “Segment · {siteName}”; home uses defaultTitle). */
export const PAGE_TITLE: Record<string, string> = {
  '/start': 'Start a test',
  '/about': 'About',
  '/contact': 'Contact',
};

export function documentTitle(pathname: string): string {
  if (pathname === '/') return SEO.defaultTitle;
  const segment = PAGE_TITLE[pathname];
  if (segment) return `${segment} · ${siteName}`;
  return SEO.defaultTitle;
}

export function canonicalUrl(pathname: string): string | undefined {
  if (!SITE_URL) return undefined;
  const path = pathname === '/' ? '' : pathname;
  return `${SITE_URL}${path}`;
}
