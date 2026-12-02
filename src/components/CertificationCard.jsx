import { Award, Calendar, ExternalLink, Hash } from 'lucide-react';

export default function CertificationCard({ certification }) {
  const credentialUrl = certification.credentialUrl?.trim() || '';
  const hasMeta = Boolean(certification.issueDate || certification.credentialId);

  return (
    <article className="glass-card cert-card">
      <div className="cert-header">
        <div>
          <p className="cert-issuer">{certification.issuer}</p>
          <h3 className="cert-title">{certification.title}</h3>
        </div>
        <div className="cert-badge-icon" aria-hidden="true">
          <Award size={22} />
        </div>
      </div>

      {hasMeta && (
        <div className="cert-meta">
          {certification.issueDate && (
            <span className="cert-meta-item">
              <Calendar size={15} aria-hidden="true" />
              <span>Issued: {certification.issueDate}</span>
            </span>
          )}

          {certification.credentialId && (
            <span className="cert-meta-item">
              <Hash size={15} aria-hidden="true" />
              <span>ID: {certification.credentialId}</span>
            </span>
          )}
        </div>
      )}

      {certification.focusAreas && certification.focusAreas.length > 0 && (
        <ul className="project-tech-list" aria-label="Certification focus areas">
          {certification.focusAreas.map((area) => (
            <li key={area} className="chip">
              {area}
            </li>
          ))}
        </ul>
      )}

      {credentialUrl && (
        <div style={{ marginTop: 'auto', paddingTop: '0.4rem' }}>
          <a
            href={credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary btn-sm"
            aria-label={`Verify ${certification.title}`}
          >
            <ExternalLink size={15} aria-hidden="true" />
            <span>View Credential</span>
          </a>
        </div>
      )}
    </article>
  );
}
