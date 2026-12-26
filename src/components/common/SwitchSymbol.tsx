import type { DeviceKind } from '../../types';

interface Props {
  kind: DeviceKind;
  /** "auto" closes when the nearest `.group` is hovered or focused. */
  state?: 'open' | 'closed' | 'auto';
  className?: string;
}

/**
 * Single-line diagram symbols (IEC 60617 style): circuit breaker, isolator, residual current device, changeover.
 * The contact is drawn open and closes on interaction.
 * Width and height keep the drawing small if the stylesheet is missing or out of date; classes override them.
 */
export const SwitchSymbol = ({ kind, state = 'auto', className = '' }: Props) => (
  <svg viewBox="0 0 48 96" width="24" height="48" aria-hidden="true" className={`switch switch-${state} ${className}`} fill="none" stroke="currentColor" strokeWidth="2.5">
    {kind === 'changeover' ? <path d="M10 0v30M38 0v30" /> : <path d="M24 0v30" />}
    {kind === 'mcb' && <path d="m19 25 10 10m0-10L19 35" />}
    {kind === 'isolator' && <path d="M15 30h18" />}
    <path className={`switch-arm ${kind === 'changeover' ? 'switch-arm-two-way' : ''}`} d={kind === 'changeover' ? 'M24 64V29' : 'M24 64V31'} />
    <path d="M24 64v32" />
    {kind === 'rccb' && <><ellipse cx="24" cy="80" rx="12" ry="5" /><path strokeDasharray="3 3" d="M36 80h6V48H26" /></>}
    <circle cx="24" cy="64" r="2.5" fill="currentColor" stroke="none" />
  </svg>
);
