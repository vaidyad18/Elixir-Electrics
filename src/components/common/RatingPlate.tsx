import { Reveal } from '../motion/Reveal';

interface Row { label: string; value: string; unit?: string }

/** A ruled table in the manner of an equipment nameplate. Rows arrive one after another. */
export const RatingPlate = ({ rows, size = 'md' }: { rows: readonly Row[]; size?: 'md' | 'lg' }) => (
  <Reveal as="dl" variant="stagger" className="rating rounded-md border-2 border-ink bg-paper">
    {rows.map((r, i) => (
      <div
        key={r.label}
        className={`grid grid-cols-[minmax(7rem,2fr)_3fr] items-baseline gap-x-4 px-5 ${i ? 'border-t border-ink/25' : ''} ${size === 'lg' ? 'py-4 md:px-7 md:py-5' : 'py-3'}`}
      >
        <dt className="text-steel">{r.label}</dt>
        <dd className={size === 'lg' ? 'text-[2rem] leading-none font-semibold md:text-[2.5rem]' : 'text-2xl leading-tight font-semibold'}>
          {r.value}
          {r.unit && <span className="mt-1.5 block text-base font-normal text-steel">{r.unit}</span>}
        </dd>
      </div>
    ))}
  </Reveal>
);
