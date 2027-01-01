import { Metadata } from 'next';
import PrivacyPolicy from '../../src/page-components/PrivacyPolicy';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Our Privacy Policy outlines how we collect, use, and protect your data.',
  alternates: {
    canonical: '/privacy-policy',
  },
  robots: {
    index: false,
    follow: true,
  }
};

export default function Page() {
  return <PrivacyPolicy />;
}
