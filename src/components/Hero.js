import React, { useEffect, useRef, useState } from 'react';
import { profile, projects, nodes, clusters } from '../data';

const K = 5;

const seeded = (seed) => {
  let s = (seed * 9301 + 49297) % 233280;
  return () => (s = (s * 9301 + 49297) % 233280) / 233280;
};

// Each project and skill gets a fixed spot near its cluster centre.
const points = nodes.map((n, i) => {
  const r = seeded(i + 11);
  const c = clusters[n.cluster];
  const a = r() * Math.PI * 2;
  const d = Math.sqrt(r()) * 0.15;
  return {
    ...n,
    uid: i,
    x: Math.min(0.94, Math.max(0.06, c.x + Math.cos(a) * d)),
    y: Math.min(0.92, Math.max(0.08, c.y + Math.sin(a) * d * 0.85)),
    ph: r() * 6.28,
  };
});

// Nudge points apart so labels stay readable.
for (let it = 0; it < 80; it++) {
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      const a = points[i], b = points[j];
      const dx = (b.x - a.x) * 1.25, dy = b.y - a.y, d = Math.hypot(dx, dy) || 0.001;
      const min = a.kind === 'project' || b.kind === 'project' ? 0.13 : 0.075;
      if (d < min) {
        const k = (min - d) / d / 2;
        a.x -= (dx * k) / 1.25; a.y -= dy * k; b.x += (dx * k) / 1.25; b.y += dy * k;
      }
    }
  }
  points.forEach((p) => { p.x = Math.min(0.94, Math.max(0.06, p.x)); p.y = Math.min(0.9, Math.max(0.1, p.y)); });
}

const openProject = (id) => window.dispatchEvent(new CustomEvent('open-project', { detail: id }));

export default function Hero() {
  const ref = useRef(null);
  const [ranked, setRanked] = useState([]);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const root = document.documentElement;
    const read = () => {
      const s = getComputedStyle(root);
      const g = (k) => s.getPropertyValue(k).trim();
      return { accent: g('--accent'), hit: g('--hit'), dot: g('--dot'), ink: g('--ink'), muted: g('--muted') };
    };

    let c = read();
    let w = 0, h = 0, raf = 0, visible = true, lastMove = -1e9, lastSet = 0, lastKey = '', pos = [], lastTop = [], focused = false;
    const q = { x: 0.5, y: 0.5 };
    const target = { x: 0.5, y: 0.5 };

    const size = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const frame = (t) => {
      if (!visible) { raf = 0; return; }
      if (!focused && t - lastMove > 1800) {
        if (reduce) { target.x = 0.5; target.y = 0.5; }
        else { target.x = 0.5 + 0.3 * Math.sin(t / 2600); target.y = 0.5 + 0.26 * Math.sin(t / 1900 + 1); }
      }
      q.x += (target.x - q.x) * 0.12;
      q.y += (target.y - q.y) * 0.12;
      const qx = q.x * w, qy = q.y * h, scale = 0.25 * Math.min(w, h);

      pos = points.map((p) => {
        const x = p.x * w + (reduce ? 0 : Math.sin(t / 1700 + p.ph) * 4);
        const y = p.y * h + (reduce ? 0 : Math.cos(t / 2100 + p.ph) * 4);
        return { p, x, y, d: Math.hypot(x - qx, y - qy) };
      });
      const top = [...pos].sort((a, b) => a.d - b.d).slice(0, K);
      const rank = new Map(top.map((n, i) => [n.p.uid, i]));
      lastTop = top;

      ctx.clearRect(0, 0, w, h);
      ctx.font = '500 12px Figtree, system-ui, sans-serif';
      ctx.textBaseline = 'middle';

      const placed = [{ x: qx - 12, y: qy - 12, w: 24, h: 24 }];
      const overlaps = (r) => placed.some((o) => r.x < o.x + o.w && r.x + r.w > o.x && r.y < o.y + o.h && r.y + r.h > o.y);

      ctx.fillStyle = c.muted;
      ctx.globalAlpha = 0.6;
      ctx.textAlign = 'center';
      clusters.forEach((cl) => {
        const tw = ctx.measureText(cl.name).width;
        const ly = (cl.y - 0.23) * h;
        ctx.fillText(cl.name, cl.x * w, ly);
        placed.push({ x: cl.x * w - tw / 2, y: ly - 7, w: tw, h: 14 });
      });

      const lead = top[0].p;
      const usedIds = lead.kind === 'skill' ? lead.uses : [];
      const used = pos.filter((n) => n.p.kind === 'project' && usedIds.includes(n.p.pid));

      top.forEach((n, i) => {
        ctx.globalAlpha = 0.6 - i * 0.09;
        ctx.strokeStyle = c.accent;
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(qx, qy); ctx.lineTo(n.x, n.y); ctx.stroke();
      });
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = c.hit;
      ctx.globalAlpha = 0.85;
      used.forEach((n) => { ctx.beginPath(); ctx.moveTo(top[0].x, top[0].y); ctx.lineTo(n.x, n.y); ctx.stroke(); });
      ctx.setLineDash([]);

      pos.forEach(({ p, x, y }) => {
        const rk = rank.get(p.uid);
        const radius = p.kind === 'project' ? 5.5 : 3;
        ctx.globalAlpha = 1;
        ctx.fillStyle = rk === 0 ? c.hit : rk !== undefined ? c.accent : c.dot;
        ctx.beginPath(); ctx.arc(x, y, radius, 0, 6.2832); ctx.fill();
        if (p.kind === 'project' && usedIds.includes(p.pid)) {
          ctx.strokeStyle = c.hit; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(x, y, radius + 3.5, 0, 6.2832); ctx.stroke();
        }
      });

      // Labels: ranked results first, then used-in projects, then the rest. Skip any that would collide.
      const rest = pos.filter((n) => n.p.kind === 'project' && !rank.has(n.p.uid));
      const order = [...top, ...used.filter((n) => !rank.has(n.p.uid)), ...rest.filter((n) => !used.includes(n))];
      order.forEach((n) => {
        const rk = rank.get(n.p.uid);
        const tw = ctx.measureText(n.p.label).width;
        const r = n.p.kind === 'project' ? 5.5 : 3;
        const opts = [[n.x + r + 6, n.y - 7], [n.x - r - 6 - tw, n.y - 7], [n.x - tw / 2, n.y - r - 18], [n.x - tw / 2, n.y + r + 4]];
        const box = (o) => ({ x: o[0], y: o[1], w: tw, h: 14 });
        let pick = opts.find((o) => o[0] > 2 && o[0] + tw < w - 2 && o[1] > 2 && o[1] + 14 < h - 2 && !overlaps(box(o)));
        if (!pick) { if (rk === undefined) return; pick = opts[0]; }
        placed.push(box(pick));
        ctx.globalAlpha = rk !== undefined ? 1 : 0.75;
        ctx.fillStyle = c.ink;
        ctx.textAlign = 'left';
        ctx.fillText(n.p.label, pick[0], pick[1] + 7);
      });

      ctx.globalAlpha = 1;
      ctx.strokeStyle = c.ink; ctx.fillStyle = c.ink; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(qx, qy, 9, 0, 6.2832); ctx.stroke();
      ctx.beginPath(); ctx.arc(qx, qy, 2, 0, 6.2832); ctx.fill();

      const key = top.map((n) => n.p.uid).join();
      if (key !== lastKey || t - lastSet > 150) {
        lastKey = key; lastSet = t;
        setRanked(top.map((n) => ({
          uid: n.p.uid, label: n.p.label, kind: n.p.kind, pid: n.p.pid, uses: n.p.uses,
          score: 1 / (1 + (n.d / scale) ** 2),
        })));
      }
      raf = requestAnimationFrame(frame);
    };

    const nearestProject = (x, y) => pos.find((n) => n.p.kind === 'project' && Math.hypot(n.x - x, n.y - y) < 26);
    const local = (e) => {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const onMove = (e) => {
      const m = local(e);
      target.x = m.x / w; target.y = m.y / h;
      lastMove = performance.now();
      canvas.style.cursor = nearestProject(m.x, m.y) ? 'pointer' : 'crosshair';
    };
    const onLeave = () => { lastMove = performance.now(); };
    const onClick = (e) => {
      const m = local(e);
      const hit = nearestProject(m.x, m.y);
      if (hit) openProject(hit.p.pid);
    };

    const onKey = (e) => {
      const step = 0.06;
      if (e.key === 'ArrowLeft') target.x = Math.max(0, target.x - step);
      else if (e.key === 'ArrowRight') target.x = Math.min(1, target.x + step);
      else if (e.key === 'ArrowUp') target.y = Math.max(0, target.y - step);
      else if (e.key === 'ArrowDown') target.y = Math.min(1, target.y + step);
      else if (e.key === 'Enter') {
        const p = lastTop.find((n) => n.p.kind === 'project');
        if (p) openProject(p.p.pid);
        return;
      } else return;
      e.preventDefault();
      lastMove = performance.now();
    };
    const onFocus = () => { focused = true; };
    const onBlur = () => { focused = false; lastMove = performance.now(); };

    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('keydown', onKey);
    canvas.addEventListener('focus', onFocus);
    canvas.addEventListener('blur', onBlur);
    canvas.addEventListener('pointerdown', onMove);
    canvas.addEventListener('pointerleave', onLeave);
    canvas.addEventListener('click', onClick);

    const ro = new ResizeObserver(size);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(frame);
    });
    io.observe(canvas);
    const mo = new MutationObserver(() => { c = read(); });
    mo.observe(root, { attributes: true, attributeFilter: ['data-theme'] });

    size();
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect(); mo.disconnect();
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerdown', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
      canvas.removeEventListener('click', onClick);
      canvas.removeEventListener('keydown', onKey);
      canvas.removeEventListener('focus', onFocus);
      canvas.removeEventListener('blur', onBlur);
    };
  }, []);

  const lead = ranked[0];

  return (
    <section id="top" className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1>{profile.name}</h1>
          <p className="hero-lead">I build retrieval and multimodal AI systems that hold up outside a notebook.</p>
          <p className="hero-sub">
            AI/ML engineer and researcher. M.Tech from IIIT Allahabad, now working on LLM post-training at Parsewave.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#work">See projects</a>
            <a className="btn btn-ghost" href={profile.resume} target="_blank" rel="noopener noreferrer">View resume</a>
            <a className="btn btn-ghost" href="#contact">Contact</a>
          </div>
        </div>

        <div className="stage">
          <canvas
            ref={ref}
            tabIndex={0}
            role="application"
            aria-label="Map of my projects and skills. Pointer position acts as a search query. Use the arrow keys to move it and Enter to open the closest project. The closest entries are listed below."
          />
          <p className="stage-note">Move your pointer over the map. It acts as a search query, and the five closest entries from my work are ranked below.</p>
          <ol className="ranked">
            {ranked.map((r, i) => {
              const inner = (
                <>
                  <span className="rank">{i + 1}</span>
                  <span className="rname">{r.label}</span>
                  <span className="rkind">{r.kind}</span>
                  <span className="rscore">{r.score.toFixed(2)}</span>
                </>
              );
              return (
                <li key={r.uid}>
                  {r.kind === 'project'
                    ? <button type="button" className="rrow" onClick={() => openProject(r.pid)}>{inner}</button>
                    : <div className="rrow">{inner}</div>}
                </li>
              );
            })}
          </ol>
          <p className="used-in">
            {lead && lead.kind === 'skill' && lead.uses.length > 0 && (
              <>
                {lead.label} is used in{' '}
                {lead.uses.map((id, i) => (
                  <React.Fragment key={id}>
                    {i > 0 && ', '}
                    <button type="button" className="link-btn" onClick={() => openProject(id)}>{projects[id].label}</button>
                  </React.Fragment>
                ))}
                .
              </>
            )}
            {lead && lead.kind === 'skill' && lead.uses.length === 0 && `${lead.label} isn’t part of a featured project.`}
            {lead && lead.kind === 'project' && projects[lead.pid].tagline}
          </p>
        </div>
      </div>
    </section>
  );
}
