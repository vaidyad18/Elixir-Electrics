import { useState } from 'react';
import { productImages } from '../../data/images';
import type { Product } from '../../types';
import { RatingPlate } from '../common/RatingPlate';
import { DeviceImage } from './DeviceImage';

export const ProductGallery = ({ product }: { product: Product }) => {
  const [index, setIndex] = useState(0);
  const image = product.images[index] ?? product.images[0];
  const { mount, markings } = productImages[image.key];
  return (
    <div>
      <div className="relative flex h-[22rem] items-center justify-center bg-panel sm:h-[30rem] lg:h-[36rem]">
        {mount === 'rail' && <div className="rail" />}
        <DeviceImage key={image.key} image={image} eager className="h-[74%] w-auto max-w-[86%]" />
      </div>
      {product.images.length > 1 && (
        <ul className="mt-3 flex gap-3" aria-label="Photographs">
          {product.images.map((im, i) => (
            <li key={im.key}>
              <button
                type="button"
                aria-label={`Show photograph: ${im.alt}`}
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
                className={`flex size-24 items-center justify-center border-2 bg-panel ${i === index ? 'border-ink' : 'border-transparent hover:border-line'}`}
              >
                <DeviceImage image={im} decorative className="h-16 w-auto" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="mt-8 max-w-md">
        <h2 className="mb-3 text-lg">Printed on the unit shown</h2>
        <RatingPlate rows={markings} />
        <p className="mt-3 text-[0.9375rem] text-steel">
          Read from the photograph above. For other ratings and full technical data, send an enquiry.
        </p>
      </div>
    </div>
  );
};
