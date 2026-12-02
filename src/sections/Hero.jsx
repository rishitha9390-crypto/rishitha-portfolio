import { ArrowRight, Download, Github, GraduationCap, Linkedin, Mail, MapPin } from 'lucide-react';
import heroOrbit from '../assets/hero-orbit.svg';
import ActionLink from '../components/ActionLink';
import Reveal from '../components/Reveal';

export default function Hero({ profile, onNotify }) {
  return (
    <section id="top" className="section hero-section" aria-labelledby="hero-name">
      <div className="container hero-grid">
        <Reveal>
          <div className="hero-badge">
            <span className="hero-badge-dot" aria-hidden="true" />
            <span>{profile.location} &middot; Open to Software &amp; AI Collaborations</span>
          </div>

          <h1 id="hero-name" className="hero-title">
            Hi, I&apos;m <span className="gradient-text">{profile.name}</span>
          </h1>

          <p className="hero-headline">{profile.headline}</p>

          <p className="hero-intro">{profile.heroIntro}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              <span>View Projects</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>

            <a href="#contact" className="btn btn-secondary">
              <Mail size={16} aria-hidden="true" />
              <span>Contact Me</span>
            </a>

            <a
              href={profile.resume.url}
              download={profile.resume.fileName}
              className="btn btn-ghost"
            >
              <Download size={16} aria-hidden="true" />
              <span>{profile.resume.label}</span>
            </a>
          </div>

          <div className="hero-meta-row">
            <div className="hero-meta-details">
              <span className="hero-meta-item">
                <MapPin size={15} aria-hidden="true" />
                <span>{profile.location}</span>
              </span>

              <span className="hero-meta-item">
                <GraduationCap size={15} aria-hidden="true" />
                <span>
                  {profile.education.degree}, {profile.education.institution}
                </span>
              </span>
            </div>

            <div className="hero-social-row">
              <ActionLink
                url={profile.social.github.url}
                className="btn btn-ghost btn-sm"
                ariaLabel="GitHub profile"
                unconfiguredHint="GitHub profile link can be added in src/data/profile.js."
                onNotify={onNotify}
              >
                <Github size={15} aria-hidden="true" />
                <span>GitHub</span>
              </ActionLink>

              <ActionLink
                url={profile.social.linkedin.url}
                className="btn btn-ghost btn-sm"
                ariaLabel="LinkedIn profile"
                unconfiguredHint="LinkedIn profile link can be added in src/data/profile.js."
                onNotify={onNotify}
              >
                <Linkedin size={15} aria-hidden="true" />
                <span>LinkedIn</span>
              </ActionLink>
            </div>
          </div>
        </Reveal>

        <Reveal delay={1}>
          <div className="hero-visual-card">
            <img
              src={heroOrbit}
              alt="Abstract developer and AI architecture illustration showing connected nodes and signal flow"
            />
            <div className="hero-visual-caption">
              <span>stack: react &middot; python &middot; fastapi &middot; llms</span>
              <span className="hero-visual-status">ready</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
