import ServicesPage from '../../src/components/ServicesPage';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Services | Web Design & Development',
  description: 'Explore our range of digital services including custom web design, web application development, UI/UX design, and SEO optimization.',
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    title: 'Our Services | Kairo Studio',
    description: 'Explore our range of digital services including custom web design, web application development, UI/UX design, and SEO optimization.',
    url: 'https://kairostudio.co.uk/services',
    siteName: 'Kairo Studio',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Kairo Studio Services',
      },
    ],
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Our Services | Kairo Studio',
    description: 'Explore our range of digital services including custom web design, web application development, UI/UX design, and SEO optimization.',
    images: ['/og-image.png'],
  },
};

export default function Page() {
  return (
    <ServicesPage />
  );
}
