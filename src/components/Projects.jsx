import { useState } from 'react';
import { Github, PlayCircle } from 'lucide-react';
import { projectCategories, projects } from '../data/portfolioData';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.categories.includes(activeCategory));

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">04 / Selected Work</div>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            Real-world builds spanning accessibility platforms, anomaly-ranking APIs, local RAG
            pipelines, and real-time transit dashboards.
          </p>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Filter projects by category">
          {projectCategories.map((category) => {
            const count =
              category === 'All'
                ? projects.length
                : projects.filter((p) => p.categories.includes(category)).length;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category} ({count})
              </button>
            );
          })}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <article key={project.id} className="glass-card project-card">
              <div>
                <div className="project-top">
                  <span className="project-badge">{project.badge}</span>
                  <span className="project-year">{project.year}</span>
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
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link"
                    >
                      <Github size={15} />
                      <span>Source Code</span>
                    </a>
                  ) : (
                    <span className="project-link-muted">Academic / Local Build</span>
                  )}

                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link"
                    >
                      <PlayCircle size={15} />
                      <span>{project.demoLabel || 'Live Demo'}</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
