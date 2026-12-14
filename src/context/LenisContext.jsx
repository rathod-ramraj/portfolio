import { createContext, useContext } from 'react';

export const LenisContext = createContext({
  lenis: null,
  stopScroll: () => {},
  startScroll: () => {},
  scrollToTarget: () => {},
});

export function useLenis() {
  return useContext(LenisContext);
}
