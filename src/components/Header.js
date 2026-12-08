import React, { useEffect, useState } from 'react';

const links = [
  ['Work', '#work'],
  ['History', '#history'],
  ['Toolkit', '#toolkit'],
  ['Contact', '#contact'],
];

const Header = () => {
  const [onDark, setOnDark] = useState(true);
  const [open, setOpen] = useState(false);

  // The header sits over the black hero first, then over paper; flip its colours when the hero leaves.
  useEffect(() => {
    const update = () => {
      const hero = document.getElementById('top');
      if (hero) setOnDark(hero.getBoundingClientRect().bottom > 64);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    const onKey = (event) => event.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className={`site-header${onDark ? ' is-dark' : ''}${open ? ' is-open' : ''}`}>
      <div className="wrap header-inner">
        <a className="brand" href="#top" onClick={() => setOpen(false)} aria-label="Sathvik Dandu, back to top">
          <svg viewBox="0 0 28 28" aria-hidden="true">
            <circle cx="8" cy="7" r="3.2" />
            <circle cx="8" cy="21" r="3.2" />
            <circle cx="20" cy="14" r="3.2" />
            <path d="M8 10.2v7.6M8 17.5c0-3.5 4-3.5 9-3.5" />
          </svg>
          <span>Sathvik Dandu</span>
        </a>
        <button
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="site-nav" className="site-nav" aria-label="Main">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
