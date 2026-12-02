import { Code2, Database, Layout, Server, Sparkles, Wrench } from 'lucide-react';

const ICON_MAP = {
  Code2,
  Layout,
  Server,
  Database,
  Sparkles,
  Wrench,
};

export default function SkillGroup({ category }) {
  const IconComponent = ICON_MAP[category.icon] || Code2;

  return (
    <article className="glass-card skill-card">
      <div className="skill-card-head">
        <div className="skill-icon-box" aria-hidden="true">
          <IconComponent size={20} />
        </div>
        <h3 className="skill-card-title">{category.title}</h3>
      </div>

      <p className="skill-card-desc">{category.description}</p>

      <ul className="skill-chip-list" aria-label={`${category.title} technologies`}>
        {category.skills.map((skill) => (
          <li key={skill} className="chip">
            {skill}
          </li>
        ))}
      </ul>
    </article>
  );
}
