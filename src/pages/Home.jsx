import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { list } from '../api/drupal.js';
import useData, { Status } from '../components/useData.jsx';
import { formatDate } from './format.js';

export default function Home() {
  const nav = useNavigate();
  const [q, setQ] = useState('');
  const news = useData(() => list('news', { limit: 3 }));
  const events = useData(() => list('event', { limit: 3 }));

  return (
    <>
      <section className="hero">
        <h1>Find a registered shiatsu practitioner near you</h1>
        <form
          className="search"
          onSubmit={(e) => {
            e.preventDefault();
            nav(`/practitioners?q=${encodeURIComponent(q)}`);
          }}
        >
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Town or postcode"
            aria-label="Town or postcode"
          />
          <button type="submit">Search</button>
        </form>
      </section>

      <section className="quick">
        <Link to="/practitioners" className="tile">Find a practitioner</Link>
        <Link to="/courses" className="tile">Courses &amp; training</Link>
        <Link to="/events" className="tile">Events</Link>
        <Link to="/about" className="tile">What is shiatsu?</Link>
      </section>

      <section>
        <h2>Upcoming events</h2>
        <Status {...events} />
        {events.data?.map((e) => (
          <article key={e.id} className="card">
            <p className="meta">{formatDate(e.date)} · {e.location}</p>
            <h3>{e.title}</h3>
          </article>
        ))}
        <Link to="/events" className="more">All events →</Link>
      </section>

      <section>
        <h2>News</h2>
        <Status {...news} />
        {news.data?.map((n) => (
          <article key={n.id} className="card">
            <p className="meta">{formatDate(n.date)}</p>
            <h3>{n.title}</h3>
            <p>{n.summary}</p>
          </article>
        ))}
      </section>
    </>
  );
}
