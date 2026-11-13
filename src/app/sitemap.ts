import { MetadataRoute } from 'next';
import { ROUTES } from '@/config/routes';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://borafilm.com';

  const routeList = [
    ROUTES.home,
    ROUTES.portfolio,
    ROUTES.films,
    ROUTES.packages,
    ROUTES.about,
    ROUTES.contact,
  ];

  return routeList.map((route) => ({
    url: `${baseUrl}${route === '/' ? '' : route}`,
    lastModified: new Date(),
    changeFrequency: route === '/' ? 'weekly' : 'monthly',
    priority: route === '/' ? 1.0 : 0.8,
  }));
}
