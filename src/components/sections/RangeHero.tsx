import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';
import { Link } from 'react-router';
import { deviceKind, productImages } from '../../data/images';
import { ranges } from '../../data/products';
import { useEnquiry } from '../../hooks/useEnquiry';
import { paths } from '../../routes/paths';
import type { DeviceRange } from '../../types';
import { Button, ButtonLink, TravelArrow } from '../common/Button';
import { SwitchSymbol } from '../common/SwitchSymbol';
import { SplitHeading } from '../motion/SplitHeading';
import { DeviceImage } from '../products/DeviceImage';

/** Width axis and size that make each range name fill the stage. */
const lettering: Record<string, CSSProperties> = {
  mcb: { fontStretch: '125%', '--fit': 0.33 },
  isolator: { fontStretch: '78%', '--fit': 0.233 },
  changeover: { fontStretch: '62%', '--fit': 0.206 },
  rccb: { fontStretch: '112%', '--fit': 0.292 },
} as Record<string, CSSProperties>;

const RangeName = ({ range, motion }: { range: DeviceRange; motion: string }) => (
  <div aria-hidden="true" className="hero-word" style={lettering[range.id]}><span className={motion}>{range.name}</span></div>
);

const rowClass = (range: DeviceRange) =>
  `shell absolute inset-0 flex items-center justify-center ${range.devices.length > 2 ? 'gap-[clamp(0.25rem,1.5vw,2.75rem)] lg:justify-between lg:px-[9%]' : 'gap-[8vw]'}`;

/**
 * The original four-slide banner as one stage: the range name at full width, its devices clipped to the rail in front.
 * The visitor changes range; nothing advances by itself.
 */
export const RangeHero = () => {
  const { openEnquiry } = useEnquiry();
  const [{ active, previous }, setView] = useState<{ active: number; previous?: number }>({ active: 0 });
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const range = ranges[active] ?? ranges[0]!;
  const leaving = previous === undefined ? undefined : ranges[previous];

  const select = (i: number) => { if (i !== active) setView({ active: i, previous: active }); };
  const onKeyDown = (e: KeyboardEvent) => {
    const last = ranges.length - 1;
    const next = { ArrowRight: active === last ? 0 : active + 1, ArrowLeft: active === 0 ? last : active - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    select(next);
    tabs.current[next]?.focus();
  };
  /** Mouse only: the name and the devices shift by different amounts, which separates them in depth. */
  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    e.currentTarget.style.setProperty('--px', String(e.clientX / window.innerWidth - 0.5));
  };

  return (
    <section onPointerMove={onPointerMove} className="hero on-dark modules relative isolate flex flex-col overflow-hidden bg-ink text-white" aria-label="Introduction">
      <div className="shell grid items-end gap-x-16 gap-y-4 pt-7 pb-3 lg:grid-cols-[1.5fr_1fr]">
        <SplitHeading as="h1" onLoad className="display-hero">MCBs, isolators, changeovers and RCCBs, made in New Delhi since 2001</SplitHeading>
        <div className="on-load" style={{ '--delay': '260ms' } as CSSProperties}>
          <p className="text-base leading-normal text-white/85">
            Elixir Engineering &amp; Electrical Industries manufactures V-Safe low voltage switchgear at Mundka, with capacity for 5.0+ lakh MCB poles a month, catering to OEMs and export.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button arrow onClick={() => openEnquiry()}>Send an enquiry</Button>
            <ButtonLink to={paths.products} variant="outline">View products</ButtonLink>
          </div>
        </div>
      </div>

      <div className="hero-stage relative grow">
        <div className="hero-depth-back absolute inset-0">
          {leaving && <RangeName key={`${leaving.id}-out`} range={leaving} motion="hero-word-out" />}
          <RangeName key={range.id} range={range} motion="hero-word-in" />
        </div>
        <div className="rail animate-[grow-x_1100ms_var(--ease-out)_backwards]" style={{ '--rail': 'calc(var(--device) * 0.27)', opacity: 1, transformOrigin: 'left' } as CSSProperties} />
        {leaving && (
          <ul key={`${leaving.id}-out`} aria-hidden="true" className={`${rowClass(leaving)} pointer-events-none`}>
            {leaving.devices.map((d, i) => (
              <li key={d.image.key} className="animate-[clip-off_200ms_ease-in_forwards]" style={{ animationDelay: `${i * 30}ms` }}>
                <DeviceImage image={d.image} decorative className="hero-device w-auto" />
              </li>
            ))}
          </ul>
        )}
        <div id="range-panel" role="tabpanel" aria-labelledby={`range-${range.id}`} className="hero-depth-front absolute inset-0">
          <ul key={range.id} className={rowClass(range)}>
            {range.devices.map((d, i) => (
              <li key={d.image.key} className="relative animate-[clip-on_520ms_var(--ease-snap)_backwards]" style={{ animationDelay: `${(leaving ? 160 : 480) + i * 80}ms` }}>
                <DeviceImage image={d.image} eager={!leaving} className="hero-device w-auto" />
                <p className="rating absolute top-full left-1/2 mt-2 -translate-x-1/2 bg-ink-deep px-1 py-1 text-center text-[0.8125rem] leading-tight xs:px-2 xs:text-base whitespace-nowrap">
                  {d.poles}
                  <span className="hero-marking">, marked {productImages[d.image.key].markings[0]?.value}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative grid border-t border-white/25 bg-ink lg:grid-cols-[1.15fr_2.4fr]">
        <Link to={paths.category(range.categorySlug)} className="group flex items-center justify-between gap-4 px-[clamp(1.25rem,4vw,3.5rem)] py-3 transition-colors hover:bg-ink-deep lg:py-0">
          <span>
            <span key={range.id} className="block text-base leading-snug font-semibold animate-[rise-in_340ms_var(--ease-out)]">{range.heading}</span>
            <span className="text-link text-[0.9375rem]">View this category</span>
          </span>
          <TravelArrow className="size-6 text-lime" />
        </Link>
        <div role="tablist" aria-label="Product range" onKeyDown={onKeyDown} className="grid grid-cols-4 border-t border-white/25 lg:border-t-0">
          {ranges.map((r, i) => (
            <button
              key={r.id}
              ref={(el) => { tabs.current[i] = el; }}
              id={`range-${r.id}`}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-controls="range-panel"
              tabIndex={i === active ? 0 : -1}
              onClick={() => select(i)}
              className={`hero-tab group flex min-h-18 flex-col items-center justify-center gap-1 border-white/25 px-0.5 text-[clamp(0.75rem,3.6vw,0.875rem)] font-semibold -outline-offset-4 sm:flex-row sm:gap-3 sm:text-base lg:border-l ${i ? 'border-l' : ''}`}
            >
              <SwitchSymbol kind={deviceKind(r.devices[0]!.image.key)} state={i === active ? 'closed' : 'auto'} className="h-9 w-auto sm:h-12" />
              {r.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
