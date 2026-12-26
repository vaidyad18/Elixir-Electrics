import type { Category } from '../types';

export const categories: Category[] = [
  { slug: 'changeover', name: 'Changeover', image: { key: 'changeover-4p', alt: 'V-Safe four pole changeover switch' } },
  { slug: 'dp-c32a-with-enclosure', name: 'DP C32A With Enclosure', image: { key: 'dp-enclosure', alt: 'V-Safe DP C32 enclosure with double pole MCB' } },
  { slug: 'modular-mcb', name: 'Modular MCB', image: { key: 'modular-2p', alt: 'V-Safe two pole modular MCB' } },
  { slug: 'isolator', name: 'Isolator', image: { key: 'isolator-4p', alt: 'V-Safe four pole isolator' } },
  { slug: 'double-pole-enclosure-with-mcb', name: 'Double Pole Enclosure With MCB', image: { key: 'mcb-2p', alt: 'V-Safe two pole MCB' } },
  { slug: 'mcb-changeover-switch', name: 'MCB Changeover Switch', image: { key: 'changeover-2p', alt: 'V-Safe two pole changeover switch' } },
  { slug: 'electrical-circuit-breaker', name: 'Electrical Circuit Breaker', image: { key: 'rccb-4p', alt: 'V-Safe four pole RCCB' } },
];

export const getCategory = (slug: string | undefined) => categories.find((c) => c.slug === slug);
