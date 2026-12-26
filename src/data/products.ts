import type { DeviceRange, Product } from '../types';

const sharedChangeoverCopy =
  'Our presented series of MCB Changeover Switch is enormously demanded in the market for its long-lasting nature and superior finish.';

export const products: Product[] = [
  {
    slug: 'electric-mcb-changeover',
    name: 'Electric MCB Changeover',
    description:
      'We are one of the trusted companies for 40A and 63A Double Pole Electric Changeover. Our products are enormously admired in the market owing to their top features.',
    images: [
      { key: 'changeover-4p', alt: 'V-Safe four pole MCB changeover, marked 40 A' },
      { key: 'changeover-2p', alt: 'V-Safe two pole MCB changeover, marked 63 A' },
    ],
    categories: ['mcb-changeover-switch', 'changeover'],
  },
  {
    slug: '63a-automatic-four-pole-rccb',
    name: '63A Automatic Four Pole RCCB',
    description:
      'We are offering an extensive series of 63A Automatic Four Pole RCCB. These products are extensively employed in the market for diverse purposes.',
    images: [
      { key: 'rccb-4p', alt: 'V-Safe four pole RCCB with orange test button' },
      { key: 'rccb-2p', alt: 'V-Safe two pole RCCB, marked 63 A' },
    ],
    categories: ['double-pole-enclosure-with-mcb'],
  },
  {
    slug: 'residual-current-circuit-breaker-rccb',
    name: 'Residual Current Circuit Breaker (RCCB)',
    description: 'Owing to our vast experience, our firm is competent to present the Residual Current Circuit Breaker.',
    images: [{ key: 'rccb-4p', alt: 'V-Safe residual current circuit breaker, four pole' }],
    categories: ['electrical-circuit-breaker'],
  },
  {
    slug: 'vsafe-four-pole-miniature-circuit-breaker',
    name: 'Vsafe Four Pole Miniature Circuit Breaker',
    description:
      'We are engaged in offering the Vsafe Double Pole Miniature Circuit Breaker, which is highly praised in the market.',
    images: [
      { key: 'mcb-4p', alt: 'V-Safe four pole miniature circuit breaker, marked C 32' },
      { key: 'mcb-1p', alt: 'V-Safe single pole miniature circuit breaker, marked C 32' },
    ],
    categories: ['electrical-circuit-breaker'],
  },
  {
    slug: 'mcb-modular-double-pole',
    name: 'MCB Modular Double Pole',
    description: sharedChangeoverCopy,
    images: [{ key: 'modular-2p', alt: 'V-Safe modular double pole MCB, marked C32 2P' }],
    categories: ['mcb-changeover-switch', 'modular-mcb'],
  },
  {
    slug: 'double-pole-enclosure-with-mcb',
    name: 'Double Pole Enclosure With MCB',
    description: sharedChangeoverCopy,
    images: [
      { key: 'dp-enclosure', alt: 'V-Safe enclosure with double pole MCB, marked DP C32' },
      { key: 'mcb-2p', alt: 'V-Safe two pole MCB, marked C 32' },
    ],
    categories: ['double-pole-enclosure-with-mcb', 'dp-c32a-with-enclosure'],
  },
  {
    slug: 'mcb-single-modular-pole',
    name: 'MCB Single Modular Pole',
    description: sharedChangeoverCopy,
    images: [{ key: 'modular-1p', alt: 'V-Safe modular single pole MCB, marked C32 1P' }],
    categories: ['mcb-changeover-switch', 'modular-mcb'],
  },
  {
    slug: 'isolator-four-pole',
    name: 'Isolator Four Pole',
    description: 'Isolator Four Pole',
    images: [{ key: 'isolator-4p', alt: 'V-Safe four pole isolator with red handle, marked 125 A' }],
    categories: ['isolator'],
  },
];

export const getProduct = (slug: string | undefined) => products.find((p) => p.slug === slug);

export const productsInCategory = (slug: string) => products.filter((p) => p.categories.includes(slug));

export const relatedProducts = (product: Product) =>
  products.filter((p) => p !== product && p.categories.some((c) => product.categories.includes(c)));

/** The four hero ranges, from the original homepage slider. */
export const ranges: DeviceRange[] = [
  {
    id: 'mcb',
    name: 'MCB',
    heading: 'We are producers of MCBs',
    categorySlug: 'electrical-circuit-breaker',
    devices: [
      { image: { key: 'mcb-1p', alt: 'V-Safe single pole MCB' }, poles: '1 pole' },
      { image: { key: 'mcb-2p', alt: 'V-Safe two pole MCB' }, poles: '2 pole' },
      { image: { key: 'mcb-3p', alt: 'V-Safe three pole MCB' }, poles: '3 pole' },
      { image: { key: 'mcb-4p', alt: 'V-Safe four pole MCB' }, poles: '4 pole' },
    ],
  },
  {
    id: 'isolator',
    name: 'Isolator',
    heading: 'We are producers of isolators',
    categorySlug: 'isolator',
    devices: [
      { image: { key: 'isolator-2p', alt: 'V-Safe two pole isolator' }, poles: '2 pole' },
      { image: { key: 'isolator-4p', alt: 'V-Safe four pole isolator' }, poles: '4 pole' },
    ],
  },
  {
    id: 'changeover',
    name: 'Changeover',
    heading: 'We are producers of changeovers',
    categorySlug: 'changeover',
    devices: [
      { image: { key: 'changeover-2p', alt: 'V-Safe two pole changeover' }, poles: '2 pole' },
      { image: { key: 'changeover-4p', alt: 'V-Safe four pole changeover' }, poles: '4 pole' },
    ],
  },
  {
    id: 'rccb',
    name: 'RCCB',
    heading: 'We are producers of RCCBs',
    categorySlug: 'electrical-circuit-breaker',
    devices: [
      { image: { key: 'rccb-2p', alt: 'V-Safe two pole RCCB' }, poles: '2 pole' },
      { image: { key: 'rccb-4p', alt: 'V-Safe four pole RCCB' }, poles: '4 pole' },
    ],
  },
];
