import ServicePageTemplate from '../../src/components/ServicePageTemplate';
import { getService } from '../../src/data/services';
import { Metadata } from 'next';

const service = getService('/ecommerce-web-design');

export const metadata: Metadata = {
  title: 'Ecommerce Website Development UK',
  description: service.metaDescription,
  alternates: {
    canonical: '/ecommerce-web-design',
  },
  openGraph: {
    title: 'Ecommerce Website Development UK | Kairo Studio',
    description: service.metaDescription,
    url: 'https://kairostudio.co.uk/ecommerce-web-design',
    siteName: 'Kairo Studio',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Ecommerce Website Development UK | Kairo Studio' }],
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ecommerce Website Development UK | Kairo Studio',
    description: service.metaDescription,
    images: ['/og-image.png'],
  },
};

export default function Page() {
  return <ServicePageTemplate service={service} />;
}
