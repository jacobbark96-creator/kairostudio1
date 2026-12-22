import ServicePageTemplate from '../../src/components/ServicePageTemplate';
import { getService } from '../../src/data/services';
import { Metadata } from 'next';

const service = getService('/website-maintenance');

export const metadata: Metadata = {
  title: 'Website Maintenance & Support',
  description: service.metaDescription,
  alternates: {
    canonical: '/website-maintenance',
  },
  openGraph: {
    title: 'Website Maintenance & Support | Kairo Studio',
    description: service.metaDescription,
    url: 'https://kairostudio.co.uk/website-maintenance',
    siteName: 'Kairo Studio',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Website Maintenance & Support | Kairo Studio' }],
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Website Maintenance & Support | Kairo Studio',
    description: service.metaDescription,
    images: ['/og-image.png'],
  },
};

export default function Page() {
  return <ServicePageTemplate service={service} />;
}
