import { useState, type CSSProperties } from 'react';
import { Link } from 'react-router';
import { categories } from '../../data/categories';
import { deviceKind, productImages } from '../../data/images';
import { productsInCategory } from '../../data/products';
import { paths } from '../../routes/paths';
import { TravelArrow } from '../common/Button';
import { SwitchSymbol } from '../common/SwitchSymbol';
import { Reveal } from '../motion/Reveal';
import { SplitHeading } from '../motion/SplitHeading';
import { DeviceImage } from '../products/DeviceImage';

/** Category names at display size. On wide screens the stage beside them shows whichever is under the pointer or focused. */
export const CategoryStage = () => {
  const [active, setActive] = useState(0);
  const current = categories[active]!;
  const onRail = productImages[current.image.key].mount === 'rail';
  return (
    <section className="on-dark relative overflow-hidden bg-ink-deep text-white">
      <div className="grid lg:grid-cols-[1.35fr_1fr]">
        <div className="py-18 pr-[clamp(1.25rem,4vw,3.5rem)] pl-[max(clamp(1.25rem,4vw,3.5rem),calc((100vw-86rem)/2+3.5rem))] md:py-28">
          <div className="mb-10 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
            <SplitHeading className="title">Our categories</SplitHeading>
            <Link to={paths.categories} className="text-link py-1.5 font-semibold">View all categories</Link>
          </div>
          <Reveal as="ul" variant="stagger" className="border-t border-white/20">
            {categories.map((c, i) => (
              <li key={c.slug} className="border-b border-white/20" onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)}>
                <Link to={paths.category(c.slug)} data-active={i === active || undefined} className="category-row group">
                  <DeviceImage image={c.image} decorative className="h-18 w-18 shrink-0 lg:hidden" />
                  <span className="grow">
                    <h3 className="text-[1.25rem] leading-tight md:text-[1.625rem]">{c.name}</h3>
                    <span className="mt-1.5 block text-base leading-snug text-white/75">{productsInCategory(c.slug).map((p) => p.name).join(', ')}</span>
                  </span>
                  <TravelArrow className="size-6 text-lime md:size-7" />
                </Link>
              </li>
            ))}
          </Reveal>
        </div>
        <div aria-hidden="true" className="modules relative hidden bg-lime lg:block" style={{ '--hairline': 'rgb(41 49 51 / 0.13)' } as CSSProperties}>
          <div className="sticky top-20 flex h-[calc(100vh-5rem)] max-h-[60rem] items-center justify-center overflow-hidden text-ink-deep">
            <div className={`rail transition-opacity duration-300 ${onRail ? 'opacity-100!' : 'opacity-0!'}`} style={{ '--rail': '7rem' } as CSSProperties} />
            <div key={current.slug} className="contents">
              <SwitchSymbol kind={deviceKind(current.image.key)} state="closed" className="absolute top-0 left-10 h-44 w-auto animate-[fade-in_340ms_var(--ease-out)]" />
              <DeviceImage image={current.image} decorative className="h-[min(26rem,56vh)] w-auto max-w-[78%] animate-[clip-on_480ms_var(--ease-snap)] drop-shadow-2xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
