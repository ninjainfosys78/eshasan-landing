// The kit asks these to link blog posts to product pages.
import type { Link, SiteLinks } from '@ninjainfosys/site-kit/contract';

const products: Link = { href: '/products', label: 'eShasan product modules' };
const solutions: Link = { href: '/solutions', label: 'Solutions for local governments' };

export const productTags: SiteLinks['productTags'] = { products: ['ward-services', 'buying-guide'] };
export const productLink: SiteLinks['productLink'] = (slug) => (slug === 'products' ? products : null);
export const productsForTags: SiteLinks['productsForTags'] = (tags) =>
  tags.some((t) => productTags.products.includes(t)) ? [products] : [];
export const solutionsForTags: SiteLinks['solutionsForTags'] = (tags) =>
  tags.includes('digital-governance') || tags.includes('buying-guide') ? [solutions] : [];
