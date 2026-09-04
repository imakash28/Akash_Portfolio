import { useEffect, useState } from 'react';
import { fetchWithFallback } from '../lib/sanity';

/**
 * Loads content from Sanity (if configured) with an instant fallback to the
 * bundled static data, so the section never shows empty/loading on first paint.
 */
export function useContent(query, fallback) {
  const [data, setData] = useState(fallback);

  useEffect(() => {
    let cancelled = false;
    fetchWithFallback(query, fallback).then((result) => {
      if (!cancelled) setData(result);
    });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  return data;
}
