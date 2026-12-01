import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Practitioners from './pages/Practitioners.jsx';
import PractitionerDetail from './pages/PractitionerDetail.jsx';
import Courses from './pages/Courses.jsx';
import Events from './pages/Events.jsx';
import About from './pages/About.jsx';
import Account from './pages/Account.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="practitioners" element={<Practitioners />} />
        <Route path="practitioners/:id" element={<PractitionerDetail />} />
        <Route path="courses" element={<Courses />} />
        <Route path="events" element={<Events />} />
        <Route path="about" element={<About />} />
        <Route path="account" element={<Account />} />
        <Route path="*" element={<p className="empty">Page not found.</p>} />
      </Route>
    </Routes>
  );
}
