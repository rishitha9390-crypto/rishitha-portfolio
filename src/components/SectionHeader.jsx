export default function SectionHeader({ eyebrow, title, subtitle, id }) {
  return (
    <header className="section-header">
      {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
      <h2 id={id} className="section-title">
        {title}
      </h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </header>
  );
}
