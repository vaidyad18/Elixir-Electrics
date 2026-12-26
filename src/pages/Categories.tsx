import { Link } from 'react-router';
import { TravelArrow } from '../components/common/Button';
import { PageHeader } from '../components/common/PageHeader';
import { SwitchSymbol } from '../components/common/SwitchSymbol';
import { Reveal } from '../components/motion/Reveal';
import { DeviceImage } from '../components/products/DeviceImage';
import { categories } from '../data/categories';
import { deviceKind, productImages } from '../data/images';
import { productsInCategory } from '../data/products';
import { paths } from '../routes/paths';

const tones = ['bg-ink text-white on-dark', 'bg-lime text-ink-deep [--hairline:rgb(41_49_51/0.13)]', 'bg-panel', 'bg-white'];

/** Full-width bands. The device changes side and the ground changes tone from one to the next. */
export const Categories = () => (
  <>
    <PageHeader title="Categories" trail={[{ label: 'Categories' }]} />
    <ul>
      {categories.map((c, i) => {
        const flip = i % 2 === 1;
        return (
          <li key={c.slug}>
            <Link to={paths.category(c.slug)} className={`category-band modules group relative isolate block overflow-hidden -outline-offset-8 ${tones[i % tones.length]}`}>
              <div className="shell relative grid items-center gap-x-10 gap-y-7 py-12 md:min-h-[29rem] md:grid-cols-12">
                <div className={`relative flex justify-center md:col-span-5 md:row-start-1 ${flip ? 'md:col-start-1' : 'md:col-start-8'}`}>
                  {productImages[c.image.key].mount === 'rail' && <div className={`rail band-rail ${flip ? 'band-rail-left' : ''}`} />}
                  <SwitchSymbol kind={deviceKind(c.image.key)} className={`absolute -top-12 h-28 w-auto md:-top-24 md:h-36 ${flip ? 'right-0' : 'left-0'}`} />
                  <DeviceImage image={c.image} decorative eager={i === 0} className="band-device h-60 w-auto md:h-88" />
                </div>
                <Reveal className={`category-plate md:row-start-1 ${flip ? 'md:col-start-7 md:col-end-13' : 'md:col-start-1 md:col-end-8'}`}>
                  <h2 className="text-[1.75rem] leading-[1.08] md:text-[2.75rem]">{c.name}</h2>
                  <p className="mt-4 max-w-[44ch] text-lg leading-snug">{productsInCategory(c.slug).map((p) => p.name).join(', ')}</p>
                  <TravelArrow className="mt-6 size-9" />
                </Reveal>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  </>
);
