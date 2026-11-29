import { useState } from 'react';
import { ArrowRight, Check, Copy, FileText, Github, Linkedin } from 'lucide-react';
import { profile } from '../data/portfolioData';

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-grid">
          <div>
            <div className="availability-pill">
              <span className="pulse-dot" aria-hidden="true" />
              <span>{profile.availability}</span>
            </div>

            <h1 className="hero-title">
              Hi, I&apos;m <span className="hero-gradient">{profile.name}</span>
            </h1>

            <p className="hero-role">{profile.role}</p>
            <p className="hero-bio">{profile.bio}</p>

            <div className="hero-actions">
              <a href="#projects" className="btn btn-primary">
                Explore Projects
                <ArrowRight size={17} />
              </a>

              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                <Github size={17} />
                GitHub
              </a>

              {profile.links.linkedin && (
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary"
                >
                  <Linkedin size={17} />
                  LinkedIn
                </a>
              )}

              {profile.links.resume && (
                <a
                  href={profile.links.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary"
                >
                  <FileText size={17} />
                  Resume
                </a>
              )}

              <button type="button" className="btn btn-secondary" onClick={handleCopyEmail}>
                {copied ? <Check size={17} /> : <Copy size={17} />}
                {copied ? 'Email Copied' : 'Copy Email'}
              </button>
            </div>
          </div>

          <div className="hero-photo-wrap">
            <div className="hero-photo-card">
              <img
                src={profile.photo}
                alt={profile.name}
                className="hero-photo"
              />
              <div className="hero-photo-caption">
                <span>@DeekshithaSrikakula</span>
                <span>CSE (DS)</span>
              </div>
            </div>
          </div>
        </div>

        <div className="highlights-strip">
          {profile.highlights.map((item) => (
            <div key={item.label} className="highlight-card">
              <div className="highlight-value">{item.value}</div>
              <div className="highlight-label">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
