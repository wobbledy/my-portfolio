import { FaGithub, FaArrowUpRightFromSquare } from 'react-icons/fa6';
import projects from '../../data/projects';

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section__title">Projects</h2>
        <p className="section__intro">Built during the University of Arizona full-stack program. Team projects are marked.</p>

        <ul className="grid">
          {projects.map((project) => (
            <li key={project.title} className="card">
              <img className="card__image" src={project.image} alt="" />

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
                    <a className="card__link" href={project.liveUrl}>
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
