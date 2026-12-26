import { categories } from '../data/categories';
import { products } from '../data/products';

export const paths = {
  home: '/',
  about: '/about',
  categories: '/categories',
  category: (slug: string) => `/categories/${slug}`,
  products: '/products',
  product: (slug: string) => `/products/${slug}`,
  priceList: '/price-list',
  distributorship: '/distributorship',
  contact: '/contact',
  privacy: '/privacy-policy',
  terms: '/terms-and-conditions',
} as const;

export const staticPaths = [
  paths.home, paths.about, paths.categories, paths.products, paths.priceList,
  paths.distributorship, paths.contact, paths.privacy, paths.terms,
];

/** Every page that is prerendered. */
export const allPaths = [
  ...staticPaths,
  ...categories.map((c) => paths.category(c.slug)),
  ...products.map((p) => paths.product(p.slug)),
];
