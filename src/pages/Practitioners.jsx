import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { list, milesBetween, geocodePostcode } from '../api/drupal.js';
import useData, { Status } from '../components/useData.jsx';
import { asList } from './format.js';

const looksLikePostcode = (s) => /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i.test(s.trim());

export default function Practitioners() {
  const [params, setParams] = useSearchParams();
  const [q, setQ] = useState(params.get('q') || '');
  const [origin, setOrigin] = useState(null);
  const [locError, setLocError] = useState('');
  const { data, error, loading } = useData(() => list('practitioner', { limit: 500 }));

  const results = useMemo(() => {
    if (!data) return [];
    const term = (params.get('q') || '').trim().toLowerCase();
    let rows = data;
    if (term && !origin) {
      rows = rows.filter((p) =>
        [p.name, p.town, p.postcode, ...asList(p.modalities)]
          .filter(Boolean)
          .some((v) => String(v).toLowerCase().includes(term) || term.startsWith(String(v).toLowerCase()))
      );
    }
    if (origin) {
      rows = rows
        .filter((p) => Number.isFinite(p.lat) && Number.isFinite(p.lng))
        .map((p) => ({ ...p, distance: milesBetween(origin, p) }))
        .sort((a, b) => a.distance - b.distance);
    }
    return rows;
  }, [data, params, origin]);

  async function onSearch(e) {
    e.preventDefault();
    setLocError('');
    setParams(q ? { q } : {});
    if (looksLikePostcode(q)) {
      try {
        setOrigin(await geocodePostcode(q));
      } catch {
        setOrigin(null);
        setLocError('We couldn’t find that postcode, so we searched by text instead.');
      }
    } else {
      setOrigin(null);
    }
  }

  function nearMe() {
    setLocError('');
    if (!navigator.geolocation) return setLocError('Location isn’t available on this device.');
    navigator.geolocation.getCurrentPosition(
      (pos) => setOrigin({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      () => setLocError('Location permission was denied.')
    );
  }

  return (
    <>
      <h1>Find a practitioner</h1>
      <form className="search" onSubmit={onSearch}>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Name, town or full postcode" aria-label="Search practitioners" />
        <button type="submit">Search</button>
      </form>
      <button className="link-btn" onClick={nearMe}>Use my location</button>
      {locError && <p className="note">{locError}</p>}

      <Status loading={loading} error={error} />
      {!loading && !error && (
        <p className="meta">{results.length} practitioner{results.length === 1 ? '' : 's'}{origin ? ', nearest first' : ''}</p>
      )}
      {results.map((p) => (
        <Link key={p.id} to={`/practitioners/${p.id}`} className="card card-link">
          <h3>{p.name}</h3>
          <p className="meta">
            {[p.town, p.postcode].filter(Boolean).join(', ')}
            {p.distance != null && ` · ${p.distance.toFixed(1)} miles`}
          </p>
          {asList(p.modalities).length > 0 && (
            <p className="chips">{asList(p.modalities).map((m) => <span key={m} className="chip">{m}</span>)}</p>
          )}
        </Link>
      ))}
      {!loading && !error && results.length === 0 && <p className="empty">No practitioners match that search.</p>}
    </>
  );
}
