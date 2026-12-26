import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

/** False in prerendered HTML and the first client render, true afterwards. */
export const useHydrated = () => useSyncExternalStore(subscribe, () => true, () => false);
