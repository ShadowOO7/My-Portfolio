import React, { useState } from 'react';
import { profile } from '../data';

export default function Contact() {
  const [status, setStatus] = useState({ state: 'idle', text: '' });
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (err) {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus({ state: 'sending', text: '' });
    try {
      const res = await fetch(profile.formAction, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        form.reset();
        setStatus({ state: 'sent', text: 'Message sent. I’ll reply by email.' });
      } else {
        setStatus({ state: 'error', text: 'The message wasn’t sent. Try again, or email me directly.' });
      }
    } catch (err) {
      setStatus({ state: 'error', text: 'No connection. Check your network and send again.' });
    }
  };

  return (
    <section id="contact" className="section">
      <div className="wrap section-grid">
        <h2 className="section-title">Get in touch</h2>
        <div>
          <p className="prose-lead">Open to new opportunities, collaborations, or a friendly chat.</p>
          <div className="email-row">
            <a className="email" href={`mailto:${profile.email}`}>{profile.email}</a>
            <button type="button" className="btn btn-small btn-ghost" onClick={copyEmail}>
              {copied ? 'Copied' : 'Copy email'}
            </button>
          </div>

          <ul className="elsewhere">
            {profile.links.map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noopener noreferrer">
                  <span className="el-label">{l.label}</span>
                  <span className="el-handle">{l.handle}</span>
                </a>
              </li>
            ))}
            <li>
              <a href={profile.resume} target="_blank" rel="noopener noreferrer">
                <span className="el-label">Resume</span>
                <span className="el-handle">View on Google Drive</span>
              </a>
            </li>
          </ul>

          <form className="form" action={profile.formAction} method="POST" onSubmit={submit}>
            <label>
              <span>Name</span>
              <input type="text" name="name" autoComplete="name" required />
            </label>
            <label>
              <span>Email</span>
              <input type="email" name="_replyto" autoComplete="email" required />
            </label>
            <label>
              <span>Message</span>
              <textarea name="message" rows="5" required />
            </label>
            <input type="text" name="_gotcha" tabIndex="-1" autoComplete="off" className="hp" aria-hidden="true" />
            <div className="form-end">
              <button type="submit" className="btn btn-primary" disabled={status.state === 'sending'}>
                {status.state === 'sending' ? 'Sending' : 'Send message'}
              </button>
              <p role="status" className={`form-status ${status.state}`}>{status.text}</p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
