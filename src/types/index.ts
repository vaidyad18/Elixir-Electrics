export interface ProductImage {
  /** Key into the product image registry in `src/data/images.ts`. */
  key: ProductImageKey;
  alt: string;
}

export type ProductImageKey =
  | 'mcb-1p' | 'mcb-2p' | 'mcb-3p' | 'mcb-4p'
  | 'isolator-2p' | 'isolator-4p'
  | 'changeover-2p' | 'changeover-4p'
  | 'rccb-2p' | 'rccb-4p'
  | 'dp-enclosure' | 'modular-1p' | 'modular-2p';

/** Type of switching device, used to choose its diagram symbol. */
export type DeviceKind = 'mcb' | 'isolator' | 'rccb' | 'changeover';

export interface Marking {
  label: string;
  value: string;
}

export interface Category {
  slug: string;
  name: string;
  image: ProductImage;
}

export interface Product {
  slug: string;
  name: string;
  description: string;
  images: [ProductImage, ...ProductImage[]];
  /** First entry is the category shown in breadcrumbs. */
  categories: [string, ...string[]];
}

export interface DeviceRange {
  id: string;
  name: string;
  heading: string;
  categorySlug: string;
  devices: { image: ProductImage; poles: string }[];
}
