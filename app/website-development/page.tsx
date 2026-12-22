import ServicePageTemplate from '../../src/components/ServicePageTemplate';
import { getService } from '../../src/data/services';
import { Metadata } from 'next';

const service = getService('/website-development');

export const metadata: Metadata = {
  title: 'Website Development Services',
  description: service.metaDescription,
  alternates: {
    canonical: '/website-development',
  },
  openGraph: {
    title: 'Website Development Services | Kairo Studio',
    description: service.metaDescription,
    url: 'https://kairostudio.co.uk/website-development',
    siteName: 'Kairo Studio',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Website Development Services | Kairo Studio' }],
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Website Development Services | Kairo Studio',
    description: service.metaDescription,
    images: ['/og-image.png'],
  },
};

export default function Page() {
  return <ServicePageTemplate service={service} />;
}
