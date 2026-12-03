import type { Metadata } from 'next';
import { COMPANY, CONTACT_EMAIL, PLANS } from './site';

/** Share cards (1200×630), drawn at build time by app/og.png and app/og-pricing.png. */
export const SHARE_IMAGE = { url: '/og.png', width: 1200, height: 630, alt: 'ISPDock: billing, payments, customers, support and your network in one platform for Nigerian ISPs' };
export const PRICING_SHARE_IMAGE = { url: '/og-pricing.png', width: 1200, height: 630, alt: 'ISPDock pricing: four plans for Nigerian ISPs' };

/** The one address of the site: ispdock.com and http both redirect here. */
export const SITE_URL = 'https://www.ispdock.com';
export const SITE_NAME = 'ISPDock';

/** The pages search engines should list (the sitemap). Add every new public page here. */
export const PAGES: Array<{ path: string; priority: number; changeFrequency: 'weekly' | 'monthly' | 'yearly' }> = [
  { path: '/', priority: 1, changeFrequency: 'weekly' },
  { path: '/pricing', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/privacy', priority: 0.2, changeFrequency: 'yearly' },
  { path: '/terms', priority: 0.2, changeFrequency: 'yearly' },
  { path: '/refunds', priority: 0.2, changeFrequency: 'yearly' },
  { path: '/cookies', priority: 0.2, changeFrequency: 'yearly' },
];

/**
 * Title, description, canonical address and the share card for one page. A page's own `openGraph`
 * replaces the layout's whole, so every field is set here, the share image included.
 */
export function pageMeta(path: string, title: string, description: string, image = SHARE_IMAGE): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: SITE_NAME, locale: 'en_NG', type: 'website', images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
  };
}

const ORG_ID = SITE_URL + '/#organization';

/** Who stands behind the site. Only facts that are true and public. */
export const organization = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: SITE_NAME,
  legalName: COMPANY.legalName,
  url: SITE_URL,
  logo: SITE_URL + '/logo.png',
  email: CONTACT_EMAIL,
  identifier: COMPANY.rc,
  areaServed: { '@type': 'Country', name: 'Nigeria' },
};

/** The product and its real monthly prices (before VAT), from the plans in lib/site.ts. */
export const software = {
  '@type': 'SoftwareApplication',
  name: SITE_NAME,
  url: SITE_URL,
  applicationCategory: 'BusinessApplication',
  applicationSubCategory: 'ISP billing and management software',
  operatingSystem: 'Web',
  description: 'Billing, online payments, customer portal, support and MikroTik / RADIUS network management for internet service providers in Nigeria.',
  publisher: { '@id': ORG_ID },
  offers: PLANS.map((p) => ({
    '@type': 'Offer',
    name: p.name,
    price: p.price,
    priceCurrency: 'NGN',
    description: `${p.promise} Up to ${p.limit.toLocaleString('en')} customers a month, then ₦${p.extra} for each extra customer. Before 7.5% VAT.`,
    url: `${SITE_URL}/pricing#plan-${p.key}`,
    availability: 'https://schema.org/InStock',
  })),
};

export const website = { '@type': 'WebSite', '@id': SITE_URL + '/#website', name: SITE_NAME, url: SITE_URL, publisher: { '@id': ORG_ID }, inLanguage: 'en-NG' };

export function faqPage(qa: [string, string][]) {
  return { '@type': 'FAQPage', mainEntity: qa.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
}

export function breadcrumbs(items: Array<[string, string]>) {
  return { '@type': 'BreadcrumbList', itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE_URL + path })) };
}
