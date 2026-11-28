import { useEffect, useState } from 'react';
import { NavLink, Outlet, Route, Routes, useLocation, Navigate } from 'react-router-dom';
import { api } from './api.js';
import { Icon } from './icons.jsx';
import ThemeControl from './ThemeControl.jsx';
import { PortfolioPage } from './pages.jsx';
import { AdminDashboard, AdminLogin } from './admin.jsx';

const navItems = [
  { label: 'Home', path: '/', icon: 'home' },
  { label: 'About', path: '/about', icon: 'about' },
  { label: 'Projects', path: '/projects', icon: 'projects' },
  { label: 'Contact', path: '/contact', icon: 'contact' }
];

function SiteNav() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const location = useLocation();
  useEffect(() => {
    setOpen(false);
    if (location.pathname !== '/') return undefined;

    const sections = Array.from(document.querySelectorAll('[data-nav-section]'));
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting)
        .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: '-18% 0px -48% 0px', threshold: [0, 0.15, 0.35, 0.6] });

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [location.pathname]);

  function navigateToSection(event, section) {
    if (location.pathname !== '/') return;
    event.preventDefault();
    setActiveSection(section);
    document.getElementById(section)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.history.replaceState(null, '', `/#${section}`);
    setOpen(false);
  }

  return (
    <header className="site-header">
      <nav className={`nav-pill${open ? ' nav-open' : ''}`} aria-label="Main navigation">
        <button className="menu-toggle icon-button" type="button" onClick={() => setOpen((value) => !value)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
          <Icon name={open ? 'close' : 'menu'} />
        </button>
        <div className="nav-items">
          {navItems.map(({ label, path, icon }) => (
            <a key={path} href={`/#${path === '/' ? 'home' : path.slice(1)}`} onClick={(event) => navigateToSection(event, path === '/' ? 'home' : path.slice(1))} className={`nav-link${location.pathname === '/' && activeSection === (path === '/' ? 'home' : path.slice(1)) ? ' active' : ''}`} aria-current={location.pathname === '/' && activeSection === (path === '/' ? 'home' : path.slice(1)) ? 'location' : undefined}>
              <Icon name={icon} size={15} /><span>{label}</span>
            </a>
          ))}
          <ThemeControl />
          <NavLink to="/admin/login" className={({ isActive }) => `nav-link${location.pathname.startsWith('/admin') && isActive ? ' active' : ''}`}>
            <Icon name="lock" size={15} /><span>Admin</span>
          </NavLink>
        </div>
      </nav>
    </header>
  );
}

function SiteLayout() {
  const location = useLocation();
  useEffect(() => {
    if (location.pathname !== '/' || !location.hash) return;
    const section = decodeURIComponent(location.hash.slice(1));
    window.requestAnimationFrame(() => document.getElementById(section)?.scrollIntoView({ block: 'start' }));
  }, [location.pathname, location.hash]);
  return <><SiteNav /><main className="site-main"><Outlet /></main></>;
}

function ProtectedAdmin() {
  const [session, setSession] = useState('checking');
  const location = useLocation();

  useEffect(() => {
    let alive = true;
    api('/admin/check-session').then(() => alive && setSession('valid')).catch(() => alive && setSession('invalid'));
    return () => { alive = false; };
  }, [location.pathname]);

  if (session === 'checking') return <div className="page-status" role="status">Checking admin session…</div>;
  if (session === 'invalid') return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;
  return <AdminDashboard />;
}

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<PortfolioPage />} />
        <Route path="about" element={<Navigate to="/#about" replace />} />
        <Route path="projects" element={<Navigate to="/#projects" replace />} />
        <Route path="contact" element={<Navigate to="/#contact" replace />} />
        <Route path="admin/login" element={<AdminLogin />} />
      </Route>
      <Route path="admin/*" element={<ProtectedAdmin />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
