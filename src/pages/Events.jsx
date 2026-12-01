import { list } from '../api/drupal.js';
import useData, { Status } from '../components/useData.jsx';
import { formatDate } from './format.js';

function icsHref(e) {
  const d = (e.date || '').replace(/-/g, '').slice(0, 8);
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Shiatsu Society//App//EN', 'BEGIN:VEVENT',
    `UID:${e.id}@shiatsusociety.org`, `DTSTART;VALUE=DATE:${d}`, `SUMMARY:${e.title}`,
    `LOCATION:${e.location || ''}`, 'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n');
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`;
}

export default function Events() {
  const { data, error, loading } = useData(() => list('event'));
  return (
    <>
      <h1>Events</h1>
      <Status loading={loading} error={error} />
      {data?.map((e) => (
        <article key={e.id} className="card">
          <p className="meta">{formatDate(e.date)} · {e.location}</p>
          <h3>{e.title}</h3>
          {e.summary && <p>{e.summary}</p>}
          <div className="actions">
            {e.date && <a className="btn ghost" href={icsHref(e)} download={`${e.id}.ics`}>Add to calendar</a>}
            {e.link && <a className="btn ghost" href={e.link} target="_blank" rel="noreferrer">Details</a>}
          </div>
        </article>
      ))}
      {data && data.length === 0 && <p className="empty">No upcoming events.</p>}
    </>
  );
}
