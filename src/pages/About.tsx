import { PageHeader } from '../components/common/PageHeader';
import { RatingPlate } from '../components/common/RatingPlate';
import { DeviceImage } from '../components/products/DeviceImage';
import { coreCompetence, facility, features, profile, qualityPolicy } from '../data/company';
import { ranges } from '../data/products';

const RuledList = ({ items }: { items: readonly string[] }) => (
  <ul className="border-t border-line">
    {items.map((x) => <li key={x} className="border-b border-line py-3 text-lg leading-snug">{x}</li>)}
  </ul>
);

export const About = () => (
  <>
    <PageHeader title="About us" trail={[{ label: 'About us' }]} />
    <section className="shell grid gap-x-20 gap-y-6 py-16 md:py-24 lg:grid-cols-[1fr_2.2fr]">
      <h2 className="title">Company profile</h2>
      <p className="text-[1.375rem] leading-normal md:text-[1.75rem] md:leading-[1.42]">{profile}</p>
    </section>

    <div className="device-row relative overflow-hidden bg-panel py-10">
      <div className="rail" />
      <div className="shell relative flex items-center justify-center gap-[clamp(0.25rem,1.5vw,2.75rem)] lg:justify-between">
        {ranges[0]?.devices.map((d) => <DeviceImage key={d.image.key} image={d.image} className="w-auto" style={{ height: 'var(--device)' }} />)}
      </div>
    </div>

    <section className="on-dark bg-ink text-white">
      <div className="shell grid gap-x-20 gap-y-6 py-16 md:py-24 lg:grid-cols-[1fr_2.2fr]">
        <h2 className="title">Quality policy</h2>
        <p className="text-[1.5rem] leading-snug font-medium md:text-[2.125rem]">{qualityPolicy}</p>
      </div>
    </section>

    <section className="shell grid gap-x-20 gap-y-10 py-16 md:py-24 lg:grid-cols-[1.15fr_1fr]">
      <div>
        <h2 className="title">Product manufacturing unit</h2>
        <h3 className="mt-7 text-lg">Unit of</h3>
        <p className="mt-1 text-xl leading-relaxed font-medium">{facility.manufactures.join(' / ')}</p>
        {facility.paragraphs.map((p) => <p key={p} className="mt-5 max-w-[62ch]">{p}</p>)}
        <h3 className="mt-7 text-lg">Engineering disciplines covered</h3>
        <p className="mt-1 max-w-[62ch]">{facility.disciplines.join(', ')} and others</p>
      </div>
      <div className="self-start"><RatingPlate rows={facility.figures} size="lg" /></div>
    </section>

    <section className="shell grid gap-x-20 gap-y-14 pb-18 md:pb-28 lg:grid-cols-2">
      <div>
        <h2 className="title">Core competence and business areas</h2>
        <p className="mt-4 mb-7 max-w-[52ch]">Currently the company is engaged in manufacturing low voltage components, switchgear and protection devices such as:</p>
        <RuledList items={coreCompetence} />
      </div>
      <div>
        <h2 className="title mb-7">Features</h2>
        <RuledList items={features} />
      </div>
    </section>
  </>
);
