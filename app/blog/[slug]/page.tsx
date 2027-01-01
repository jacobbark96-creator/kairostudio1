import BlogPost from '../../../src/components/BlogPost';
import { createClient } from '@supabase/supabase-js';
import { Metadata } from 'next';
import { sanitizeBlogPost } from '../../../src/lib/publicContent';

export const dynamicParams = true;

const MOCK_POST = {
  'custom-web-design-vs-templates': {
    title: 'Why Custom Web Design Outperforms Templates Every Time',
    excerpt: 'Discover why investing in a custom-built website yields higher conversion rates and better brand perception than off-the-shelf templates.',
    image_url: '/og-image.png',
  },
} as const;

// blog_posts has created_at but no updated_at column. Selecting updated_at
// makes PostgREST fail, which previously produced "Post Not Found" metadata
// even though the article itself still loaded via select('*').
const POST_META_COLUMNS = 'title, excerpt, image_url, created_at';

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
  const canonical = `/blog/${params.slug}`;
  const canonicalUrl = `https://kairostudio.co.uk/blog/${params.slug}`;

  if (!supabaseUrl || !supabaseAnonKey) {
    return {
      title: 'Blog Post',
      alternates: { canonical },
    };
  }

  const supabase = createClient(supabaseUrl, supabaseAnonKey);
  const { data: post } = await supabase
    .from('blog_posts')
    .select(POST_META_COLUMNS)
    .eq('slug', params.slug)
    .maybeSingle();

  if (!post) {
    const mockPost = MOCK_POST[params.slug as keyof typeof MOCK_POST];

    if (mockPost) {
      return {
        title: mockPost.title,
        description: mockPost.excerpt,
        alternates: { canonical },
        openGraph: {
          title: mockPost.title,
          description: mockPost.excerpt,
          url: canonicalUrl,
          images: [{ url: mockPost.image_url }],
        },
      };
    }

    return {
      title: 'Post Not Found',
      alternates: { canonical },
    };
  }

  const safePost = sanitizeBlogPost(post);

  return {
    title: safePost.title,
    description: safePost.excerpt,
    alternates: { canonical },
    openGraph: {
      title: safePost.title || undefined,
      description: safePost.excerpt || undefined,
      url: canonicalUrl,
      type: 'article',
      publishedTime: post.created_at,
      modifiedTime: post.created_at,
      images: [
        {
          url: post.image_url || '/og-image.png',
          width: 1200,
          height: 630,
          alt: safePost.title || 'Kairo Studio blog post',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: safePost.title || undefined,
      description: safePost.excerpt || undefined,
      images: [post.image_url || '/og-image.png'],
    },
  };
}

export async function generateStaticParams() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

  if (!supabaseUrl || !supabaseAnonKey) {
    return [{ slug: 'custom-web-design-vs-templates' }];
  }

  const supabase = createClient(supabaseUrl, supabaseAnonKey);
  const { data: posts, error } = await supabase
    .from('blog_posts')
    .select('slug')
    .eq('published', true);

  if (error || !posts || posts.length === 0) {
    return [{ slug: 'custom-web-design-vs-templates' }];
  }

  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function Page({ params }: { params: { slug: string } }) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

  if (!supabaseUrl || !supabaseAnonKey) {
    return <BlogPost post={null} slug={params.slug} />;
  }

  const supabase = createClient(supabaseUrl, supabaseAnonKey);
  const { data: post } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('slug', params.slug)
    .maybeSingle();

  const safePost = post ? sanitizeBlogPost(post) : null;

  const articleLd = safePost
    ? {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: safePost.title,
        description: safePost.excerpt,
        image: safePost.image_url ? [safePost.image_url] : undefined,
        datePublished: safePost.created_at,
        dateModified: safePost.created_at,
        author: { '@id': 'https://kairostudio.co.uk/#organization' },
        publisher: { '@id': 'https://kairostudio.co.uk/#organization' },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': `https://kairostudio.co.uk/blog/${safePost.slug}`,
        },
      }
    : null;

  return (
    <>
      {articleLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
        />
      )}
      <BlogPost post={safePost} slug={params.slug} />
    </>
  );
}
