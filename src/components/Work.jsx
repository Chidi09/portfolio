import React, { useEffect, useMemo, useRef, useState } from 'react';
import { FaGithub } from 'react-icons/fa';
import { ArrowDownRight, ArrowUpRight, Braces, Search, X } from 'lucide-react';
import { allProjects, flagshipProjects } from '../data/portfolioData';

const normalizeKey = (project) => {
  if (!project.projectUrl) return project.title.toLowerCase();
  try {
    const u = new URL(project.projectUrl);
    return u.hostname.replace(/^www\./, '') + u.pathname.replace(/\/$/, '');
  } catch {
    return project.title.toLowerCase();
  }
};

const classifyProject = (project) => {
  const haystack = `${project.title} ${project.category}`;
  if (/bloom|mobile/i.test(haystack)) return 'Mobile';
  if (/djangors|nextgin|spryteo|crush|varian language|ios-gfx-sim|systems & packages|developer tooling|compilers/i.test(haystack)) {
    return 'Systems & packages';
  }
  return 'Websites';
};

const priorityHosts = [
  '3dgardenroomstudio.com',
  'next-gin.dev',
  'thefemalecycle.org',
  'cliftonvilleplace.com',
  'variantrades.com',
  'gogoapp.com.ng',
  'app.gogoapp.com.ng',
  'jollofnaija.com',
  'gazillioncri.com',
  'djangors.vercel.app',
  'bloom-platform-ten.vercel.app',
  'spryteo.vercel.app',
  'styledbymo.co.uk',
  'deniqwears.com',
  'allsmartagro.com',
  'fascord.co.uk',
  'olpdf.xyz',
];

const mergedMap = new Map();
for (const proj of [...flagshipProjects, ...allProjects]) {
  const key = normalizeKey(proj);
  const existing = mergedMap.get(key);
  mergedMap.set(key, {
    ...existing,
    ...proj,
    title: existing?.title || proj.title,
    previewImage: proj.previewImage || existing?.previewImage,
    kind: classifyProject(proj),
  });
}

const catalogProjects = [...mergedMap.values()].sort((a, b) => {
  const rank = (item) => {
    const idx = priorityHosts.indexOf(normalizeKey(item));
    return idx < 0 ? priorityHosts.length : idx;
  };
  return rank(a) - rank(b);
});

const displayTitle = (project) =>
  project.title === 'NaijaJollof'
    ? 'JollofNaija'
    : project.title === 'GoGo Super-App'
      ? 'GoGo — The landing'
      : project.title;

const displayHost = (project) =>
  project.projectUrl
    ? new URL(project.projectUrl).hostname.replace(/^www\./, '')
    : 'Independent project';

const ProjectDialog = ({ project, close }) => {
  const dialogRef = useRef(null);

  useEffect(() => {
    dialogRef.current.showModal();
    document.documentElement.classList.add('dialog-open');
    return () => document.documentElement.classList.remove('dialog-open');
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="project-dialog"
      aria-labelledby="project-dialog-title"
      onCancel={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="project-dialog-inner">
        <button
          className="dialog-close social-circle"
          onClick={close}
          aria-label="Close project details"
        >
          <X size={22} />
        </button>

        {project.previewImage && (
          <img
            className="dialog-preview"
            src={project.previewImage}
            alt={`${displayTitle(project)} website preview`}
          />
        )}

        <div className="dialog-copy">
          <span className="mini-label">
            {project.kind} / {project.year}
          </span>
          <h2 id="project-dialog-title">{displayTitle(project)}</h2>
          <p>{project.description}</p>

          {project.architecture?.length > 0 && (
            <div className="architecture-notes">
              <h3>
                <Braces size={17} /> Inside the build
              </h3>
              <ul>
                {project.architecture.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="skill-tags">
            {project.tech?.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>

          <div className="dialog-links">
            {project.projectUrl && (
              <a
                className="pill-button"
                href={project.projectUrl}
                target="_blank"
                rel="noreferrer"
              >
                Visit live site <ArrowUpRight size={16} />
              </a>
            )}
            {project.githubUrl && (
              <a
                className="text-link"
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
              >
                <FaGithub /> View code <ArrowUpRight size={15} />
              </a>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
};

const Work = () => {
  const [filter, setFilter] = useState('All work');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(
    () =>
      catalogProjects.filter(
        (p) =>
          (filter === 'All work' || p.kind === filter) &&
          [p.title, p.description, ...(p.tech || [])]
            .join(' ')
            .toLowerCase()
            .includes(query.toLowerCase().trim())
      ),
    [filter, query]
  );

  const withPreviews = filtered.filter((p) => p.previewImage);
  const withoutPreviews = filtered.filter((p) => !p.previewImage);

  return (
    <section id="work" className="work-section studio-section">
      <span className="anchor-marker" id="websites" aria-hidden="true" />
      <span className="anchor-marker" id="flagships" aria-hidden="true" />
      <span className="anchor-marker" id="archive" aria-hidden="true" />

      <div className="section-kicker">
        <span>
          <i /> A FEW THINGS I’VE PUT INTO THE WORLD
        </span>
        <span>01 / SELECTED WORK</span>
      </div>

      <div className="work-title-row reveal">
        <h2>
          SELECTED <span>WORK</span>
          <sup>({catalogProjects.length})</sup>
        </h2>
        <span className="work-handnote">
          made to work.
          <br />
          made to feel good. <ArrowDownRight size={24} />
        </span>
      </div>

      <div className="work-toolbar">
        <div className="work-filters" role="group" aria-label="Filter projects">
          {['All work', 'Websites', 'Systems & packages', 'Mobile'].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              aria-pressed={filter === tab}
            >
              {tab}
              <span>
                {catalogProjects.filter((p) => tab === 'All work' || p.kind === tab).length}
              </span>
            </button>
          ))}
        </div>

        <label className="work-search">
          <Search size={15} />
          <input
            aria-label="Search projects"
            placeholder="Find a project…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>

      <div className="work-grid" aria-live="polite">
        {withPreviews.map((project, idx) => (
          <article
            key={normalizeKey(project)}
            className="work-card"
            style={{ '--card-delay': `${Math.min(idx, 3) * 55}ms` }}
          >
            <button
              className="work-visual"
              onClick={() => setSelected(project)}
              aria-label={`Explore ${displayTitle(project)}`}
            >
              <img
                src={project.previewImage}
                alt={`${displayTitle(project)} website hero`}
                loading="lazy"
                width="1440"
                height="1000"
              />
              <span className="work-image-label">
                {project.architecture?.length ? (
                  <>
                    <Braces size={13} /> Inside the build
                  </>
                ) : (
                  <>
                    {project.kind} <ArrowUpRight size={12} />
                  </>
                )}
              </span>
              <span className="work-open-circle">
                <ArrowUpRight size={24} />
              </span>
            </button>

            <div className="work-card-meta">
              <div>
                <span className="project-index">
                  {String(idx + 1).padStart(2, '0')} / {project.year}
                </span>
                <h3>
                  <button onClick={() => setSelected(project)}>
                    {displayTitle(project)}
                  </button>
                </h3>
              </div>
              <a
                href={project.projectUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Visit ${displayTitle(project)}`}
              >
                <span>{displayHost(project)}</span>
                <ArrowUpRight size={18} />
              </a>
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="work-empty">
          <p>No projects match “{query}”.</p>
          <button
            className="text-link"
            onClick={() => {
              setQuery('');
              setFilter('All work');
            }}
          >
            Show all projects <ArrowUpRight size={16} />
          </button>
        </div>
      )}

      {withoutPreviews.length > 0 && (
        <details
          className="project-index-list"
          open={query.trim() ? true : undefined}
        >
          <summary>
            MORE THINGS I’VE BUILT{' '}
            <span>
              {withoutPreviews.length} projects <ArrowDownRight size={16} />
            </span>
          </summary>
          <div>
            {withoutPreviews.map((project) => (
              <div key={normalizeKey(project)} className="index-project">
                <button onClick={() => setSelected(project)}>
                  <span>{project.title}</span>
                  <small>{project.category}</small>
                </button>
                {project.projectUrl || project.githubUrl ? (
                  <a
                    href={project.projectUrl || project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${project.title}`}
                  >
                    <ArrowUpRight size={21} />
                  </a>
                ) : (
                  <span className="mini-label">INDEPENDENT WORK</span>
                )}
              </div>
            ))}
          </div>
        </details>
      )}

      {selected && (
        <ProjectDialog project={selected} close={() => setSelected(null)} />
      )}
    </section>
  );
};

export default Work;
