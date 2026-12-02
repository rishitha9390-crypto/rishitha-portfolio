import { useMemo, useState } from 'react';
import { Layers } from 'lucide-react';
import ProjectCard from '../components/ProjectCard';
import Reveal from '../components/Reveal';
import SectionHeader from '../components/SectionHeader';

export default function Projects({ projects, categories }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const categoryCounts = useMemo(() => {
    const counts = { all: projects.length };
    for (const category of categories) {
      counts[category.id] = projects.filter((p) => p.groupId === category.id).length;
    }
    return counts;
  }, [projects, categories]);

  const visibleGroups = useMemo(() => {
    const filteredCategories =
      activeCategory === 'all'
        ? categories
        : categories.filter((c) => c.id === activeCategory);

    return filteredCategories
      .map((category) => ({
        ...category,
        items: projects.filter((p) => p.groupId === category.id),
      }))
      .filter((group) => group.items.length > 0);
  }, [activeCategory, categories, projects]);

  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <Reveal>
          <SectionHeader
            id="projects-heading"
            eyebrow="Projects Showcase"
            title="Real-World, Major & AI Projects"
            subtitle="Organized across production QA contribution, full-stack mobile applications, and applied generative AI tools."
          />

          <div
            className="project-filters"
            role="group"
            aria-label="Filter projects by category"
          >
            <button
              type="button"
              className={`filter-pill ${activeCategory === 'all' ? 'is-active' : ''}`}
              aria-pressed={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
            >
              <span>All Projects</span>
              <span className="filter-count">{categoryCounts.all}</span>
            </button>

            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                className={`filter-pill ${activeCategory === category.id ? 'is-active' : ''}`}
                aria-pressed={activeCategory === category.id}
                onClick={() => setActiveCategory(category.id)}
              >
                <span>{category.label}</span>
                <span className="filter-count">{categoryCounts[category.id] || 0}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <div className="project-groups">
          {visibleGroups.map((group) => {
            const isSingle = group.items.length === 1;
            return (
              <div key={group.id} className="project-group">
                <div className="project-group-header">
                  <div className="project-group-title-row">
                    <Layers size={18} className="project-group-icon" aria-hidden="true" />
                    <h3 className="project-group-title">{group.label}</h3>
                  </div>
                  <p className="project-group-desc">{group.description}</p>
                </div>

                <div className={isSingle ? 'projects-grid-single' : 'projects-grid'}>
                  {group.items.map((project) => (
                    <ProjectCard key={project.id} project={project} wide={isSingle} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
