import { useEffect, useState } from 'react';

// Small data-fetching hook: { data, error, loading }.
export default function useData(loader, deps = []) {
  const [state, setState] = useState({ data: null, error: null, loading: true });
  useEffect(() => {
    let live = true;
    setState((s) => ({ ...s, loading: true }));
    loader()
      .then((data) => live && setState({ data, error: null, loading: false }))
      .catch((error) => live && setState({ data: null, error, loading: false }));
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return state;
}

export function Status({ loading, error }) {
  if (loading) return <p className="empty">Loading…</p>;
  if (error) return <p className="empty error">Couldn’t load content: {error.message}</p>;
  return null;
}
