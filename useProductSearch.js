import { useEffect, useRef, useState } from 'react';

const NO_RESULTS = [];

// Custom hook: debounced, cancellable, cached product search.
export function useProductSearch(query) {
  const [results, setResults] = useState([]);
  const cache = useRef(new Map()); // query -> products, survives renders, no re-render

  useEffect(() => {
    if (!query) return; // nothing to search yet
    const controller = new AbortController();

    // Debounce: wait 300 ms. A new letter runs the cleanup first and cancels this timer.
    const timer = setTimeout(async () => {
      const hit = cache.current.get(query);
      if (hit) {
        setResults(hit); // cache hit: no network call
        return;
      }
      try {
        const url = 'https://dummyjson.com/products/search?q=' + encodeURIComponent(query);
        const res = await fetch(url, { signal: controller.signal });
        const data = await res.json();
        cache.current.set(query, data.products);
        if (!controller.signal.aborted) setResults(data.products); // never show an old answer
      } catch (e) {
        if (e.name !== 'AbortError') console.warn(e);
      }
    }, 300);

    // Cleanup: runs before the next effect (query changed) and when the screen goes away.
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  return query ? results : NO_RESULTS;
}
