import type { CSSProperties } from 'react';
import { productImages } from '../../data/images';
import type { ProductImage } from '../../types';

interface Props { image: ProductImage; className?: string; style?: CSSProperties; eager?: boolean; decorative?: boolean }

export const DeviceImage = ({ image, className = '', style, eager, decorative }: Props) => {
  const { src, width, height } = productImages[image.key];
  return (
    <img
      src={src}
      width={width}
      height={height}
      alt={decorative ? '' : image.alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
      className={`relative object-contain ${className}`}
      style={style}
    />
  );
};
