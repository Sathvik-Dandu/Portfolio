import React, { useState } from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { profile } from '../data';

const empty = { name: '', email: '', message: '' };

const Contact = () => {
  const [form, setForm] = useState(empty);
  const [state, setState] = useState('idle'); // idle | sending | sent | failed

  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const submit = async (event) => {
    event.preventDefault();
    setState('sending');
    const body = new FormData();
    Object.entries(form).forEach(([key, value]) => body.append(key, value));
    try {
      const res = await fetch('https://formspree.io/f/xjkobegq', {
        method: 'POST',
        body,
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error('Request failed');
      setState('sent');
      setForm(empty);
    } catch (error) {
      setState('failed');
    }
  };

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="wrap contact-grid">
        <div className="contact-lead">
          <h2 id="contact-title">Have a role or a project in mind?</h2>
          <p>Email is the quickest way to reach me, or use the form.</p>
          <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}</a>
          <div className="contact-social">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><FaLinkedin aria-hidden="true" /> LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer"><FaGithub aria-hidden="true" /> GitHub</a>
          </div>
        </div>

        <form className="contact-form" onSubmit={submit}>
          <div className="field">
            <label htmlFor="c-name">Your name</label>
            <input id="c-name" name="name" autoComplete="name" value={form.name} onChange={update} required />
          </div>
          <div className="field">
            <label htmlFor="c-email">Your email</label>
            <input id="c-email" name="email" type="email" autoComplete="email" value={form.email} onChange={update} required />
          </div>
          <div className="field">
            <label htmlFor="c-message">Message</label>
            <textarea id="c-message" name="message" rows="5" value={form.message} onChange={update} required />
          </div>
          <button className="button button-solid" type="submit" disabled={state === 'sending'}>
            {state === 'sending' ? 'Sending message…' : 'Send message'}
          </button>
          {state === 'sent' && <p className="form-note is-ok" role="status">Message sent. I’ll reply to the email you gave.</p>}
          {state === 'failed' && (
            <p className="form-note is-error" role="alert">
              The message didn’t go through. Check your connection and try again, or email {profile.email} directly.
            </p>
          )}
        </form>
      </div>
    </section>
  );
};

export default Contact;
