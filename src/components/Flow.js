import React, { useState } from 'react';

export default function Flow({ diagram }) {
  const [idx, setIdx] = useState(0);
  const cur = diagram.stages[idx];

  return (
    <div className="flow">
      <p className="flow-cap">{diagram.caption}</p>
      <div className="flow-scroll">
        <ol className="flow-steps">
          {diagram.stages.map((s, i) => (
            <li key={s.name} className={i < idx ? 'done' : i === idx ? 'on' : ''}>
              <button type="button" className="flow-btn" aria-pressed={i === idx} onClick={() => setIdx(i)}>
                <span className="flow-dot" />
                <span className="flow-name">{s.name}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div className="flow-detail" aria-live="polite">
        <h4>{cur.name}</h4>
        <p>{cur.detail}</p>
        {cur.metric && <p className="flow-metric">{cur.metric}</p>}
      </div>
    </div>
  );
}
