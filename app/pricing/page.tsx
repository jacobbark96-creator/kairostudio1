import PricingPage from '../../src/page-components/PricingPage';
import { Metadata } from 'next';
import { createClient } from '@supabase/supabase-js';
import { normalizePlans } from '../../src/lib/publicContent';

export const metadata: Metadata = {
  title: 'Website Design & SEO Pricing Packages',
  description: 'Transparent web design, website development and SEO pricing for UK businesses. Compare our packages and monthly plans with no hidden fees.',
  alternates: {
    canonical: '/pricing',
  },
  openGraph: {
    title: 'Website Design & SEO Pricing Packages | Kairo Studio',
    description: 'Transparent web design, website development and SEO pricing for UK businesses. Compare our packages and monthly plans with no hidden fees.',
    url: 'https://kairostudio.co.uk/pricing',
    siteName: 'Kairo Studio',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Kairo Studio Pricing',
      },
    ],
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Website Design & SEO Pricing Packages | Kairo Studio',
    description: 'Transparent web design, website development and SEO pricing for UK businesses. Compare our packages and monthly plans with no hidden fees.',
    images: ['/og-image.png'],
  },
};

export default async function Page() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

  let initialPlans = null;

  if (supabaseUrl && supabaseAnonKey) {
    const supabase = createClient(supabaseUrl, supabaseAnonKey);
    const { data } = await supabase
      .from('pricing_plans')
      .select('*')
      .order('sort_order', { ascending: true });
      
    if (data && data.length > 0) {
      initialPlans = normalizePlans(data);
    }
  }

  return (
    <PricingPage initialPlans={initialPlans} />
  );
}
