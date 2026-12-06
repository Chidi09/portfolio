import React, { useRef, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Braces, Check, Copy, UserRound } from 'lucide-react';
import portraitCutout from '../assets/portrait-cutout.webp';

const Hero = ({ personalData, scrollToSection }) => {
  const [isSource, setIsSource] = useState(false);
  const [copied, setCopied] = useState(false);
  const heroRef = useRef(null);

  return (
    <section
      id="hero"
      className="studio-hero"
      ref={heroRef}
      onPointerMove={(e) => {
        if (
          e.pointerType !== 'mouse' ||
          window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ) {
          return;
        }
        const rect = e.currentTarget.getBoundingClientRect();
        heroRef.current?.style.setProperty(
          '--portrait-x',
          `${((e.clientX - rect.left) / rect.width - 0.5) * 13}px`
        );
        heroRef.current?.style.setProperty(
          '--portrait-y',
          `${((e.clientY - rect.top) / rect.height - 0.5) * 9}px`
        );
      }}
      onPointerLeave={() => {
        heroRef.current?.style.setProperty('--portrait-x', '0px');
        heroRef.current?.style.setProperty('--portrait-y', '0px');
      }}
    >
      <div className="hero-eyebrow">
        <span>
          <i className="status-dot" /> Backend developer @ SkyGrid Tech
        </span>
        <span>
          Lagos, NG <span className="eyebrow-divider">/</span> Working worldwide
        </span>
      </div>

      <div className="hero-collage">
        <div className="hero-background-word" aria-hidden="true">
          ENGINEER
        </div>

        <div className={`portrait-scene ${isSource ? 'is-source' : ''}`}>
          <div className="portrait-arch">
            <div className="arch-grid" aria-hidden="true" />
            <img
              className="hero-cutout"
              src={portraitCutout}
              alt="Illustrated portrait of Chidi Ben"
              fetchPriority="high"
            />
            <div className="portrait-source" aria-hidden={!isSource}>
              <span className="code-file">
                <i /> human.config.ts
              </span>
              <pre>
                <span className="code-purple">const</span> chidi = {'{\n'}
                {'  '}role: <span>&quot;full-stack &amp; systems engineer&quot;</span>,{'\n'}
                {'  '}at: <span>&quot;SkyGrid Tech&quot;</span>,{'\n'}
                {'  '}basedIn: <span>&quot;Lagos, Nigeria&quot;</span>,{'\n'}
                {'  '}packages: <span>&quot;89 across 4 registries&quot;</span>,{'\n'}
                {'  '}caresAbout: [{'\n'}
                {'    '}<span>&quot;thoughtful interfaces&quot;</span>,{'\n'}
                {'    '}<span>&quot;resilient systems&quot;</span>,{'\n'}
                {'    '}<span>&quot;the little details&quot;</span>
                {'\n  '}],{'\n'}
                {'}'};
              </pre>
              <div className="code-footer">
                <span className="status-dot" /> Always a work in progress.
              </div>
            </div>
          </div>

          <span className="floating-tag tag-rust">
            Rust &amp; Go <Braces size={15} />
          </span>
          <span className="floating-tag tag-product">A product-minded human ✳</span>

          <div className="portrait-mode" role="group" aria-label="Portrait display mode">
            <button aria-pressed={!isSource} onClick={() => setIsSource(false)}>
              <UserRound size={14} /> Human
            </button>
            <button aria-pressed={isSource} onClick={() => setIsSource(true)}>
              <Braces size={14} /> Source
            </button>
          </div>
        </div>

        <div className="hero-signature" aria-hidden="true">
          <span>Chidi</span>
          <span>Ben.</span>
        </div>

        <div className="hero-introduction">
          <p>
            Hi there, I’m <strong>Chidi Ben</strong>{' '}
            <span className="hello-wave" aria-hidden="true">
              ✌
            </span>
          </p>
          <h1>
            SOFTWARE.
            <br />
            SYSTEMS.
            <br />
            <span>A HUMAN TOUCH.</span>
          </h1>
          <button
            className="text-link hero-work-link"
            onClick={() => scrollToSection('work')}
          >
            Explore my work <ArrowDownRight size={20} />
          </button>
        </div>

        <div className="hero-note">
          <span className="mini-label">THOUGHTFUL BY DESIGN. SOLID BY ENGINEERING.</span>
          <p>
            I turn complex ideas into software that feels <em>effortless.</em>
          </p>
          <div className="hero-note-bottom">
            <button
              className="email-link"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(personalData.email);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                } catch {
                  window.location.href = `mailto:${personalData.email}`;
                }
              }}
            >
              {copied ? 'Email copied!' : personalData.email}{' '}
              {copied ? <Check size={13} /> : <Copy size={13} />}
            </button>
            <a
              href={`mailto:${personalData.email}`}
              className="sunburst-link"
              aria-label="Let’s build something together"
            >
              <span>
                LET’S
                <br />
                BUILD <ArrowUpRight size={17} />
              </span>
            </a>
          </div>
        </div>
      </div>

      <div className="hero-footnote">
        <span>
          BACKEND DEVELOPER <b>↳</b> SKYGRID TECH
        </span>
        <span>FROM THE FIRST PIXEL TO THE LAST DEPLOY.</span>
        <span className="scroll-cue">
          SCROLL TO EXPLORE <ArrowDownRight size={15} />
        </span>
      </div>
    </section>
  );
};

export default Hero;
