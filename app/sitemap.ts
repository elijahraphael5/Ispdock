import type { MetadataRoute } from 'next';
import { PAGES, SITE_URL } from '@/lib/seo';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return PAGES.map((p) => ({ url: SITE_URL + (p.path === '/' ? '' : p.path), lastModified: now, changeFrequency: p.changeFrequency, priority: p.priority }));
}
