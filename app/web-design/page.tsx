import ServicePageTemplate from '../../src/components/ServicePageTemplate';
import { getService } from '../../src/data/services';
import { Metadata } from 'next';

const service = getService('/web-design');

export const metadata: Metadata = {
  title: 'Website Design Services UK',
  description: service.metaDescription,
  alternates: {
    canonical: '/web-design',
  },
  openGraph: {
    title: 'Website Design Services UK | Kairo Studio',
    description: service.metaDescription,
    url: 'https://kairostudio.co.uk/web-design',
    siteName: 'Kairo Studio',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Website Design Services UK | Kairo Studio' }],
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Website Design Services UK | Kairo Studio',
    description: service.metaDescription,
    images: ['/og-image.png'],
  },
};

export default function Page() {
  return <ServicePageTemplate service={service} />;
}
