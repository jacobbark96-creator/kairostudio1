import ServicePageTemplate from '../../src/components/ServicePageTemplate';
import { getService } from '../../src/data/services';
import { Metadata } from 'next';

const service = getService('/affordable-web-design');

export const metadata: Metadata = {
  title: 'Affordable Web Design UK',
  description: service.metaDescription,
  alternates: {
    canonical: '/affordable-web-design',
  },
  openGraph: {
    title: 'Affordable Web Design UK | Kairo Studio',
    description: service.metaDescription,
    url: 'https://kairostudio.co.uk/affordable-web-design',
    siteName: 'Kairo Studio',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Affordable Web Design UK | Kairo Studio' }],
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Affordable Web Design UK | Kairo Studio',
    description: service.metaDescription,
    images: ['/og-image.png'],
  },
};

export default function Page() {
  return <ServicePageTemplate service={service} />;
}
