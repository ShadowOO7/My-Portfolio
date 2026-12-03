import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Work from './components/Work';
import Experience from './components/Experience';
import About from './components/About';
import Skills from './components/Skills';
import Contact from './components/Contact';
import { profile } from './data';

function App() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light');

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) { /* storage unavailable */ }
    setTheme(next);
  };

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header theme={theme} onToggle={toggleTheme} />
      <main id="main">
        <Hero />
        <Work />
        <Experience />
        <About />
        <Skills />
        <Contact />
      </main>
      <footer className="site-footer">
        <div className="wrap">© {new Date().getFullYear()} {profile.name}</div>
      </footer>
    </>
  );
}

export default App;
