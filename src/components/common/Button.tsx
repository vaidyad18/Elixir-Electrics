import { ArrowRight } from 'lucide-react';
import type { ComponentProps } from 'react';
import { Link } from 'react-router';

const styles = { primary: 'btn-primary', outline: 'btn-outline', ink: 'btn-ink' };

export type ButtonVariant = keyof typeof styles;
interface Variant {
  variant?: ButtonVariant;
  /** Adds an arrow that travels on hover. */
  arrow?: boolean;
}

const cx = (variant: ButtonVariant, className = '') => `btn ${styles[variant]} ${className}`;

export const TravelArrow = ({ className = 'size-5' }: { className?: string }) => (
  <span aria-hidden="true" className={`travel-arrow ${className}`}><ArrowRight /><ArrowRight /></span>
);

export const Button = ({ variant = 'primary', arrow, className, type = 'button', children, ...rest }: ComponentProps<'button'> & Variant) => (
  <button type={type} className={cx(variant, className)} {...rest}>{children}{arrow && <TravelArrow />}</button>
);
export const ButtonLink = ({ variant = 'primary', arrow, className, children, ...rest }: ComponentProps<typeof Link> & Variant) => (
  <Link className={cx(variant, className as string)} {...rest}>{children}{arrow && <TravelArrow />}</Link>
);
export const ButtonAnchor = ({ variant = 'primary', arrow, className, children, ...rest }: ComponentProps<'a'> & Variant) => (
  <a className={cx(variant, className)} {...rest}>{children}{arrow && <TravelArrow />}</a>
);
