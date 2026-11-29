import { Briefcase, Sparkles } from 'lucide-react';
import { experience, leadership } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">02 / Experience &amp; Leadership</div>
          <h2 className="section-title">Internship &amp; Campus Leadership</h2>
          <p className="section-subtitle">
            Hands-on industry experience building multilingual LLM workflows alongside active
            leadership in technical communities.
          </p>
        </div>

        <div className="experience-layout">
          {experience.map((item) => (
            <article key={item.role} className="glass-card experience-card">
              <div className="experience-header">
                <div className="experience-title-wrap">
                  <div className="card-icon" style={{ marginBottom: 0 }}>
                    <Briefcase size={20} />
                  </div>
                  <div>
                    <h3 className="card-title" style={{ marginBottom: '0.15rem' }}>
                      {item.role}
                    </h3>
                    <div className="experience-company">{item.company}</div>
                  </div>
                </div>

                <div className="experience-badges">
                  <span className="project-badge">{item.duration}</span>
                  <span className="status-pill">{item.status}</span>
                </div>
              </div>

              <ul className="project-highlights" style={{ marginTop: '1.15rem' }}>
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <div className="project-stack" style={{ marginTop: '1.15rem', marginBottom: 0 }}>
                {item.tags.map((tag) => (
                  <span key={tag} className="stack-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}

          <div className="leadership-grid">
            {leadership.map((item) => (
              <article key={item.title} className="glass-card">
                <div className="skill-group-title" style={{ marginBottom: '0.55rem' }}>
                  <Sparkles size={17} style={{ color: 'var(--accent)' }} />
                  <span>{item.title}</span>
                </div>
                <p className="card-text">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
