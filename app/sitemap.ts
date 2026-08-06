import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const sections = [
    '',
    '#categories',
    '#smartphones',
    '#laptops',
    '#televisions',
    '#appliances',
    '#smart-home',
    '#deals',
    '#bestsellers',
    '#emi',
    '#brands',
    '#compare',
    '#gallery',
    '#reviews',
    '#services',
    '#blog',
    '#faq',
    '#contact',
  ];

  return sections.map((s) => ({
    url: `${site.url}/${s}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: s === '' ? 1 : 0.7,
  }));
}
