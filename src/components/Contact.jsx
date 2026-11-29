import { useState } from 'react';
import { Check, Copy, Github, Globe, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { profile } from '../data/portfolioData';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact-card">
          <div>
            <div className="section-eyebrow">06 / Get In Touch</div>
            <h2 className="section-title">Let&apos;s Connect</h2>
            <p className="section-subtitle">
              Seeking opportunities to contribute and grow as a Software Development Engineer or
              Applied AI/ML Engineer. Reach out directly via email, phone, LinkedIn, or GitHub.
            </p>
            <div className="contact-meta">
              <span className="contact-meta-item">
                <MapPin size={15} />
                <span>{profile.location}</span>
              </span>
              {profile.phone && (
                <a href={`tel:${profile.phone.replace(/\s+/g, '')}`} className="contact-meta-item">
                  <Phone size={15} />
                  <span>{profile.phone}</span>
                </a>
              )}
              <span className="contact-meta-item">
                <Globe size={15} />
                <span>{profile.languages.join(' · ')}</span>
              </span>
            </div>
          </div>

          <div className="contact-actions">
            <a href={`mailto:${profile.email}`} className="btn btn-primary">
              <Mail size={17} />
              <span>Email Me</span>
            </a>

            <button type="button" className="btn btn-secondary" onClick={handleCopy}>
              {copied ? <Check size={17} /> : <Copy size={17} />}
              <span>{copied ? 'Copied!' : profile.email}</span>
            </button>

            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              <Github size={17} />
              <span>GitHub</span>
            </a>

            {profile.links.linkedin && (
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                <Linkedin size={17} />
                <span>LinkedIn</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
