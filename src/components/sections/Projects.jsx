import { useState } from 'react';
import { FaGithub, FaArrowUpRightFromSquare } from 'react-icons/fa6';
import projects from '../../data/projects';

const filters = ['All', 'Full stack', 'Front end', 'Back end', 'Team'];

function matchesFilter(project, filter) {
  if (filter === 'All') {
    return true;
  }
  if (filter === 'Team') {
    return project.team;
  }
  return project.category === filter;
}

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const shown = projects.filter((project) => matchesFilter(project, filter));

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section__head reveal">
          <h2 className="section__title">Projects</h2>
          <p className="section__intro">Built during the University of Arizona full-stack program. Team projects are marked.</p>
        </div>

        <div className="filters reveal" role="group" aria-label="Filter projects">
          {filters.map((name) => (
            <button
              key={name}
              type="button"
              className={`chip ${filter === name ? 'chip--active' : ''}`}
              aria-pressed={filter === name}
              onClick={() => setFilter(name)}
            >
              {name}
              <span className="chip__count">{projects.filter((project) => matchesFilter(project, name)).length}</span>
            </button>
          ))}
        </div>

        {/* The key makes the cards play their entrance animation again when the filter changes */}
        <ul className="grid" key={filter}>
          {shown.map((project, index) => (
            <li key={project.title} className="card" style={{ '--i': index }}>
              <div className="card__media">
                <img className="card__image" src={project.image} alt="" loading="lazy" />
                <span className="card__category">{project.category}</span>
              </div>

              <div className="card__body">
                <h3 className="card__title">
                  {project.title}
                  {project.team && <span className="badge">Team</span>}
                </h3>

                <p>{project.description}</p>

                <ul className="tags">
                  {project.tech.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>

                <div className="card__links">
                  {project.comingSoon && <span className="card__pending">Live demo coming soon</span>}

                  {!project.comingSoon && project.liveUrl && (
                    <a className="card__link card__link--primary" href={project.liveUrl}>
                      <FaArrowUpRightFromSquare /> {project.liveLabel || 'Live demo'}
                    </a>
                  )}

                  <a className="card__link" href={project.codeUrl}>
                    <FaGithub /> Code
                  </a>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
