import { BrainCircuit, Layers, Server } from 'lucide-react';
import { focusAreas } from '../data/portfolioData';

const icons = [BrainCircuit, Layers, Server];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">01 / Focus Areas</div>
          <h2 className="section-title">What I Build</h2>
          <p className="section-subtitle">
            I combine data science fundamentals with full-stack engineering to take ideas from
            research prototypes to tested, containerized web applications.
          </p>
        </div>

        <div className="about-grid">
          {focusAreas.map((area, index) => {
            const Icon = icons[index % icons.length];
            return (
              <article key={area.title} className="glass-card">
                <div className="card-icon">
                  <Icon size={21} />
                </div>
                <h3 className="card-title">{area.title}</h3>
                <p className="card-text">{area.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
