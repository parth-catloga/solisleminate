import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://www.solislaminates.in';

    // Static routes
    const routes = [
        '',
        '/story-of-solis',
        '/product',
        '/luxury-collection',
        '/connect',
        '/blog',
        '/specification',
        '/jounral-product',
    ].map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: route === '' ? 1 : 0.8,
    }));

    return routes;
}
