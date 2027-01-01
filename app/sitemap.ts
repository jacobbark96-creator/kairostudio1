import { MetadataRoute } from 'next';
import { createClient } from '@supabase/supabase-js';

// NOTE: URL structure
// The site is statically exported (output: 'export') and served WITHOUT trailing
// slashes (e.g. https://kairostudio.co.uk/about). Sitemap URLs and page canonicals
// must match that canonical form exactly.
//
// Pages intentionally excluded from the sitemap because they are non-indexable
// (noindex) or private utility pages:
//   /book            -> noindex (booking flow)
//   /privacy-policy  -> noindex
//   /terms-of-service-> noindex
//   /crm, /dashboard, /login, /form, /franchise/calculator -> private/utility

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://kairostudio.co.uk';
  const lastModified = new Date();

  const staticRoutes: Array<{
    path: string;
    priority: number;
    changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
  }> = [
    { path: '/', priority: 1.0, changeFrequency: 'weekly' },
    { path: '/services', priority: 0.9, changeFrequency: 'monthly' },

    // Core service landing pages
    { path: '/web-design', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/affordable-web-design', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/small-business-web-design', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/ecommerce-web-design', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/website-development', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/seo-services', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/ai-automation', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/website-maintenance', priority: 0.9, changeFrequency: 'monthly' },

    { path: '/pricing', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/portfolio', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/ai', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/blog', priority: 0.8, changeFrequency: 'weekly' },
    { path: '/about', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/careers', priority: 0.5, changeFrequency: 'monthly' },
    { path: '/franchise', priority: 0.4, changeFrequency: 'monthly' },

    // Office / location pages
    { path: '/locations/london', priority: 0.4, changeFrequency: 'yearly' },
    { path: '/locations/east-anglia', priority: 0.4, changeFrequency: 'yearly' },
    { path: '/locations/glasgow', priority: 0.4, changeFrequency: 'yearly' },
    { path: '/locations/bali', priority: 0.3, changeFrequency: 'yearly' },
    { path: '/locations/dubai', priority: 0.3, changeFrequency: 'yearly' },
    { path: '/locations/sydney', priority: 0.3, changeFrequency: 'yearly' },
  ];

  const routes = staticRoutes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  // Fetch dynamic blog posts
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

  if (supabaseUrl && supabaseAnonKey) {
    const supabase = createClient(supabaseUrl, supabaseAnonKey);
    // blog_posts has created_at only; selecting updated_at fails and previously
    // dropped every post from the sitemap.
    const { data: posts } = await supabase
      .from('blog_posts')
      .select('slug, created_at')
      .eq('published', true);

    if (posts && posts.length > 0) {
      const postRoutes = posts.map((post) => ({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: new Date(post.created_at),
        changeFrequency: 'monthly' as const,
        priority: 0.6,
      }));

      return [...routes, ...postRoutes];
    }
  }

  // Fallback to static routes if DB fails
  return routes;
}
