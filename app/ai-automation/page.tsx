import ServicePageTemplate from '../../src/components/ServicePageTemplate';
import { getService } from '../../src/data/services';
import { Metadata } from 'next';

const service = getService('/ai-automation');

export const metadata: Metadata = {
  title: 'AI Automation for Business',
  description: service.metaDescription,
  alternates: {
    canonical: '/ai-automation',
  },
  openGraph: {
    title: 'AI Automation for Business | Kairo Studio',
    description: service.metaDescription,
    url: 'https://kairostudio.co.uk/ai-automation',
    siteName: 'Kairo Studio',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'AI Automation for Business | Kairo Studio' }],
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Automation for Business | Kairo Studio',
    description: service.metaDescription,
    images: ['/og-image.png'],
  },
};

export default function Page() {
  return <ServicePageTemplate service={service} />;
}
