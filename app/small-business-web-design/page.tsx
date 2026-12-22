import ServicePageTemplate from '../../src/components/ServicePageTemplate';
import { getService } from '../../src/data/services';
import { Metadata } from 'next';

const service = getService('/small-business-web-design');

export const metadata: Metadata = {
  title: 'Small Business Website Design',
  description: service.metaDescription,
  alternates: {
    canonical: '/small-business-web-design',
  },
  openGraph: {
    title: 'Small Business Website Design | Kairo Studio',
    description: service.metaDescription,
    url: 'https://kairostudio.co.uk/small-business-web-design',
    siteName: 'Kairo Studio',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Small Business Website Design | Kairo Studio' }],
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Small Business Website Design | Kairo Studio',
    description: service.metaDescription,
    images: ['/og-image.png'],
  },
};

export default function Page() {
  return <ServicePageTemplate service={service} />;
}
