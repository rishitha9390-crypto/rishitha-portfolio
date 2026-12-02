import CertificationCard from '../components/CertificationCard';
import Reveal from '../components/Reveal';
import SectionHeader from '../components/SectionHeader';

export default function Certifications({ certifications, onNotify }) {
  return (
    <section id="certifications" className="section section-alt" aria-labelledby="certifications-heading">
      <div className="container">
        <Reveal>
          <SectionHeader
            id="certifications-heading"
            eyebrow="Certifications"
            title="Credentials & Specialized Learning"
            subtitle="Verified industry certifications with editable issue dates and verification links."
          />
        </Reveal>

        <div className="certs-grid">
          {certifications.map((certification, index) => (
            <Reveal key={certification.id} delay={index + 1}>
              <CertificationCard certification={certification} onNotify={onNotify} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
