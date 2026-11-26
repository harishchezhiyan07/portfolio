import { ArrowUpRight, Eye, FolderGit2, Layers } from 'lucide-react'

export default function ProjectCard({ project, githubProfileUrl, onSelect }) {
  const sourceHref = project.repoUrl || githubProfileUrl
  const sourceLabel = project.repoUrl ? 'Source Code' : 'GitHub Profile'

  return (
    <article className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/60 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/35 hover:shadow-xl hover:shadow-black/40">
      {/* Top Preview Strip */}
      <div>
        <div className="relative border-b border-white/10 bg-gradient-to-br from-zinc-900 via-zinc-900 to-sky-950/40 p-5">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/25 bg-sky-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-sky-300">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              {project.category}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Live App
            </span>
          </div>

          <h3 className="mt-4 text-lg font-bold tracking-tight text-white transition-colors group-hover:text-sky-300">
            {project.title}
          </h3>
          <p className="mt-1 text-xs font-medium text-zinc-400">
            {project.subtitle}
          </p>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6">
          <p className="text-sm leading-relaxed text-zinc-300">
            {project.summary}
          </p>

          <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
            {project.highlights.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2 text-xs leading-relaxed text-zinc-400"
              >
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/10 bg-zinc-950/90 px-2.5 py-1 font-mono text-[11px] text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="flex flex-wrap items-center gap-2.5 border-t border-white/10 bg-zinc-950/50 px-5 py-4 sm:px-6">
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-sky-400 px-3.5 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-sky-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
        >
          Live Demo
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>

        <button
          type="button"
          onClick={() => onSelect(project)}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-white/25 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          Details
        </button>

        <a
          href={sourceHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${sourceLabel} for ${project.title}`}
          title={sourceLabel}
          className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-zinc-900 text-zinc-300 transition-colors hover:border-white/25 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          <FolderGit2 className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </article>
  )
}
