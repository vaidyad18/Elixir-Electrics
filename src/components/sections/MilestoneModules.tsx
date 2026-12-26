import { milestones } from '../../data/company';
import { paths } from '../../routes/paths';
import { ButtonLink } from '../common/Button';
import { SwitchSymbol } from '../common/SwitchSymbol';
import { MeterNumber } from '../motion/MeterNumber';
import { Reveal } from '../motion/Reveal';
import { SplitHeading } from '../motion/SplitHeading';

/** Company figures as modules on a DIN rail. Each one clips on, closes its contact and lights up. */
export const MilestoneModules = () => (
  <section className="on-dark modules mt-12 overflow-hidden bg-ink py-12 text-white md:mt-16 md:py-16">
    <div className="shell grid items-center gap-x-14 gap-y-10 lg:grid-cols-[1fr_1.5fr]">
      <div>
        <SplitHeading className="home-title">We're thriving and building better products</SplitHeading>
        <ButtonLink arrow to={paths.distributorship} className="mt-6">Distributorship</ButtonLink>
      </div>
      <div className="relative">
        <div className="rail milestone-rail" />
        <dl className="milestones">
          {milestones.map((m, i) => (
            <Reveal key={m.label} variant="clip" delay={i * 180} className="milestone">
              <dt><SwitchSymbol kind="mcb" state="closed" className="milestone-switch" />{m.label}</dt>
              <dd className="figure-lg"><MeterNumber value={m.value} /></dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </div>
  </section>
);
