import { useState } from 'react';
import { list } from '../api/drupal.js';
import useData, { Status } from '../components/useData.jsx';
import { formatDate } from './format.js';

export default function Courses() {
  const { data, error, loading } = useData(() => list('course'));
  const [level, setLevel] = useState('All');
  const levels = ['All', ...new Set((data || []).map((c) => c.level).filter(Boolean))];
  const rows = (data || []).filter((c) => level === 'All' || c.level === level);

  return (
    <>
      <h1>Courses &amp; training</h1>
      <div className="filters" role="group" aria-label="Filter by level">
        {levels.map((l) => (
          <button key={l} className={l === level ? 'chip active' : 'chip'} onClick={() => setLevel(l)}>{l}</button>
        ))}
      </div>
      <Status loading={loading} error={error} />
      {rows.map((c) => (
        <article key={c.id} className="card">
          <p className="meta">{formatDate(c.startDate)} · {c.location}{c.level ? ` · ${c.level}` : ''}</p>
          <h3>{c.title}</h3>
          {c.school && <p className="meta">{c.school}</p>}
          {c.summary && <p>{c.summary}</p>}
          {c.link && <a href={c.link} target="_blank" rel="noreferrer" className="more">More details →</a>}
        </article>
      ))}
    </>
  );
}
