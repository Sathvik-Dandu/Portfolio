import React from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { profile } from '../data';

const Hero = () => (
  <section id="top" className="hero" aria-labelledby="hero-name">
    <div className="hero-portrait" aria-hidden="true">
      <img src="/images/sathvik.jpg" alt="" width="900" height="1350" fetchpriority="high" />
    </div>
    <div className="wrap hero-inner">
      <p className="hero-status">
        <span className="status-node" aria-hidden="true" />
        {profile.role}, {profile.location}
      </p>
      <h1 id="hero-name" className="hero-name">
        <span>{profile.firstName}</span>
        <span>{profile.lastName}</span>
      </h1>
      <p className="hero-intro">{profile.intro}</p>
      <div className="hero-actions">
        <a className="button button-light" href="#work">See my work</a>
        <a className="button button-ghost" href={profile.resume} target="_blank" rel="noopener noreferrer">
          Open résumé
        </a>
        <span className="hero-social">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <FaGithub aria-hidden="true" />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <FaLinkedin aria-hidden="true" />
          </a>
        </span>
      </div>
    </div>
  </section>
);

export default Hero;
