import { Code2, GraduationCap, Sparkles } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionHeader from '../components/SectionHeader';

const HIGHLIGHT_ICONS = [GraduationCap, Code2, Sparkles];

export default function About({ profile }) {
  return (
    <section id="about" className="section section-alt" aria-labelledby="about-heading">
      <div className="container">
        <Reveal>
          <SectionHeader
            id="about-heading"
            eyebrow="About Me"
            title={profile.about.title}
            subtitle="Combining an Electronics and Communication Engineering foundation with modern full-stack and AI development."
          />
        </Reveal>

        <div className="about-grid">
          <Reveal className="glass-card about-story">
            {profile.about.paragraphs.map((paragraph, index) => (
              <p key={index} className={index === 0 ? 'about-lead' : undefined}>
                {paragraph}
              </p>
            ))}
          </Reveal>

          <div className="about-highlights">
            {profile.about.highlights.map((item, index) => {
              const Icon = HIGHLIGHT_ICONS[index] || Sparkles;
              return (
                <Reveal key={item.label} delay={Math.min(index + 1, 3)}>
                  <article className="glass-card highlight-card">
                    <div className="highlight-icon" aria-hidden="true">
                      <Icon size={20} />
                    </div>
                    <div>
                      <p className="highlight-label">{item.label}</p>
                      <h3 className="highlight-value">{item.value}</h3>
                      <p className="highlight-detail">{item.detail}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
