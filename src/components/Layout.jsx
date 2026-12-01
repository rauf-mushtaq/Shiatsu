import { NavLink, Outlet, Link } from 'react-router-dom';
import { USE_SAMPLE_DATA } from '../api/config.js';

const NAV = [
  { to: '/', label: 'Home', icon: '⌂', end: true },
  { to: '/practitioners', label: 'Find', icon: '⌕' },
  { to: '/courses', label: 'Courses', icon: '❖' },
  { to: '/events', label: 'Events', icon: '◷' },
  { to: '/account', label: 'Members', icon: '◉' },
];

export default function Layout() {
  return (
    <div className="shell">
      <header className="topbar">
        <Link to="/" className="brand">
          <img src="/icon.svg" alt="" width="32" height="32" />
          <span>The Shiatsu Society</span>
        </Link>
        <nav className="topnav" aria-label="Main">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.end}>{n.label === 'Find' ? 'Find a practitioner' : n.label}</NavLink>
          ))}
          <NavLink to="/about">About shiatsu</NavLink>
        </nav>
      </header>

      {USE_SAMPLE_DATA && (
        <div className="banner" role="status">
          Preview mode: showing sample data. Connect the Drupal site to show live content.
        </div>
      )}

      <main className="content">
        <Outlet />
      </main>

      <nav className="tabbar" aria-label="App">
        {NAV.map((n) => (
          <NavLink key={n.to} to={n.to} end={n.end}>
            <span aria-hidden="true">{n.icon}</span>
            {n.label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
