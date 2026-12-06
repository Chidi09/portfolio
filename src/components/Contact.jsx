import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';

const Contact = ({ personalData }) => {
  const [copied, setCopied] = useState(false);

  const socials = [
    { label: 'GitHub', href: personalData.github },
    { label: 'LinkedIn', href: personalData.linkedin },
    { label: 'X / Twitter', href: personalData.twitter },
    { label: 'WhatsApp', href: personalData.whatsapp },
    { label: 'Full-Stack CV', href: personalData.cvUrl },
  ];

  return (
    <section id="contact" className="contact-section">
      <div className="contact-top">
        <span className="small-pill">
          <i className="status-dot" /> OPEN TO THE RIGHT PROJECT
        </span>
        <span className="mini-label">HAVE SOMETHING IN MIND?</span>
      </div>

      <div className="contact-headline reveal">
        <h2>
          LET’S MAKE
          <br />
          SOMETHING <span>GOOD.</span>
        </h2>
        <a
          className="contact-star"
          href={`mailto:${personalData.email}`}
          aria-label="Email Chidi about a project"
        >
          <ArrowUpRight size={55} strokeWidth={1.2} />
        </a>
      </div>

      <div className="contact-bottom">
        <div>
          <p>
            A new product, a stubborn system, or an idea
            <br />
            you can’t stop thinking about. Let’s talk.
          </p>
          <div className="contact-email">
            <a href={`mailto:${personalData.email}`}>{personalData.email}</a>
            <button
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(personalData.email);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                } catch {
                  window.location.href = `mailto:${personalData.email}`;
                }
              }}
              aria-label={copied ? 'Email copied' : 'Copy email address'}
            >
              {copied ? <Check size={19} /> : <Copy size={18} />}
            </button>
            <span aria-live="polite">{copied ? 'Copied!' : ''}</span>
          </div>
        </div>

        <div className="contact-socials">
          {socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
              {s.label}
              <ArrowUpRight size={15} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
