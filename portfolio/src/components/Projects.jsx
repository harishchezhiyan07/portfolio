import { useMemo, useState } from 'react'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'
import SectionHeading from './SectionHeading'

const PROJECT_FILTERS = [
  { id: 'all', label: 'All Projects' },
  { id: 'local-storage', label: 'Local Storage' },
  { id: 'routing-analytics', label: 'Routing & Analytics' },
]

export default function Projects({ projects, githubProfileUrl }) {
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedProject, setSelectedProject] = useState(null)

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'local-storage') {
      return projects.filter((p) => p.techStack.includes('Local Storage'))
    }
    if (activeFilter === 'routing-analytics') {
      return projects.filter(
        (p) =>
          p.techStack.includes('React Router DOM') ||
          p.techStack.includes('Recharts')
      )
    }
    return projects
  }, [activeFilter, projects])

  return (
    <section id="projects" className="border-b border-white/10 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Featured Work"
            title="Live React.js Projects"
            description="Deployed web applications built with React.js, Tailwind CSS, React Router DOM, Local Storage, and Recharts."
          />

          <div
            role="tablist"
            aria-label="Filter projects by technology"
            className="mb-10 inline-flex flex-wrap gap-2 rounded-xl border border-white/10 bg-zinc-900/80 p-1.5 sm:mb-12"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isSelected = activeFilter === filter.id
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 sm:text-sm ${
                    isSelected
                      ? 'bg-sky-400 text-zinc-950 shadow-sm'
                      : 'text-zinc-400 hover:bg-white/5 hover:text-zinc-100'
                  }`}
                >
                  {filter.label}
                </button>
              )
            })}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              githubProfileUrl={githubProfileUrl}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        githubProfileUrl={githubProfileUrl}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  )
}
