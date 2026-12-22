import ServicePageTemplate from '../../src/components/ServicePageTemplate';
import { getService } from '../../src/data/services';
import { Metadata } from 'next';

const service = getService('/seo-services');

export const metadata: Metadata = {
  title: 'SEO Services UK',
  description: service.metaDescription,
  alternates: {
    canonical: '/seo-services',
  },
  openGraph: {
    title: 'SEO Services UK | Kairo Studio',
    description: service.metaDescription,
    url: 'https://kairostudio.co.uk/seo-services',
    siteName: 'Kairo Studio',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'SEO Services UK | Kairo Studio' }],
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SEO Services UK | Kairo Studio',
    description: service.metaDescription,
    images: ['/og-image.png'],
  },
};

export default function Page() {
  return <ServicePageTemplate service={service} />;
}
