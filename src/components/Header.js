import React, { useEffect, useState } from 'react';
import { profile } from '../data';

const links = [['work', 'Work'], ['experience', 'Experience'], ['about', 'About'], ['skills', 'Skills'], ['contact', 'Contact']];

export default function Header({ theme, onToggle }) {
  const [active, setActive] = useState('');

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) setActive(e.target.id === 'top' ? '' : e.target.id);
      }),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    ['top', ...links.map(([id]) => id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const dark = theme === 'dark';

  return (
    <header className="site-header">
      <div className="wrap bar">
        <a className="wordmark" href="#top">{profile.name}</a>
        <nav aria-label="Primary" className="nav">
          <ul>
            {links.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} aria-current={active === id ? 'true' : undefined}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="bar-end">
          <a className="btn btn-small" href={profile.resume} target="_blank" rel="noopener noreferrer">Resume</a>
          <button type="button" className="icon-btn" onClick={onToggle} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {dark ? (
                <>
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                </>
              ) : (
                <path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a6.5 6.5 0 0 0 9.8 9.8z" />
              )}
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
