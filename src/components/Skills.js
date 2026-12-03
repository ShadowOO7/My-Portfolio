import React from 'react';
import { skillGroups, skillUses } from '../data';

const show = (skill) => window.dispatchEvent(new CustomEvent('show-skill', { detail: skill }));

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="wrap section-grid">
        <h2 className="section-title">Skills</h2>
        <div>
          <p className="skills-hint">Underlined skills open the projects that use them.</p>
          {skillGroups.map((g) => (
            <div key={g.category} className="skill-row">
              <h3>{g.category}</h3>
              <ul className="skill-items">
                {g.skills.map((s) => {
                  const n = (skillUses[s] || []).length;
                  return (
                    <li key={s}>
                      {n > 0
                        ? <button type="button" className="skill-btn" title={`Used in ${n} project${n > 1 ? 's' : ''}`} onClick={() => show(s)}>{s}</button>
                        : s}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
