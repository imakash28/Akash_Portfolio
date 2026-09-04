import { useEffect, useState } from 'react'; // React hooks for state + side effects

// Generic fetch-from-our-own-serverless-function hook, shared by LeetCode and CodeChef cards.
// GitHub isn't wired through here — react-github-calendar fetches its own data internally.
export function useApiStats(path) {
  const [state, setState] = useState({ status: 'loading', data: null }); // status: 'loading' | 'success' | 'error'

  useEffect(() => {
    let cancelled = false; // guards against setting state after the component unmounts

    fetch(path) // calls our /api/*.js serverless function (see api/ folder)
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed: ${res.status}`); // non-2xx -> treat as failure
        return res.json();
      })
      .then((data) => {
        if (!cancelled) setState({ status: 'success', data }); // happy path: data arrived
      })
      .catch(() => {
        if (!cancelled) setState({ status: 'error', data: null }); // API down/rate-limited/etc -> graceful error state
      });

    return () => {
      cancelled = true; // cleanup: component unmounted or `path` changed before the fetch resolved
    };
  }, [path]); // re-fetch only if the URL (e.g. username) changes

  return state; // components read { status, data } and render accordingly
}
