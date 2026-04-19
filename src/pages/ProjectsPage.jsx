import { useState } from 'react'
import PageTransition from '../components/layout/PageTransition'
import SectionHeader from '../components/shared/SectionHeader'
import CategoryFilter from './sections/projects/CategoryFilter'
import CaseFileCard from './sections/projects/CaseFileCard'
import ProjectModal from './sections/projects/ProjectModal'
import { projects } from '../data/projects'

export default function ProjectsPage() {
  const [category, setCategory] = useState('All')
  const [selected, setSelected] = useState(null)

  const filtered = category === 'All'
    ? projects
    : projects.filter((p) => p.categories ? p.categories.includes(category) : p.category === category)

  return (
    <PageTransition>
      <div className="container" style={{ padding: '2rem 1rem 4rem' }}>
        <SectionHeader
          code="CSF-02"
          title="Case Files"
          subtitle="Projects built, deployed, and documented."
          meta="12 PROJECTS"
        />

        <CategoryFilter active={category} onChange={setCategory} />

        <div className="projects-grid">
          {filtered.map((project, i) => (
            <CaseFileCard
              key={project.id}
              project={project}
              index={i}
              onSelect={setSelected}
            />
          ))}
        </div>

        <ProjectModal
          project={selected}
          isOpen={!!selected}
          onClose={() => setSelected(null)}
        />
      </div>

      <style>{`
        .projects-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1rem;
        }
        @media (min-width: 640px) {
          .projects-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (min-width: 1024px) {
          .projects-grid { grid-template-columns: repeat(3, 1fr); }
        }
      `}</style>
    </PageTransition>
  )
}
