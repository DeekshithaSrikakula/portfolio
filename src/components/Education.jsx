import { Award, ExternalLink, GraduationCap } from 'lucide-react';
import { credentials, education } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">05 / Background</div>
          <h2 className="section-title">Education &amp; Certifications</h2>
        </div>

        <div className="edu-grid">
          <div>
            <h3 className="timeline-heading">
              <GraduationCap size={20} style={{ color: 'var(--accent)' }} />
              <span>Education</span>
            </h3>
            <div className="timeline">
              {education.map((item) => (
                <div key={item.title} className="timeline-item">
                  <div className="timeline-title">{item.title}</div>
                  <div className="timeline-org">{item.institution}</div>
                  <div className="timeline-meta">{item.period}</div>
                  {item.detail && <p className="timeline-detail">{item.detail}</p>}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="timeline-heading">
              <Award size={20} style={{ color: 'var(--accent)' }} />
              <span>Certifications</span>
            </h3>
            <div className="timeline">
              {credentials.map((item) => (
                <div key={item.title} className="timeline-item">
                  <div className="timeline-title">{item.title}</div>
                  <div className="timeline-org">{item.issuer}</div>
                  {item.credentialUrl && (
                    <a
                      href={item.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link"
                      style={{ marginTop: '0.6rem', display: 'inline-flex' }}
                    >
                      <ExternalLink size={14} />
                      <span>View Credential</span>
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
