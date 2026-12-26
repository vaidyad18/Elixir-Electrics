import { ViewTransition } from 'react';
import { Link } from 'react-router';
import { deviceKind, productImages } from '../../data/images';
import { useEnquiry } from '../../hooks/useEnquiry';
import { paths } from '../../routes/paths';
import type { Product } from '../../types';
import { TravelArrow } from '../common/Button';
import { SwitchSymbol } from '../common/SwitchSymbol';
import { DeviceImage } from './DeviceImage';

/** The device on its rail, with name and actions below. The whole stage links to the product. */
export const ProductCard = ({ product, eager, headingLevel: Heading = 'h3' }: { product: Product; eager?: boolean; headingLevel?: 'h2' | 'h3' }) => {
  const { openEnquiry } = useEnquiry();
  const image = product.images[0];
  return (
    <article className="product-card group">
      <div className="product-stage modules">
        {productImages[image.key].mount === 'rail' && <div className="rail" />}
        <SwitchSymbol kind={deviceKind(image.key)} className="absolute top-0 left-6 h-24 w-auto text-ink/70 md:h-28" />
        <ViewTransition name={`device-${product.slug}`} share="device-morph" default="none">
          <DeviceImage image={image} eager={eager} decorative className="product-device" />
        </ViewTransition>
      </div>
      <div className="flex grow flex-col px-5 pt-5 pb-6 md:px-6">
        <Heading className="text-xl leading-snug md:text-2xl">
          {/* Stretched over the card, so the stage is clickable too. */}
          <Link to={paths.product(product.slug)} className="after:absolute after:inset-0 after:content-['']">{product.name}</Link>
        </Heading>
        {product.description !== product.name && (
          <p className="mt-2 max-w-[46ch] text-base leading-normal text-steel">{product.description}</p>
        )}
        <div className="mt-auto flex items-center justify-between pt-5 font-semibold">
          <span aria-hidden="true" className="flex items-center gap-2.5 text-green">View product <TravelArrow /></span>
          <button type="button" aria-label={`Enquire about ${product.name}`} onClick={() => openEnquiry(product.name)} className="text-link relative z-1 py-1.5">
            Enquire
          </button>
        </div>
      </div>
    </article>
  );
};
