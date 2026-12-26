import { Fragment, type CSSProperties } from 'react';
import { useReveal } from '../../hooks/useReveal';

interface Props {
  children: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  className?: string;
  id?: string;
  /** Plays as soon as the page paints, for headings at the top of a page. */
  onLoad?: boolean;
}

/** Words rise out of a mask, one after another. The text stays ordinary text for readers and search engines. */
export const SplitHeading = ({ children, as: Tag = 'h2', className = '', id, onLoad }: Props) => {
  const ref = useReveal<HTMLHeadingElement>();
  return (
    <Tag id={id} ref={onLoad ? undefined : ref} className={`split ${onLoad ? 'split-load' : ''} ${className}`}>
      {children.split(' ').map((word, i) => (
        <Fragment key={i}>
          {i > 0 && ' '}
          <span className="split-word" style={{ '--i': i } as CSSProperties}><span>{word}</span></span>
        </Fragment>
      ))}
    </Tag>
  );
};
