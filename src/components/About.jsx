import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import portraitCutout from '../assets/portrait-cutout.webp';

const About = ({ personalData }) => {
  return (
    <section id="about" className="about-section studio-section">
      <div className="section-kicker">
        <span>
          <i /> THE HUMAN BEHIND THE CODE
        </span>
        <span>03 / A LITTLE ABOUT ME</span>
      </div>

      <div className="about-statement reveal">
        <span className="small-pill">ABOUT ME</span>
        <h2>
          I LIKE COMPLEX PROBLEMS.
          <br />
          I LOVE MAKING THEM
          <br />
          <span>FEEL SIMPLE.</span>
        </h2>
        <p>
          A software engineer with a soft spot for good interfaces,
          <br className="desktop-break" /> thoughtful systems, and the details most people never notice.
        </p>
      </div>

      <div className="about-orbit">
        <div className="about-stat stat-one">
          <strong>40+</strong>
          <span>Live websites &amp; platforms shipped</span>
        </div>

        <div className="about-stat stat-two">
          <strong>89</strong>
          <span>Published packages across 4 registries</span>
        </div>

        <div className="about-portrait">
          <img src={portraitCutout} alt="Chidi Ben" loading="lazy" />
          <span className="about-portrait-tag">
            Always building. <span>✳</span>
          </span>
        </div>

        <div className="about-stat stat-three">
          <strong>33K+</strong>
          <span>Rust crate downloads on crates.io</span>
        </div>

        <div className="about-stat stat-four">
          <strong>NG ↗ UK · US</strong>
          <span>Local roots. Global work.</span>
        </div>
      </div>

      <div className="about-bottom">
        <div className="about-intro">
          <span className="mini-label">LAGOS, NIGERIA / WORKING WORLDWIDE</span>
          <h3>
            CURIOUS BY NATURE.
            <br />
            ENGINEER BY <em>choice.</em>
          </h3>
          <p>{personalData.aboutDetailed}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', alignItems: 'center' }}>
            <a
              className="text-link"
              href={personalData.github}
              target="_blank"
              rel="noreferrer"
            >
              See what I’m building on GitHub <ArrowUpRight size={17} />
            </a>
            <a
              className="text-link"
              href={personalData.cvUrl}
              target="_blank"
              rel="noreferrer"
            >
              Download Full-Stack CV <ArrowUpRight size={17} />
            </a>
          </div>
        </div>

        <div className="experience-list">
          <span className="mini-label">A LITTLE BACKGROUND</span>
          {personalData.experience.map((exp) => (
            <article key={exp.company}>
              <span>{exp.period}</span>
              <h4>{exp.role}</h4>
              <p>{exp.company}</p>
              <small>{exp.location}</small>
              <div className="skill-tags">
                {exp.stack.slice(0, 5).map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </article>
          ))}

          <div className="education-line">
            <span>✳</span>
            <p>
              {personalData.education.degree}
              <small>
                {personalData.education.institution} · {personalData.education.years}
              </small>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
