import '../src/index.css';
import { AuthProvider } from '../src/context/AuthContext';
import { ThemeProvider } from '../src/hooks/useTheme';
import { UIProvider } from '../src/context/UIContext';
import RootWrapper from './RootWrapper';
import React from 'react';

import { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://kairostudio.co.uk'),
  title: {
    default: 'Web Design & SEO Agency UK | Kairo Studio',
    template: '%s | Kairo Studio'
  },
  description: 'Affordable web design, custom website development and SEO services for UK businesses. Build your online presence with Kairo Studio.',
  authors: [{ name: 'Kairo Studio' }],
  creator: 'Kairo Studio',
  publisher: 'Kairo Studio',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: 'https://kairostudio.co.uk',
    title: 'Kairo Studio | High-Performance Digital Solutions',
    description: 'Premium digital agency specializing in custom web design, high-performance web applications, and scalable digital products.',
    siteName: 'Kairo Studio',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Kairo Studio — Web Design & SEO for UK Businesses',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kairo Studio | High-Performance Digital Solutions',
    description: 'Premium digital agency specializing in custom web design and high-performance web applications.',
    creator: '@kairostudio',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'II9v7duCgzQQFJH6VhiUIaHhLansF0JXZ4vd88sYOCk',
  },
  icons: {
    icon: [
        { url: '/favicon.ico' },
        { url: '/icon.png' }
    ],
    shortcut: '/icon.png',
    apple: '/icon.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Site-wide structured data. Kairo Studio competes nationally across the UK,
  // so an Organization (with areaServed: United Kingdom) plus WebSite is used
  // instead of a single-city LocalBusiness.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://kairostudio.co.uk/#organization',
        name: 'Kairo Studio',
        alternateName: 'Kairo Studio Web Design',
        description: 'UK web design and digital agency providing affordable websites, custom website development, ecommerce, SEO and AI automation for businesses across the United Kingdom.',
        url: 'https://kairostudio.co.uk',
        logo: {
          '@type': 'ImageObject',
          url: 'https://kairostudio.co.uk/icon.png'
        },
        image: 'https://kairostudio.co.uk/icon.png',
        email: 'hello@kairostudio.co.uk',
        telephone: '+44 161 570 1679',
        address: [
          {
            '@type': 'PostalAddress',
            streetAddress: '11 King Street',
            addressLocality: 'Manchester',
            postalCode: 'M2 4AH',
            addressCountry: 'GB'
          },
          {
            '@type': 'PostalAddress',
            streetAddress: '20 Wenlock Road',
            addressLocality: 'London',
            postalCode: 'N1 7GU',
            addressCountry: 'GB'
          }
        ],
        areaServed: {
          '@type': 'Country',
          name: 'United Kingdom'
        },
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: '+44 161 570 1679',
            contactType: 'customer service',
            areaServed: 'GB',
            availableLanguage: 'English'
          }
        ],
        sameAs: [
          'https://instagram.com/kairostudioglobal',
          'https://linkedin.com/company/kairo-studio',
          'https://github.com/kairostudio',
          'https://dribbble.com/kairostudio'
        ]
      },
      {
        '@type': 'WebSite',
        '@id': 'https://kairostudio.co.uk/#website',
        url: 'https://kairostudio.co.uk',
        name: 'Kairo Studio',
        description: 'Affordable web design, custom website development and SEO services for UK businesses.',
        publisher: {
          '@id': 'https://kairostudio.co.uk/#organization'
        },
        inLanguage: 'en-GB'
      }
    ]
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-576160ZVQJ"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());

              gtag('config', 'G-576160ZVQJ');
            `,
          }}
        />
        <script async src="https://www.googletagmanager.com/gtag/js?id=AW-18287243813"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-4QHDY6WV7H');
              gtag('config', 'AW-18287243813');
            `,
          }}
        />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
      </head>
      <body suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <AuthProvider>
          <ThemeProvider>
            <UIProvider>
              <RootWrapper>{children}</RootWrapper>
            </UIProvider>
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
