import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionHeader from '../components/SectionHeader';

export default function Experience({ config }) {
  if (!config?.enabled || !config?.items?.length) {
    return null;
  }

  return (
    <section
      id="experience"
      className="section section-alt"
      aria-labelledby="experience-heading"
    >
      <div className="container">
        <Reveal>
          <SectionHeader
            id="experience-heading"
            eyebrow="Experience"
            title={config.sectionTitle}
            subtitle={config.sectionSubtitle}
          />
        </Reveal>

        <div className="experience-list">
          {config.items.map((item, index) => (
            <Reveal key={item.id} delay={(index % 2) + 1}>
              <article className="glass-card experience-card">
                <div className="experience-header">
                  <div className="experience-role-wrap">
                    <div className="experience-icon-box" aria-hidden="true">
                      <Briefcase size={20} />
                    </div>
                    <div>
                      <h3 className="experience-role">{item.role}</h3>
                      <p className="experience-org">{item.organization}</p>
                    </div>
                  </div>

                  <div className="cert-meta">
                    {item.period && (
                      <span className="cert-meta-item">
                        <Calendar size={14} aria-hidden="true" />
                        <span>{item.period}</span>
                      </span>
                    )}
                    {item.location && (
                      <span className="cert-meta-item">
                        <MapPin size={14} aria-hidden="true" />
                        <span>{item.location}</span>
                      </span>
                    )}
                  </div>
                </div>

                {item.highlights?.length > 0 && (
                  <ul className="experience-highlights">
                    {item.highlights.map((point) => (
                      <li key={point} className="experience-highlight-item">
                        <CheckCircle2 size={15} aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {item.technologies?.length > 0 && (
                  <ul className="project-tech-list" aria-label="Core responsibilities and focus areas">
                    {item.technologies.map((tech) => (
                      <li key={tech} className="chip">
                        {tech}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
