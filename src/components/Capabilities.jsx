import React, { useState } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import { personalData, technicalCompetencies } from '../data/portfolioData';

const capabilityHeadings = [
  'SYSTEMS THAT SCALE.',
  'INTERFACES THAT FEEL RIGHT.',
  'DATA WITH A SOLID FOUNDATION.',
  'PACKAGES & TOOLS FOR BUILDERS.',
];

const Capabilities = () => {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="services" className="capabilities studio-section">
      <div className="section-kicker">
        <span>
          <i /> THE WAY I CAN HELP
        </span>
        <span>02 / CAPABILITIES</span>
      </div>

      <div className="capabilities-heading reveal">
        <h2>
          BIG IDEAS.
          <br />
          <span>BUILT PROPERLY.</span>
        </h2>
        <p>
          From a blank canvas to the systems behind it. I care about how it works, how it feels,
          and what happens when people actually use it.
        </p>
      </div>

      <div className="capability-list">
        {technicalCompetencies.map((comp, idx) => (
          <article
            key={comp.domain}
            className={`capability ${openIdx === idx ? 'is-open' : ''}`}
          >
            <button
              className="capability-trigger"
              aria-expanded={openIdx === idx}
              aria-controls={`capability-${idx}`}
              onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
            >
              <span className="capability-number">0{idx + 1}</span>
              <span>{capabilityHeadings[idx] || comp.domain.toUpperCase()}</span>
              <Plus className="capability-plus" strokeWidth={1.2} />
            </button>

            <div
              className="capability-body"
              id={`capability-${idx}`}
              hidden={openIdx !== idx}
            >
              <div>
                <p>{comp.summary}</p>
                <div className="skill-tags">
                  {comp.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
              <a
                className="circle-link"
                href={`mailto:${personalData.email}?subject=${encodeURIComponent(
                  `${comp.domain} project`
                )}`}
                aria-label={`Discuss a ${comp.domain} project`}
              >
                <ArrowUpRight size={26} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Capabilities;
