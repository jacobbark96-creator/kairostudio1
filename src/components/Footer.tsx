"use client";
import { Mail, MapPin, Instagram, Linkedin, Github } from 'lucide-react';
import Link from 'next/link';
import { siteConfig } from '../data/siteConfig';

interface FooterProps {
  logo: string;
  onShowContact: () => void;
}

const FOOTER_LINKS = [
  { name: 'Services', href: '/services' },
  { name: 'About', href: '/about' },
  { name: 'Portfolio', href: '/portfolio' },
  { name: 'Blog', href: '/blog' },
  { name: 'Careers', href: '/careers' },
  { name: 'Franchise', href: '/franchise' },
  { name: 'Client Portal', href: '/dashboard' },
];

// Dedicated service pages, linked with descriptive anchor text so both users
// and search engines can reach them from every page on the site.
const SERVICE_LINKS = [
  { name: 'Website Design', href: '/web-design' },
  { name: 'Affordable Web Design', href: '/affordable-web-design' },
  { name: 'Small Business Websites', href: '/small-business-web-design' },
  { name: 'Ecommerce Development', href: '/ecommerce-web-design' },
  { name: 'Website Development', href: '/website-development' },
  { name: 'SEO Services', href: '/seo-services' },
  { name: 'AI Automation', href: '/ai-automation' },
  { name: 'Website Maintenance', href: '/website-maintenance' },
];

const SOCIAL_LINKS = [
  {
    name: 'Instagram',
    href: 'https://instagram.com/kairostudioglobal',
    icon: Instagram,
    hoverClass: 'hover:bg-gradient-to-br hover:from-purple-500 hover:to-pink-500',
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com/company/kairo-studio',
    icon: Linkedin,
    hoverClass: 'hover:bg-blue-600',
  },
  {
    name: 'GitHub',
    href: 'https://github.com/kairostudio',
    icon: Github,
    hoverClass: 'hover:bg-gray-900',
  },
];

export default function Footer({ logo, onShowContact }: FooterProps) {
  return (
    <footer className="py-6 sm:py-8 md:py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto">
        <div className="grid gap-10 md:grid-cols-3 lg:grid-cols-5 md:gap-6 lg:gap-10 mb-8 md:mb-10">
          <div className="text-center md:text-left">
            {logo && (
              <div className="h-16 sm:h-20 lg:h-24 w-auto max-w-[220px] sm:max-w-[240px] lg:max-w-[280px] flex items-center justify-center mb-4 mx-auto md:mx-0">
                <img
                  src={logo}
                  alt="Kairo Studio"
                  className="h-full w-auto max-w-full object-contain opacity-90 hover:opacity-100 transition-opacity duration-300"
                  style={{ maxHeight: '100%', width: 'auto' }}
                />
              </div>
            )}
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed max-w-xs mx-auto md:mx-0">
              Crafting digital excellence through innovative design and strategic development.
            </p>
          </div>

          <div className="text-center md:text-left">
            <h3 className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-gray-100 uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-600 dark:text-gray-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  onClick={onShowContact}
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors duration-200"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div className="text-center md:text-left">
            <h3 className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-gray-100 uppercase tracking-wider mb-4">
              Services
            </h3>
            <ul className="space-y-3">
              {SERVICE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-600 dark:text-gray-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-center md:text-left">
            <h3 className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-gray-100 uppercase tracking-wider mb-4">
              Get in Touch
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 justify-center md:justify-start">
                <MapPin className="w-5 h-5 text-cyan-600 dark:text-cyan-400 flex-shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1 text-left">
                  {siteConfig.locations.headquarters.map((hq, index) => (
                    <div key={index} className={index > 0 ? "mt-2" : ""}>
                      <span className="text-xs sm:text-sm font-bold text-gray-900 dark:text-white">{hq.name}</span>
                      <p className="text-[10px] text-gray-500 dark:text-gray-400 leading-tight uppercase tracking-tighter">
                        {hq.address}
                      </p>
                    </div>
                  ))}
                  <span className="text-xs sm:text-sm font-bold text-gray-900 dark:text-white mt-4">Global Offices</span>
                  <p className="text-[10px] text-gray-500 dark:text-gray-400 leading-tight uppercase tracking-tighter">
                    {siteConfig.locations.franchises.map(f => f.city).join(' | ')}
                  </p>
                </div>
              </li>
              <li className="flex items-center gap-3 justify-center md:justify-start">
                <Mail className="w-5 h-5 text-cyan-600 dark:text-cyan-400 flex-shrink-0" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors duration-200 break-all"
                >
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>

          <div className="text-center md:text-left">
            <h3 className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-gray-100 uppercase tracking-wider mb-4">
              Follow Us
            </h3>
            <div className="flex gap-3 justify-center md:justify-start">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className={`w-10 h-10 rounded-lg bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-gray-700 dark:text-gray-300 ${social.hoverClass} hover:text-white transition-all duration-200 hover:scale-105 active:scale-95`}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-5 sm:pt-6 border-t border-gray-200 dark:border-gray-800">
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 text-center">
            © {new Date().getFullYear()} Kairo Studio. All rights reserved.
          </p>
          <div className="flex justify-center gap-5 mt-2 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
            <Link href="/privacy-policy" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors duration-200">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors duration-200">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
