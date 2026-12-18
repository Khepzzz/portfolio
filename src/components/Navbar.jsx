import { useEffect, useRef, useState } from 'react';
import { Menu, Search, Terminal, X } from 'lucide-react';
import { profile } from '../data/profile';
import './Navbar.css';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ onOpenPalette }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('');
  const [progress, setProgress] = useState(0);
  const lastScroll = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const cur = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(1, Math.max(0, cur / docHeight)) : 0);

      if (drawerOpen) return;
      setScrolled(cur > 24);
      setVisible(cur <= 60 || cur < lastScroll.current);
      lastScroll.current = cur;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [drawerOpen]);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -48% 0px', threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    if (drawerOpen) window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  return (
    <>
      {/* Top 2px Scroll Progress Beam */}
      <div className="scroll-progress-track" aria-hidden="true">
        <div className="scroll-progress-fill" style={{ transform: `scaleX(${progress})` }} />
      </div>

      <header className={`site-header ${visible ? '' : 'site-header--hidden'}`}>
        <div className="site-header__inner">
          <nav
            aria-label="Primary Navigation"
            className={`nav-pill ${scrolled ? 'nav-pill--scrolled' : ''}`}
          >
            <a href="#" className="nav-brand">
              <span className="nav-brand__icon">
                <Terminal size={15} />
              </span>
              <span>{profile.brand}</span>
            </a>

            <ul className="nav-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`nav-link ${activeId === item.id ? 'nav-link--active' : ''}`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="nav-actions">
              <button
                type="button"
                onClick={onOpenPalette}
                aria-label="Open quick command palette"
                className="nav-cmd-btn"
              >
                <Search size={13} />
                <span>Jump</span>
                <kbd>Ctrl K</kbd>
              </button>

              <a href="#contact" className="nav-cta">
                Hire Me
              </a>
            </div>

            <div className="nav-mobile-actions">
              <button
                type="button"
                aria-label="Quick command palette"
                onClick={onOpenPalette}
                className="nav-menu-btn"
              >
                <Search size={19} />
              </button>
              <button
                type="button"
                aria-label="Open menu"
                onClick={() => setDrawerOpen(true)}
                className="nav-menu-btn"
              >
                <Menu size={20} />
              </button>
            </div>
          </nav>
        </div>
      </header>

      {drawerOpen && (
        <div className="drawer-root">
          <div className="drawer-backdrop" onClick={() => setDrawerOpen(false)} />
          <aside className="drawer-panel">
            <div>
              <div className="drawer-header">
                <span className="nav-brand text-gradient-tech">{profile.brand}</span>
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setDrawerOpen(false)}
                  className="drawer-close"
                >
                  <X size={20} />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onOpenPalette();
                }}
                className="drawer-search-btn"
              >
                <Search size={15} />
                <span>Quick Jump / Search...</span>
              </button>

              <nav className="drawer-nav">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setDrawerOpen(false)}
                    className={`drawer-link ${activeId === item.id ? 'drawer-link--active' : ''}`}
                  >
                    <span className="drawer-link__dot" aria-hidden="true" />
                    <span>{item.label}</span>
                  </a>
                ))}
              </nav>
            </div>

            <p className="drawer-footer">{profile.location}</p>
          </aside>
        </div>
      )}
    </>
  );
}
