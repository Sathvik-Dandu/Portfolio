import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Work from './components/Work';
import History from './components/History';
import Toolkit from './components/Toolkit';
import Contact from './components/Contact';
import { profile } from './data';
import './styles.css';

const App = () => (
  <>
    <a className="skip-link" href="#work">Skip to content</a>
    <Header />
    <main>
      <Hero />
      <Work />
      <History />
      <Toolkit />
      <Contact />
    </main>
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Designed and built in Hyderabad with React.</span>
      </div>
    </footer>
  </>
);

export default App;
