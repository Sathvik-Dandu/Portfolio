import React, { useLayoutEffect, useEffect, useRef, useState } from 'react';
import { history } from '../data';

const LANE = [14, 46]; // x position of the main line and the side branch

// Draws a git-style graph beside the timeline. Node positions are measured from the
// rendered rows, so the graph always lines up with the text at any screen width.
const History = () => {
  const listRef = useRef(null);
  const nodeRefs = useRef({});
  const [geo, setGeo] = useState(null);
  const [drawn, setDrawn] = useState(false);
  const svgRef = useRef(null);

  // Give each line its real length so the dash trick can draw it from top to bottom.
  useLayoutEffect(() => {
    if (!svgRef.current) return;
    svgRef.current.querySelectorAll('.graph-line').forEach((path) => {
      path.style.setProperty('--len', `${Math.ceil(path.getTotalLength()) + 2}`);
    });
  }, [geo]);

  useLayoutEffect(() => {
    const measure = () => {
      const list = listRef.current;
      if (!list) return;
      const top = list.getBoundingClientRect().top;
      const ys = {};
      history.forEach((item) => {
        const el = nodeRefs.current[item.id];
        if (el) {
          const r = el.getBoundingClientRect();
          ys[item.id] = r.top - top + r.height / 2;
        }
      });
      setGeo({ ys, height: list.offsetHeight });
    };
    measure();
    const ro = 'ResizeObserver' in window ? new ResizeObserver(measure) : null;
    if (ro) ro.observe(listRef.current);
    window.addEventListener('resize', measure);
    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  useEffect(() => {
    const el = listRef.current;
    if (!el || !('IntersectionObserver' in window)) {
      setDrawn(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  let mainPath = '';
  let branchPath = '';
  if (geo) {
    const main = history.filter((h) => !h.lane);
    const first = geo.ys[main[0].id];
    const last = geo.ys[main[main.length - 1].id];
    mainPath = `M${LANE[0]} ${first} L${LANE[0]} ${last}`;
    const idx = history.findIndex((h) => h.lane === 1);
    if (idx > 0) {
      const y = geo.ys[history[idx].id];
      const above = geo.ys[history[idx - 1].id];
      const below = geo.ys[history[idx + 1].id];
      const fork = y + (below - y) * 0.55;
      const merge = y - (y - above) * 0.55;
      const c = 18;
      branchPath =
        `M${LANE[0]} ${fork} C${LANE[0]} ${fork - c}, ${LANE[1]} ${fork - c}, ${LANE[1]} ${fork - c * 2}` +
        ` L${LANE[1]} ${merge + c * 2} C${LANE[1]} ${merge + c}, ${LANE[0]} ${merge + c}, ${LANE[0]} ${merge}`;
    }
  }

  return (
    <section id="history" className="section history" aria-labelledby="history-title">
      <div className="wrap">
        <header className="section-head">
          <h2 id="history-title">History</h2>
          <p>
            Read it like a commit log: newest at the top, with my internship branching off
            during university and merging back in.
          </p>
        </header>
        <div className={`timeline${drawn ? ' is-drawn' : ''}`}>
          {geo && (
            <svg ref={svgRef} className="graph" width="64" height={geo.height} aria-hidden="true">
              <path className="graph-line" d={mainPath} />
              {branchPath && <path className="graph-line graph-branch" d={branchPath} />}
              {history.map((item) => (
                <circle
                  key={item.id}
                  className={`graph-node${item.current ? ' is-current' : ''}${item.lane ? ' is-branch' : ''}`}
                  cx={LANE[item.lane || 0]}
                  cy={geo.ys[item.id]}
                  r={item.current ? 8 : 6}
                />
              ))}
            </svg>
          )}
          <ol ref={listRef} className="timeline-list">
            {history.map((item) => (
              <li key={item.id} className={`entry${item.lane ? ' entry-branch' : ''}${item.current ? ' entry-current' : ''}`}>
                <span className="entry-when" ref={(el) => { nodeRefs.current[item.id] = el; }}>
                  {item.when}
                </span>
                <div className="entry-body">
                  <h3>
                    {item.title}
                    {item.current && <span className="tag">Current</span>}
                  </h3>
                  <p className="entry-place">{item.place}</p>
                  <p className="entry-note">{item.note}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default History;
