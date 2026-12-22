import { MetadataRoute } from 'next';

const SITE_URL = 'https://twinasafaris.com';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes = ['', '/tours', '/destinations', '/contact'].map(route => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: 'daily' as const,
    priority: route === '' ? 1.0 : 0.8,
  }));

  // Fetch dynamic tours list for sitemap
  let tourRoutes: MetadataRoute.Sitemap = [];
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api/v1'}/tours?per_page=100`, { next: { revalidate: 3600 } });
    if (res.ok) {
      const data = await res.json();
      tourRoutes = (data.data || []).map((tour: any) => ({
        url: `${SITE_URL}/tours/${tour.slug}`,
        lastModified: tour.updated_at ? new Date(tour.updated_at) : new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.9,
      }));
    }
  } catch {
    // Keep base routes if API unavailable at sitemap generation time
  }

  return [...routes, ...tourRoutes];
}
