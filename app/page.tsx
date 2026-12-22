import HomePage from '../src/page-components/HomePage';
import { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://kairostudio.co.uk'),
  alternates: {
    canonical: '/',
  },
  title: {
    absolute: 'Web Design & SEO Agency UK | Kairo Studio'
  },
  description: 'Affordable web design, custom website development and SEO services for UK businesses. Build your online presence with Kairo Studio.',
  openGraph: {
    title: 'Web Design & SEO Agency UK | Kairo Studio',
    description: 'Affordable web design, custom website development and SEO services for UK businesses.',
    url: 'https://kairostudio.co.uk',
    siteName: 'Kairo Studio',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Kairo Studio — Web Design & SEO for UK Businesses',
      },
    ],
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Web Design & SEO Agency UK | Kairo Studio',
    description: 'Affordable web design, custom website development and SEO services for UK businesses.',
    images: ['/og-image.png'],
  },
};

export default function Page() {
  return (
    <HomePage />
  );
}
