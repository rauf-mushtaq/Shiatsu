import { Link, useParams } from 'react-router-dom';
import { get } from '../api/drupal.js';
import useData, { Status } from '../components/useData.jsx';
import { asList } from './format.js';

export default function PractitionerDetail() {
  const { id } = useParams();
  const { data: p, error, loading } = useData(() => get('practitioner', id), [id]);

  return (
    <>
      <Link to="/practitioners" className="more">← Back to results</Link>
      <Status loading={loading} error={error} />
      {!loading && !error && !p && <p className="empty">Practitioner not found.</p>}
      {p && (
        <article className="detail">
          <h1>{p.name}</h1>
          <p className="meta">{[p.town, p.postcode].filter(Boolean).join(', ')}</p>
          {asList(p.qualifications).length > 0 && <p><strong>Qualifications:</strong> {asList(p.qualifications).join(', ')}</p>}
          {asList(p.modalities).length > 0 && <p><strong>Style:</strong> {asList(p.modalities).join(', ')}</p>}
          {p.bio && <p>{p.bio}</p>}
          <div className="actions">
            {p.phone && <a className="btn" href={`tel:${p.phone}`}>Call</a>}
            {p.email && <a className="btn" href={`mailto:${p.email}`}>Email</a>}
            {p.website && <a className="btn ghost" href={p.website} target="_blank" rel="noreferrer">Website</a>}
            {Number.isFinite(p.lat) && (
              <a className="btn ghost" href={`https://www.openstreetmap.org/?mlat=${p.lat}&mlon=${p.lng}#map=13/${p.lat}/${p.lng}`} target="_blank" rel="noreferrer">Map</a>
            )}
          </div>
        </article>
      )}
    </>
  );
}
