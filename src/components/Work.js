import React, { useEffect, useState } from 'react';
import { projects, skillUses } from '../data';
import Flow from './Flow';

const filters = ['All', 'Research', 'LLM systems', 'Vision', 'Full-stack'];
const count = (f) => (f === 'All' ? projects.length : projects.filter((p) => p.category === f).length);

export default function Work() {
  const [filter, setFilter] = useState('All');
  const [open, setOpen] = useState(0);
  const [skill, setSkill] = useState(null);

  // The hero map dispatches this event when a project is chosen.
  useEffect(() => {
    const onOpen = (e) => {
      setFilter('All');
      setSkill(null);
      setOpen(e.detail);
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      requestAnimationFrame(() => requestAnimationFrame(() => {
        const el = document.getElementById(`p-${e.detail}`);
        if (el) el.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
      }));
    };
    const onSkill = (e) => {
      const ids = skillUses[e.detail] || [];
      setSkill(e.detail);
      setFilter('All');
      setOpen(ids.length ? ids[0] : null);
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const el = document.getElementById('work');
      if (el) el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    };
    window.addEventListener('open-project', onOpen);
    window.addEventListener('show-skill', onSkill);
    return () => {
      window.removeEventListener('open-project', onOpen);
      window.removeEventListener('show-skill', onSkill);
    };
  }, []);

  const visible = projects.filter(
    (p) => (filter === 'All' || p.category === filter) && (!skill || (skillUses[skill] || []).includes(p.id))
  );

  return (
    <section id="work" className="section">
      <div className="wrap section-grid">
        <h2 className="section-title">Research and projects</h2>
        <div>
          <div className="chips" role="group" aria-label="Filter projects">
            {filters.map((f) => (
              <button key={f} type="button" className="chip" aria-pressed={filter === f} onClick={() => setFilter(f)}>
                {f} <span className="chip-count">{count(f)}</span>
              </button>
            ))}
          </div>

          {skill && (
            <p className="skill-banner">
              Showing projects that use <strong>{skill}</strong>.{' '}
              <button type="button" className="link-btn" onClick={() => setSkill(null)}>Show all</button>
            </p>
          )}

          <ul className="rows">
            {visible.map((p) => {
              const isOpen = open === p.id;
              return (
                <li key={p.id} id={`p-${p.id}`} className="row">
                  <button
                    type="button"
                    className="row-head"
                    aria-expanded={isOpen}
                    aria-controls={`panel-${p.id}`}
                    onClick={() => setOpen(isOpen ? null : p.id)}
                  >
                    <span className="row-title">
                      <span className="row-name">{p.title}</span>
                      <span className="row-tag">{p.tagline}</span>
                    </span>
                    <span className="row-signal">{p.signal}</span>
                    <span className="plus" aria-hidden="true" />
                  </button>
                  <div id={`panel-${p.id}`} className="panel" data-open={isOpen} inert={!isOpen}>
                    <div>
                      <div className="panel-body">
                        <p>{p.description}</p>
                        {p.diagram && <Flow diagram={p.diagram} />}
                        <ul className="stack">
                          {p.technologies.map((t) => <li key={t}>{t}</li>)}
                        </ul>
                        <div className="project-actions">
                          <a className="link" href={p.githubLink} target="_blank" rel="noopener noreferrer">View on GitHub</a>
                          {p.liveLink && (
                            <a className="link" href={p.liveLink} target="_blank" rel="noopener noreferrer">
                              View live website
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
            {visible.length === 0 && <li className="empty">No projects match this filter. Choose All to see everything.</li>}
          </ul>
        </div>
      </div>
    </section>
  );
}
