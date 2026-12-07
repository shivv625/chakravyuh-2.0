import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://chakravyuh.gita.edu.in';

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/squadron', '/payment', '/maintainance'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
