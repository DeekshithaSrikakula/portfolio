import { Github } from 'lucide-react';
import { projects } from '../data/portfolioData';

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">04 / Projects</div>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            Full-stack web and AI-powered applications built with React, FastAPI, Node.js,
            Express.js, SQLite, and MongoDB.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article key={project.id} className="glass-card project-card">
              <div>
                <div className="project-top">
                  <span className="project-badge">{project.badge}</span>
                </div>

                <h3 className="project-title">{project.title}</h3>
                <div className="project-subtitle">{project.subtitle}</div>
                <p className="project-summary">{project.summary}</p>

                <ul className="project-highlights">
                  {project.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="project-stack">
                  {project.stack.map((tech) => (
                    <span key={tech} className="stack-tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-links">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    <Github size={15} />
                    <span>GitHub Repository</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
