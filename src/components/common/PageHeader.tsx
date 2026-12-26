import type { ReactNode } from 'react';
import { Breadcrumbs, type Crumb } from './Breadcrumbs';

interface Props { title: string; trail: Crumb[]; children?: ReactNode }

export const PageHeader = ({ title, trail, children }: Props) => (
  <div className="bg-panel">
    <div className="shell pt-6 pb-10 md:pb-14">
      <Breadcrumbs trail={trail} />
      <h1 className="display mt-8 md:mt-12">{title}</h1>
      {children && <div className="lead mt-5 max-w-[42rem] text-steel">{children}</div>}
    </div>
  </div>
);
