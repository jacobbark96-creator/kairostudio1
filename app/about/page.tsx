import AboutPage from '../../src/components/AboutPage';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    absolute: 'About Kairo Studio | UK Web Design & Digital Agency',
  },
  description: 'Kairo Studio is a UK web design and digital agency with offices in Manchester and London, building high-performance websites, software and SEO strategies for businesses nationwide.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About Us | Kairo Studio',
    description: 'Learn about Kairo Studio, our mission, and the expert team building high-performance digital solutions.',
    url: 'https://kairostudio.co.uk/about',
    siteName: 'Kairo Studio',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'About Kairo Studio',
      },
    ],
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Us | Kairo Studio',
    description: 'Learn about Kairo Studio, our mission, and the expert team building high-performance digital solutions.',
    images: ['/og-image.png'],
  },
};

export default function Page() {
  return (
    <AboutPage />
  );
}
