import { createElement, type ComponentPropsWithoutRef, type CSSProperties } from 'react';
import { useReveal } from '../../hooks/useReveal';

type Tag = 'div' | 'section' | 'ul' | 'ol' | 'li' | 'p' | 'dl' | 'span';
/** rise: text and blocks. stagger: children one after another. wipe: images. trace: line drawings. clip: modules snapping onto a rail. */
type Variant = 'rise' | 'stagger' | 'wipe' | 'trace' | 'clip';
type Props = ComponentPropsWithoutRef<'div'> & { as?: Tag; variant?: Variant; delay?: number };

export const Reveal = ({ as = 'div', variant = 'rise', delay = 0, className = '', style, ...rest }: Props) => {
  const ref = useReveal<HTMLElement>();
  return createElement(as, {
    ...rest,
    ref,
    className: `r-${variant} ${className}`,
    style: { ...style, '--delay': `${delay}ms` } as CSSProperties,
  });
};
