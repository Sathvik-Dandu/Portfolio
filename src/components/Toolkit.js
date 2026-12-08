import React from 'react';
import { toolkit, credentials } from '../data';

const Toolkit = () => (
  <section id="toolkit" className="section toolkit" aria-labelledby="toolkit-title">
    <div className="wrap">
      <header className="section-head">
        <h2 id="toolkit-title">Toolkit</h2>
        <p>What I reach for day to day, and the certifications behind some of it.</p>
      </header>
      <div className="tool-groups">
        {toolkit.map(({ group, items }) => (
          <div key={group} className="tool-group">
            <h3>{group}</h3>
            <ul>
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <h3 className="cred-title">Certifications</h3>
      <ul className="creds">
        {credentials.map((c) => (
          <li key={c.title} className="cred">
            <span className="cred-name">{c.title}</span>
            <span className="cred-issuer">{c.issuer}</span>
            {c.href ? (
              <a href={c.href} target="_blank" rel="noopener noreferrer" aria-label={`View the ${c.title} certificate`}>
                View certificate
              </a>
            ) : (
              <span className="cred-none" />
            )}
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Toolkit;
