import React from 'react';
import Link from 'next/link';
import { CheckCircle2, ChevronRight } from 'lucide-react';
import QuoteButton from './QuoteButton';
import type { ServiceDefinition } from '../data/services';

const SITE_URL = 'https://kairostudio.co.uk';

/**
 * Shared layout for the dedicated service landing pages.
 *
 * It is a server component so the page copy (headings, body text, FAQs) is
 * always present in the statically exported HTML. The only interactive part is
 * the QuoteButton, which is a separate client component.
 */
export default function ServicePageTemplate({ service }: { service: ServiceDefinition }) {
  const {
    path,
    h1,
    intro,
    sections,
    inclusions,
    inclusionsHeading = 'What’s included',
    faqs,
    related,
    ctaHeading,
    ctaBody,
    contactPrefill,
  } = service;

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` },
      { '@type': 'ListItem', position: 3, name: h1, item: `${SITE_URL}${path}` },
    ],
  };

  const serviceLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: h1,
    serviceType: h1,
    description: service.metaDescription,
    url: `${SITE_URL}${path}`,
    areaServed: { '@type': 'Country', name: 'United Kingdom' },
    provider: { '@id': `${SITE_URL}/#organization` },
  };

  const faqLd = faqs && faqs.length > 0
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      }
    : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }}
      />
      {faqLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
      )}

      {/* Hero */}
      <section className="relative pt-32 sm:pt-40 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none opacity-40 sm:opacity-60 mix-blend-multiply dark:mix-blend-overlay">
          <div className="absolute top-[-10%] left-[-10%] w-[320px] sm:w-[520px] h-[320px] sm:h-[520px] bg-brand-400/40 dark:bg-brand-500/20 rounded-full blur-[80px] sm:blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[280px] sm:w-[460px] h-[280px] sm:h-[460px] bg-purple-400/40 dark:bg-purple-500/20 rounded-full blur-[80px] sm:blur-[120px]" />
        </div>

        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center justify-center gap-1.5 text-xs sm:text-sm text-gray-500 dark:text-gray-400 mb-6"
          >
            <Link href="/" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/services" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
              Services
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-gray-700 dark:text-gray-300 font-medium">{h1}</span>
          </nav>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-black text-gray-900 dark:text-white tracking-tight leading-[1.1] mb-6">
            {h1}
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl mx-auto mb-9 font-light">
            {intro}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <QuoteButton label="Get a Free Quote" prefill={contactPrefill} />
            <Link
              href="/pricing"
              className="w-full sm:w-auto px-8 py-4 rounded-full font-bold text-gray-900 dark:text-white bg-white/80 dark:bg-white/10 border border-gray-200 dark:border-white/10 hover:bg-white dark:hover:bg-white/20 transition-all duration-300 text-center"
            >
              View Our Packages
            </Link>
          </div>
        </div>
      </section>

      {/* What's included */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="rounded-3xl border border-gray-200 dark:border-gray-800 bg-white/70 dark:bg-white/5 backdrop-blur-sm p-7 sm:p-10 shadow-sm">
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-gray-900 dark:text-white tracking-tight mb-6">
              {inclusionsHeading}
            </h2>
            <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
              {inclusions.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-600 dark:text-brand-400 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 dark:text-gray-300 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Body sections */}
      <section className="pb-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto space-y-12">
          {sections.map((section) => (
            <div key={section.heading}>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-gray-900 dark:text-white tracking-tight mb-4">
                {section.heading}
              </h2>
              <div className="space-y-4">
                {section.body.map((paragraph, i) => (
                  <p key={i} className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
              {section.bullets && section.bullets.length > 0 && (
                <ul className="mt-5 space-y-3">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-brand-600 dark:text-brand-400 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 dark:text-gray-300 leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      {faqs && faqs.length > 0 && (
        <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-gray-900 dark:text-white tracking-tight mb-8">
              Frequently asked questions
            </h2>
            <div className="space-y-6">
              {faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white/70 dark:bg-white/5 p-6"
                >
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related services */}
      {related && related.length > 0 && (
        <section className="pb-14 sm:pb-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-gray-900 dark:text-white tracking-tight mb-6">
              Related services
            </h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {related.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group rounded-2xl border border-gray-200 dark:border-gray-800 bg-white/70 dark:bg-white/5 p-5 hover:border-brand-500/50 dark:hover:border-brand-500/50 hover:-translate-y-0.5 transition-all duration-300"
                >
                  <span className="flex items-center justify-between gap-2 font-bold text-gray-900 dark:text-white">
                    {link.label}
                    <ChevronRight className="w-4 h-4 text-brand-600 dark:text-brand-400 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Final CTA */}
      <section className="pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto rounded-3xl bg-gradient-to-br from-gray-900 to-gray-800 dark:from-white/10 dark:to-white/5 border border-gray-800 dark:border-white/10 p-8 sm:p-14 text-center">
          <h2 className="text-3xl sm:text-4xl font-display font-black text-white tracking-tight mb-4">
            {ctaHeading}
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8">{ctaBody}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <QuoteButton
              label="Get a Free Quote"
              prefill={contactPrefill}
              className="!bg-white !text-gray-900 hover:!bg-brand-500 hover:!text-white"
            />
            <Link
              href="/portfolio"
              className="w-full sm:w-auto px-8 py-4 rounded-full font-bold text-white border border-white/20 hover:bg-white/10 transition-all duration-300 text-center"
            >
              See Our Work
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
