import { useState } from 'react';
import { CheckCircle2, ClipboardCheck, Clock, ExternalLink, Github } from 'lucide-react';
import careerverseVisual from '../assets/project-careerverse.svg';
import chatbotVisual from '../assets/project-chatbot.svg';
import meetingAiVisual from '../assets/project-meeting-ai.svg';
import vedanVisual from '../assets/project-vedan.svg';
import yuvasathiVisual from '../assets/project-yuvasathi.svg';

const PROJECT_VISUALS = {
  yuvasathi: {
    src: yuvasathiVisual,
    alt: 'Illustration of Yuvasathi Youth Employment Portal showing job seeker profiles, resume builder, skill matching, employer verification, and SMS/email notifications',
  },
  careerverse: {
    src: careerverseVisual,
    alt: 'Illustration of CareerVerse AI platform showing student profile, AI mentor chat, and career recommendations',
  },
  vedan: {
    src: vedanVisual,
    alt: 'Illustration of VEDAN AI fitness application showing posture analysis, rep counting, and hunter rank progression',
  },
  'meeting-ai': {
    src: meetingAiVisual,
    alt: 'Illustration of AI Meeting Intelligence Assistant transforming meeting transcripts via Gemini and Pydantic into summaries, action items, risks, and follow-ups',
  },
  chatbot: {
    src: chatbotVisual,
    alt: 'Illustration of AI Assistant & Chatbot showing prompt context pipeline and interactive conversational UI',
  },
};

export default function ProjectCard({ project, wide = false }) {
  const [screenshotFailed, setScreenshotFailed] = useState(false);
  const fallbackVisual = project.visualKey ? PROJECT_VISUALS[project.visualKey] : null;
  const hasRealScreenshot = Boolean(project.screenshot?.trim()) && !screenshotFailed;
  const mediaSrc = hasRealScreenshot ? project.screenshot.trim() : fallbackVisual?.src;
  const mediaAlt = hasRealScreenshot
    ? project.screenshotAlt || `${project.title} application screenshot`
    : fallbackVisual?.alt || `${project.title} preview`;

  const githubUrl = project.githubUrl?.trim() || '';
  const demoUrl = project.demoUrl?.trim() || '';
  const hasTechStack = Array.isArray(project.techStack) && project.techStack.length > 0;
  const hasActions = Boolean(githubUrl || demoUrl);
  const hasSplitStatus =
    Array.isArray(project.implementedFeatures) ||
    Array.isArray(project.inDevelopmentFeatures);

  return (
    <article className={`glass-card project-card ${wide ? 'project-card-wide' : ''}`}>
      {mediaSrc && (
        <div className={`project-media ${hasRealScreenshot ? 'has-screenshot' : ''}`}>
          <img
            src={mediaSrc}
            alt={mediaAlt}
            loading="lazy"
            onError={() => {
              if (hasRealScreenshot) {
                setScreenshotFailed(true);
              }
            }}
          />
          {project.badge && <span className="project-category-pill">{project.badge}</span>}
        </div>
      )}

      <div className="project-body">
        <div className="project-title-row">
          <div>
            {!mediaSrc && project.badge && (
              <span
                className="section-eyebrow"
                style={{ marginBottom: '0.6rem', fontSize: '0.72rem' }}
              >
                {project.badge}
              </span>
            )}
            <h3 className="project-title">{project.title}</h3>
          </div>

          {project.status && (
            <span
              className={`project-status-pill ${
                project.status.toLowerCase().includes('development') ? 'is-active-dev' : ''
              }`}
            >
              {project.status}
            </span>
          )}
        </div>

        <p className="project-desc">{project.description}</p>

        {project.contribution && (
          <div className="project-contribution">
            <div className="project-contribution-head">
              <ClipboardCheck size={15} aria-hidden="true" />
              <span>My Contribution</span>
            </div>
            <p className="project-contribution-text">{project.contribution}</p>
          </div>
        )}

        {hasSplitStatus ? (
          <div className="project-split-features">
            {project.implementedFeatures?.length > 0 && (
              <div>
                <p className="project-subhead">Implemented Features</p>
                <ul className="project-features">
                  {project.implementedFeatures.map((feature) => (
                    <li key={feature} className="project-feature-item">
                      <CheckCircle2 size={15} aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {project.inDevelopmentFeatures?.length > 0 && (
              <div>
                <p className="project-subhead project-subhead-dev">Under Development</p>
                <ul className="project-features">
                  {project.inDevelopmentFeatures.map((feature) => (
                    <li key={feature} className="project-feature-item project-feature-dev">
                      <Clock size={15} aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ) : (
          project.features &&
          project.features.length > 0 && (
            <div>
              <p className="project-subhead">{project.featuresLabel || 'Key Features'}</p>
              <ul className="project-features">
                {project.features.map((feature) => (
                  <li key={feature} className="project-feature-item">
                    <CheckCircle2 size={15} aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )
        )}

        {hasTechStack && (
          <div>
            <p className="project-subhead">Technology Stack</p>
            <ul className="project-tech-list" aria-label={`${project.title} tech stack`}>
              {project.techStack.map((tech) => (
                <li key={tech} className="chip">
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        )}

        {hasActions && (
          <div className="project-actions">
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
                aria-label={`View ${project.title} source code on GitHub`}
              >
                <Github size={15} aria-hidden="true" />
                <span>GitHub Repo</span>
              </a>
            )}

            {demoUrl && (
              <a
                href={demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost btn-sm"
                aria-label={`Open ${project.title} live demo`}
              >
                <ExternalLink size={15} aria-hidden="true" />
                <span>Live Demo</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
