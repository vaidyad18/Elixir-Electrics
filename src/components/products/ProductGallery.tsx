import { ArrowLeft, ArrowRight, Expand, X } from 'lucide-react';
import { useRef, useState, ViewTransition, type CSSProperties } from 'react';
import { deviceKind, productImages } from '../../data/images';
import type { Product } from '../../types';
import { SwitchSymbol } from '../common/SwitchSymbol';
import { DeviceImage } from './DeviceImage';

const round = 'flex size-12 items-center justify-center bg-white text-ink transition-colors hover:bg-ink hover:text-white';

interface Props { product: Product; index: number; onSelect: (index: number) => void }

/** Large stage with thumbnails, and an enlarged view in a dialog. The chosen photograph is owned by the page. */
export const ProductGallery = ({ product, index, onSelect }: Props) => {
  const lightbox = useRef<HTMLDialogElement>(null);
  const [moved, setMoved] = useState(false);
  const { images } = product;
  const image = images[index] ?? images[0];
  const { mount, width, height } = productImages[image.key];
  const show = (i: number) => { setMoved(true); onSelect((i + images.length) % images.length); };
  const step = images.length > 1 && (
    <>
      <button type="button" aria-label="Previous photograph" onClick={() => show(index - 1)} className={round}><ArrowLeft aria-hidden="true" /></button>
      <button type="button" aria-label="Next photograph" onClick={() => show(index + 1)} className={round}><ArrowRight aria-hidden="true" /></button>
    </>
  );

  return (
    <div className="modules relative flex h-[25rem] items-center justify-center overflow-hidden bg-panel sm:h-[clamp(20rem,80svh,34rem)] lg:h-full" style={{ '--rail': '26%' } as CSSProperties}>
      {mount === 'rail' && <div className="rail animate-[fade-in_340ms]" />}
      <SwitchSymbol key={`symbol-${image.key}`} kind={deviceKind(image.key)} state="closed" className="contact-close absolute top-0 left-[8%] h-28 w-auto text-ink/70 lg:h-44" />
      <button type="button" aria-label="Enlarge photograph" onClick={() => lightbox.current?.showModal()} className="gallery-open group absolute inset-0 grid cursor-zoom-in place-items-center -outline-offset-8">
        <ViewTransition name={`device-${product.slug}`} share="device-morph" default="none">
          <DeviceImage
            key={image.key}
            image={image}
            eager
            className={`gallery-device ${moved ? 'animate-[clip-on_480ms_var(--ease-snap)]' : ''}`}
          />
        </ViewTransition>
        <span className={`${round} absolute right-4 bottom-4 lg:bottom-14 group-hover:bg-ink group-hover:text-white`}><Expand aria-hidden="true" /></span>
      </button>
      {images.length > 1 && (
        <ul className="absolute bottom-4 left-4 flex lg:bottom-14 gap-2" aria-label="Photographs">
          {images.map((im, i) => (
            <li key={im.key}>
              <button
                type="button"
                aria-label={`Show photograph: ${im.alt}`}
                aria-pressed={i === index}
                onClick={() => { if (i !== index) show(i); }}
                className="thumb group flex size-18 items-center justify-center bg-white md:size-22"
              >
                <DeviceImage image={im} decorative className="h-12 w-auto transition-transform duration-300 group-hover:scale-110 md:h-16" />
              </button>
            </li>
          ))}
        </ul>
      )}

      <dialog
        ref={lightbox}
        aria-label={`Enlarged photograph: ${product.name}`}
        onClick={(e) => { if (!(e.target as Element).closest('button')) e.currentTarget.close(); }}
        onKeyDown={(e) => { if (images.length > 1 && e.key === 'ArrowRight') show(index + 1); if (images.length > 1 && e.key === 'ArrowLeft') show(index - 1); }}
        className="lightbox m-auto h-dvh max-h-none w-screen max-w-none bg-panel p-0"
      >
        <div className="flex h-full items-center justify-center p-6 pb-24">
          <DeviceImage
            key={image.key}
            image={image}
            className={`h-auto max-h-full w-auto max-w-full ${moved ? 'animate-[clip-on_480ms_var(--ease-snap)]' : ''}`}
            style={{ height: `min(80dvh, ${(92 * height) / width}vw, 52rem)` }}
          />
        </div>
        <p className="absolute bottom-6 left-6 max-w-[55%] text-base leading-snug">{image.alt}</p>
        <div className="absolute right-6 bottom-6 flex gap-2">{step}</div>
        <button type="button" aria-label="Close enlarged photograph" onClick={() => lightbox.current?.close()} className={`${round} absolute top-6 right-6`}><X aria-hidden="true" /></button>
      </dialog>
    </div>
  );
};
