import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://www.scanevent.ca';
  return [
    { url: `${base}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/blog`, changeFrequency: 'weekly', priority: 0.7 },
    {
      url: `${base}/blog/how-toronto-event-organizers-get-found-online`,
      lastModified: new Date('2026-12-15'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ];
}
