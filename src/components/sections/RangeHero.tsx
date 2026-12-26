import { useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { Link } from 'react-router';
import { productImages } from '../../data/images';
import { ranges } from '../../data/products';
import { useEnquiry } from '../../hooks/useEnquiry';
import { paths } from '../../routes/paths';
import { Button, ButtonLink } from '../common/Button';
import { DeviceImage } from '../products/DeviceImage';

/** The original four-slide banner, as four ranges clipped to one DIN rail. The visitor changes range; nothing auto-advances. */
export const RangeHero = () => {
  const { openEnquiry } = useEnquiry();
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const range = ranges[active] ?? ranges[0]!;

  const select = (i: number) => { setActive(i); setTouched(true); };
  const onKeyDown = (e: KeyboardEvent) => {
    const last = ranges.length - 1;
    const next = { ArrowRight: active === last ? 0 : active + 1, ArrowLeft: active === 0 ? last : active - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    select(next);
    tabs.current[next]?.focus();
  };

  return (
    <section className="overflow-hidden bg-panel" aria-label="Introduction">
      <div className="shell grid items-end gap-x-16 gap-y-6 pt-9 pb-7 md:pt-12 lg:grid-cols-[1.75fr_1fr]">
        <h1 className="display-hero">MCBs, isolators, changeovers and RCCBs, made in New Delhi since 2001</h1>
        <div>
          <p className="lead text-steel">
            Elixir Engineering &amp; Electrical Industries manufactures V-Safe low voltage switchgear at Mundka, with capacity for 5.0+ lakh MCB poles a month, catering to OEMs and export.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button onClick={() => openEnquiry()}>Send an enquiry</Button>
            <ButtonLink to={paths.products} variant="outline">View products</ButtonLink>
          </div>
        </div>
      </div>

      <div id="range-panel" role="tabpanel" aria-labelledby={`range-${range.id}`}>
        <div className="relative device-row" style={{ height: 'calc(var(--device) + 2.5rem)' }}>
          <div className="rail" style={{ '--rail': '26%' } as CSSProperties} />
          <ul key={range.id} className={`shell flex h-full items-center justify-center ${range.devices.length > 2 ? 'gap-[clamp(0.25rem,1.5vw,2.75rem)] lg:justify-between lg:px-[8%]' : 'gap-[10vw]'}`}>
            {range.devices.map((d, i) => (
              <li key={d.image.key} className={`relative ${touched ? 'clip-on' : ''}`} style={{ animationDelay: `${i * 70}ms` }}>
                <DeviceImage image={d.image} eager={!touched} className="w-auto" style={{ height: 'var(--device)' }} />
                <p className="rating absolute top-full left-1/2 -translate-x-1/2 pt-1 text-center text-base leading-tight whitespace-nowrap sm:text-lg">
                  {d.poles}
                  <span className="hidden text-steel sm:inline">, marked {productImages[d.image.key].markings[0]?.value}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
        <div className="shell flex flex-wrap items-baseline justify-between gap-x-10 gap-y-1 pt-7 pb-5 sm:pt-8">
          <h2 className="text-xl md:text-2xl">{range.heading}</h2>
          <Link to={paths.category(range.categorySlug)} className="text-link py-1 font-semibold">View this category</Link>
        </div>
      </div>

      <div role="tablist" aria-label="Product range" onKeyDown={onKeyDown} className="grid grid-cols-4 border-t border-ink/20">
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
            className={`min-h-16 border-t-4 px-1 text-[0.9375rem] font-semibold -outline-offset-4 transition-colors sm:text-lg ${i ? 'border-l border-l-ink/20' : ''} ${i === active ? 'border-t-lime bg-white' : 'border-t-transparent hover:bg-panel-deep'}`}
          >
            {r.name}
          </button>
        ))}
      </div>
    </section>
  );
};
