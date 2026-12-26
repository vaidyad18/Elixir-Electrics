import type { Product } from '../../types';
import { DeviceImage } from './DeviceImage';

interface Props { products: readonly Product[]; value: string; onChange: (value: string) => void }

/** Toggles product names in a comma-separated text field, which stays editable by hand. */
export const ProductPicker = ({ products, value, onChange }: Props) => {
  const chosen = value.split(',').map((s) => s.trim()).filter(Boolean);
  const toggle = (name: string) =>
    onChange((chosen.includes(name) ? chosen.filter((c) => c !== name) : [...chosen, name]).join(', '));
  return (
    <fieldset className="mb-4 sm:col-span-2">
      <legend className="mb-3 text-xl font-semibold">Products you can ask about</legend>
      <div className="grid grid-cols-2 border-t border-l border-line lg:grid-cols-4">
        {products.map((p) => (
          <button key={p.slug} type="button" aria-pressed={chosen.includes(p.name)} onClick={() => toggle(p.name)} className="picker">
            <span className="flex h-28 items-center justify-center"><DeviceImage image={p.images[0]} decorative className="picker-device h-24 w-auto" /></span>
            <span className="mt-3 block text-[0.9375rem] leading-snug font-semibold">{p.name}</span>
          </button>
        ))}
      </div>
    </fieldset>
  );
};
