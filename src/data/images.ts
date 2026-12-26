import type { DeviceKind, Marking, ProductImageKey } from '../types';

const files = import.meta.glob<string>('../assets/products/*.webp', { eager: true, import: 'default' });

interface ImageRecord {
  src: string;
  width: number;
  height: number;
  /** Rail devices clip to a DIN rail. Panel devices are fixed to a plate or wall. */
  mount: 'rail' | 'panel';
  /** Ratings exactly as printed on the photographed unit. Not a datasheet. */
  markings: Marking[];
}

const record = (
  key: ProductImageKey,
  width: number,
  height: number,
  mount: ImageRecord['mount'],
  markings: Marking[],
): ImageRecord => ({ src: files[`../assets/products/${key}.webp`] ?? '', width, height, mount, markings });

const mcb: Marking[] = [
  { label: 'Marked rating', value: 'C 32' },
  { label: 'Voltage', value: '240/415 V~' },
  { label: 'Breaking capacity / class', value: '10000 / 3' },
];

const rccb = (current: string, residual: string, voltage: string): Marking[] => [
  { label: 'Marked rating', value: current },
  { label: 'IΔn', value: residual },
  { label: 'Voltage', value: voltage },
  { label: 'Im = IΔm', value: '500 A' },
  { label: 'Inc = IΔc', value: '6000 A' },
];

export const productImages: Record<ProductImageKey, ImageRecord> = {
  'mcb-1p': record('mcb-1p', 224, 500, 'rail', mcb),
  'mcb-2p': record('mcb-2p', 311, 499, 'rail', mcb),
  'mcb-3p': record('mcb-3p', 402, 500, 'rail', mcb),
  'mcb-4p': record('mcb-4p', 493, 496, 'rail', mcb),
  'isolator-2p': record('isolator-2p', 336, 496, 'rail', [{ label: 'Marked rating', value: '63 A' }, { label: 'Voltage', value: '240/415 V~' }]),
  'isolator-4p': record('isolator-4p', 499, 486, 'rail', [{ label: 'Marked rating', value: '125 A' }, { label: 'Voltage', value: '240/415 V~' }]),
  'changeover-2p': record('changeover-2p', 348, 500, 'rail', [{ label: 'Marked rating', value: '63 A' }]),
  'changeover-4p': record('changeover-4p', 500, 494, 'rail', [{ label: 'Marked rating', value: '40 A' }]),
  'rccb-2p': record('rccb-2p', 319, 500, 'rail', rccb('63 A', '0.03 A', '240 V~')),
  'rccb-4p': record('rccb-4p', 496, 500, 'rail', rccb('40 A', '30 mA', '415 V~')),
  'dp-enclosure': record('dp-enclosure', 317, 491, 'panel', [{ label: 'Marked rating', value: 'DP C32' }]),
  'modular-1p': record('modular-1p', 406, 491, 'panel', [{ label: 'Marked rating', value: 'C32, 1P' }]),
  'modular-2p': record('modular-2p', 492, 456, 'panel', [{ label: 'Marked rating', value: 'C32, 2P' }]),
};

/** The enclosure and modular units contain MCBs, so they share the circuit breaker symbol. */
export const deviceKind = (key: ProductImageKey): DeviceKind => {
  const prefix = key.split('-')[0];
  return prefix === 'isolator' || prefix === 'rccb' || prefix === 'changeover' ? prefix : 'mcb';
};
