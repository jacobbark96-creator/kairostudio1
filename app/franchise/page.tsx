import FranchisePage from '../../src/page-components/FranchisePage';

export const metadata = {
  title: 'Franchise',
  description: 'Become your own boss. Open your own Kairo Studio office and work remotely with full training and unlimited support.',
  alternates: {
    canonical: '/franchise',
  },
  openGraph: {
    title: 'Franchise | Kairo Studio',
    description: 'Become your own boss. Open your own Kairo Studio office and work remotely with full training and unlimited support.',
    url: 'https://kairostudio.co.uk/franchise',
    siteName: 'Kairo Studio',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Kairo Studio Franchise',
      },
    ],
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Franchise | Kairo Studio',
    description: 'Become your own boss. Open your own Kairo Studio office and work remotely with full training and unlimited support.',
    images: ['/og-image.png'],
  },
};

export default function Page() {
  return <FranchisePage />;
}
