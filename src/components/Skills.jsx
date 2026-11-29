import { Code2, Cpu, Database, Globe } from 'lucide-react';
import { skillGroups } from '../data/portfolioData';

const groupIcons = [Code2, Cpu, Globe, Database];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">03 / Technical Stack</div>
          <h2 className="section-title">Skills &amp; Technologies</h2>
          <p className="section-subtitle">
            Core languages, machine learning libraries, and full-stack frameworks used across my
            projects and hackathon builds.
          </p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = groupIcons[index % groupIcons.length];
            return (
              <div key={group.category} className="glass-card">
                <h3 className="skill-group-title">
                  <Icon size={18} style={{ color: 'var(--accent)' }} />
                  <span>{group.category}</span>
                </h3>
                <div className="pill-list">
                  {group.items.map((item) => (
                    <span key={item} className="skill-pill">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
