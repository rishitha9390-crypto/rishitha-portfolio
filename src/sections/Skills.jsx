import Reveal from '../components/Reveal';
import SectionHeader from '../components/SectionHeader';
import SkillGroup from '../components/SkillGroup';

export default function Skills({ categories }) {
  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <Reveal>
          <SectionHeader
            id="skills-heading"
            eyebrow="Technical Skills"
            title="Core Technologies & Tools"
            subtitle="Organized by stack layer—built for practical product development across interfaces, APIs, databases, and AI integrations."
          />
        </Reveal>

        <div className="skills-grid">
          {categories.map((category, index) => (
            <Reveal key={category.id} delay={(index % 3) + 1}>
              <SkillGroup category={category} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
