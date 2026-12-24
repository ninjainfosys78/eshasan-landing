import type { SiteKit } from '@ninjainfosys/site-kit/contract';
import { CONTACT_EMAIL, CONTACT_PHONE_JSONLD, PARENT_COMPANY_NAME, PARENT_COMPANY_URL, SITE_NAME, SITE_URL, SOCIAL_PROFILES } from './site';

const demo = { href: '/contact', label: 'Book a Demo' };
const pages = [
  { href: '/products', label: 'Products' },
  { href: '/solutions', label: 'Solutions' },
  { href: '/resources', label: 'Resources' },
  { href: '/about', label: 'About' },
];
// The header script turns this link into the English / Nepali switch.
const language = { href: '#language', label: 'नेपाली' };

export const kit: SiteKit = {
  blog: {
    label: 'Resources',
    name: 'eShasan Blog',
    indexTitle: 'Digital governance guides for local governments',
    description: "Practical guides on digital governance, municipal software and ward services for Nepal's local governments.",
    rssDescription: "Guides on digital governance for Nepal's local governments.",
    pageDescription: (n, last) => `Older eShasan guides on digital governance and municipal software. Page ${n} of ${last}.`,
    tagDescription: (label) => `Practical eShasan articles about ${label.toLowerCase()} for municipalities and rural municipalities in Nepal.`,
  },
  header: {
    homeLabel: 'eShasan home',
    logo: { kind: 'mark', light: '/brand/icon.png', dark: '/brand/icon.png', alt: '', width: 48, height: 48, text: 'eShasan' },
    // The footer's tagline on the left, links on the right, as on the APEX site.
    utility: { lead: { href: '/', text: 'Transforming governance through intelligent digital solutions.' }, links: [{ href: '/contact', label: 'Contact' }, language] },
    groups: [],
    plain: pages,
    action: { href: '/contact', label: 'Contact Sales' },
    mobileLinks: [language],
    mobileCall: demo,
  },
  seo: {
    logo: '/brand/icon.png',
    titleFor: (page) => (!page ? SITE_NAME : page.includes(SITE_NAME) ? page : `${page} · ${SITE_NAME}`),
    orgJsonLd: () => ({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: PARENT_COMPANY_NAME,
      url: PARENT_COMPANY_URL,
      logo: `${SITE_URL}/brand/icon.png`,
      email: CONTACT_EMAIL,
      telephone: CONTACT_PHONE_JSONLD,
      address: { '@type': 'PostalAddress', streetAddress: 'Baneshwor-10', addressLocality: 'Kathmandu', addressCountry: 'NP' },
      sameAs: SOCIAL_PROFILES,
    }),
  },
  head: { icons: [{ rel: 'icon', type: 'image/png', href: '/brand/icon.png' }] },
  footer: {
    mark: { src: '/brand/icon.png', width: 48, height: 48, text: 'eShasan' },
    columns: [
      { title: 'Product', links: [{ href: '/products', label: 'Products' }, { href: '/solutions', label: 'Solutions' }] },
      { title: 'Company', links: [{ href: '/about', label: 'About' }, { href: '/resources', label: 'Resources' }, demo] },
      { title: 'Legal', links: [{ href: '/privacy-policy', label: 'Privacy Policy' }, { href: '/terms-and-conditions', label: 'Terms of Service' }] },
    ],
  },
  cta: {
    heading: 'Digitize your institution with eShasan',
    actions: [{ ...demo, class: 'btn-light' }, { href: '/products', label: 'See the modules', class: 'btn-secondary' }],
  },
  og: {
    background: '#003893',
    ink: '#FFFFFF',
    muted: '#C7DBFF',
    mark: { file: 'brand/icon.png', width: 96, height: 96, png: true },
    pages: () => [
      { slug: 'index', title: 'eShasan' },
      { slug: 'products', title: 'eShasan product modules' },
      { slug: 'solutions', title: 'eShasan solutions' },
      { slug: 'resources', title: 'eShasan resources' },
      { slug: 'about', title: 'About eShasan' },
      { slug: 'contact', title: 'Contact eShasan' },
      { slug: 'privacy-policy', title: 'Privacy Policy' },
      { slug: 'terms-and-conditions', title: 'Terms and Conditions' },
      { slug: '404', title: 'eShasan' },
      { slug: 'blog', title: 'eShasan Blog' },
    ],
  },
  llms: { description: "eShasan is a digital governance platform from Ninja Infosys.", facts: [], before: () => [], after: () => [] },
};
