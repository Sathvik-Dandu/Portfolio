import React from 'react';
import { FaGithub } from 'react-icons/fa';
import { projects } from '../data';
import crushit from '../Images/crushit.jpg';

// Each visual is drawn from what the project actually does, rather than a generic mockup.
const ChainVisual = () => {
  const blocks = ['9f2c…e1', '4a7d…b0', 'c31e…7f', '0be8…52'];
  return (
    <svg viewBox="0 0 480 360" className="visual-svg" aria-hidden="true">
      {blocks.map((hash, i) => {
        const x = 40 + i * 104;
        const y = 120 + (i % 2) * 40;
        return (
          <g key={hash}>
            {i > 0 && <path className="chain-link" d={`M${x - 34} ${120 + ((i - 1) % 2) * 40 + 34} L${x} ${y + 34}`} />}
            <rect className={`chain-block${i === 3 ? ' is-verified' : ''}`} x={x} y={y} width="70" height="68" rx="8" />
            <text className="chain-label" x={x + 10} y={y + 24}>block {i + 1}</text>
            <text className="chain-hash" x={x + 10} y={y + 50}>{hash}</text>
          </g>
        );
      })}
      <g className="chain-check" transform="translate(372 254)">
        <circle cx="16" cy="16" r="16" />
        <path d="M9 16.5l5 5 9-10" />
      </g>
      <text className="chain-caption" x="40" y="300">sha256(certificate.pdf) matches block 4</text>
    </svg>
  );
};

const BarsVisual = () => {
  const bars = [52, 88, 124, 168, 196, 236];
  const labels = ['Hatch', 'Sedan', 'SUV', 'Pickup', 'Van', 'Truck'];
  return (
    <svg viewBox="0 0 480 360" className="visual-svg" aria-hidden="true">
      <line className="bars-axis" x1="48" y1="296" x2="440" y2="296" />
      {bars.map((h, i) => (
        <g key={labels[i]}>
          <rect className={`bar${i === 2 ? ' is-picked' : ''}`} x={60 + i * 64} y={296 - h} width="40" height={h} rx="4" />
          <text className="bars-label" x={80 + i * 64} y="320" textAnchor="middle">{labels[i]}</text>
        </g>
      ))}
      <path className="bars-trend" d="M70 250 C 170 214, 290 150, 430 64" />
      <text className="bars-label" x="60" y="52">Estimated for this SUV</text>
      <text className="bars-readout" x="60" y="84">186 g/km CO₂</text>
      <line className="bars-leader" x1="208" y1="96" x2="208" y2="164" />
    </svg>
  );
};

const Visual = ({ project }) => {
  if (project.visual === 'image') {
    return <img src={crushit} alt="CrushIt File Forge artwork: a glowing file cube on an anvil" loading="lazy" />;
  }
  return project.visual === 'chain' ? <ChainVisual /> : <BarsVisual />;
};

const Work = () => (
  <section id="work" className="section work" aria-labelledby="work-title">
    <div className="wrap">
      <header className="section-head">
        <h2 id="work-title">Selected work</h2>
        <p>Three projects I designed and built end to end, from the data model to the deployed site.</p>
      </header>
      <div className="projects">
        {projects.map((project) => (
          <article key={project.title} className="project">
            <div className={`project-visual visual-${project.visual}`}>
              <Visual project={project} />
            </div>
            <div className="project-body">
              <p className="project-kind">{project.kind}</p>
              <h3>{project.title}</h3>
              <p className="project-summary">{project.summary}</p>
              <p className="project-stack">
                <span className="visually-hidden">Built with </span>
                {project.stack.map((tech) => (
                  <span key={tech} className="tech">{tech}</span>
                ))}
              </p>
              <div className="project-links">
                <a className="button button-solid" href={project.live} target="_blank" rel="noopener noreferrer">
                  Open live site
                </a>
                <a className="text-link" href={project.github} target="_blank" rel="noopener noreferrer">
                  <FaGithub aria-hidden="true" /> Read the code
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Work;
