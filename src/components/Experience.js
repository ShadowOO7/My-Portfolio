import React from 'react';
import { experience } from '../data';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="wrap section-grid">
        <h2 className="section-title">Experience and education</h2>
        <div>
          {experience.map((x) => (
            <div key={x.role} className="xp">
              <p className="xp-when">{x.when}</p>
              <div>
                <h3 className="xp-role">{x.role}</h3>
                <p className="xp-org">{x.org}</p>
                {x.points && <ul className="xp-points">{x.points.map((p) => <li key={p}>{p}</li>)}</ul>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
