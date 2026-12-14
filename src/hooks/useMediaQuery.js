import { useState, useEffect } from 'react';

export function useMediaQuery(query) {
  const [match, setMatch] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mql = window.matchMedia(query);
    const handler = (e) => setMatch(e.matches);
    mql.addEventListener('change', handler);
    setMatch(mql.matches);
    return () => mql.removeEventListener('change', handler);
  }, [query]);
  return match;
}

export const useIsMobile = () => useMediaQuery('(max-width: 768px)');
export const useIsTablet = () => useMediaQuery('(max-width: 1100px)');