import { APP_NAME } from './app';

/**
 * Author & contact — used on the Contact page, footer, and “copy signature”.
 * Edit these values to match your details.
 */
export const PROJECT_SIGNATURE = {
  productName: APP_NAME,
  author: 'Bilal Zouine',
  role: 'Developer',
  intro:
    'Reach out for questions about this network speed project, collaborations, or general inquiries.',
  tagline:
    'Local throughput testing, quick checks — built for your LAN.',
  email: 'bilal.zouine.dev@gmail.com',
  phone: '+212 620857053',
  linkedInLabel: 'LinkedIn profile',
  linkedInUrl: 'https://www.linkedin.com/in/bilal-zouine/',
  location:
    'Avenue des Livres, Quartier Maârif, Casablanca, Morocco.',
  year: 2026,
} as const;

/** Plain text block for email footers / messages */
export function getPlainTextSignature(): string {
  const s = PROJECT_SIGNATURE;
  const lines = [
    s.author,
    s.email,
    s.phone,
    s.linkedInUrl ? s.linkedInUrl : s.linkedInLabel,
  ].filter(Boolean);
  return lines.join('\n');
}
