import type { CSSProperties, ReactNode } from 'react';
import { productImages } from '../../data/images';
import type { ProductImage } from '../../types';
import { SplitHeading } from '../motion/SplitHeading';
import { DeviceImage } from '../products/DeviceImage';
import { Breadcrumbs, type Crumb } from './Breadcrumbs';

const tones = {
  ink: 'on-dark bg-ink text-white [--muted:rgb(255_255_255/0.82)]',
  panel: 'bg-panel [--muted:var(--color-steel)]',
  lime: 'bg-lime text-ink-deep [--muted:var(--color-ink-deep)] [--hairline:rgb(41_49_51/0.13)]',
};

interface Props {
  title: string;
  trail: Crumb[];
  children?: ReactNode;
  tone?: keyof typeof tones;
  /** Devices standing on the rail to the right of the title. */
  devices?: ProductImage[];
}

/** Title band. With devices, a rail runs across the band and the devices clip on to it. */
export const PageHeader = ({ title, trail, children, tone = 'panel', devices = [] }: Props) => {
  const onRail = devices.some((d) => productImages[d.key].mount === 'rail');
  return (
    <div className={`modules relative isolate overflow-hidden ${tones[tone]}`}>
      <div className={`shell grid gap-x-10 pt-6 ${devices.length ? 'lg:min-h-[27rem] lg:grid-cols-[1.35fr_1fr]' : ''}`}>
        <div className="flex flex-col pb-10 md:pb-14">
          <Breadcrumbs trail={trail} />
          <SplitHeading as="h1" onLoad className={`mt-10 lg:mt-auto lg:pt-16 ${title.length > 20 ? 'display' : title.length > 12 ? 'display-lg' : 'display-xl'}`}>{title}</SplitHeading>
          {children && <div className="lead on-load mt-5 max-w-[42rem] text-(--muted)" style={{ '--delay': '220ms' } as CSSProperties}>{children}</div>}
        </div>
        {devices.length > 0 && (
          <div className="relative flex h-56 items-center justify-center gap-6 md:h-72 lg:h-auto lg:gap-10">
            {onRail && <div className="rail header-rail animate-[grow-x_1000ms_var(--ease-out)_backwards]" />}
            {devices.map((d, i) => (
              <DeviceImage
                key={d.key}
                image={d}
                decorative
                eager
                className="h-44 w-auto animate-[clip-on_520ms_var(--ease-snap)_backwards] drop-shadow-2xl md:h-60 lg:h-76"
                style={{ animationDelay: `${300 + i * 90}ms` }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
