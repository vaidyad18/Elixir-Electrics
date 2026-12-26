import type { ComponentProps } from 'react';
import { Link } from 'react-router';

const styles = {
  primary: 'bg-lime text-ink-deep hover:bg-lime-light',
  dark: 'bg-ink text-white hover:bg-ink-deep',
  outline: 'border border-current hover:bg-ink hover:text-white hover:border-ink',
  outlineDark: 'border border-white/50 text-white hover:bg-white hover:text-ink',
};
const base =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-sm px-6 py-3 text-base leading-tight font-semibold transition-colors disabled:cursor-wait disabled:opacity-70';

export type ButtonVariant = keyof typeof styles;
interface Variant { variant?: ButtonVariant }

const cx = (variant: ButtonVariant, className = '') => `${base} ${styles[variant]} ${className}`;

export const Button = ({ variant = 'primary', className, type = 'button', ...rest }: ComponentProps<'button'> & Variant) => (
  <button type={type} className={cx(variant, className)} {...rest} />
);
export const ButtonLink = ({ variant = 'primary', className, ...rest }: ComponentProps<typeof Link> & Variant) => (
  <Link className={cx(variant, className as string)} {...rest} />
);
export const ButtonAnchor = ({ variant = 'primary', className, ...rest }: ComponentProps<'a'> & Variant) => (
  <a className={cx(variant, className)} {...rest} />
);
