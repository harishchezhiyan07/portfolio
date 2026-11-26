import { Building2, Calendar, Check, MapPin } from 'lucide-react'
import SectionHeading from './SectionHeading'

export default function Experience({ experience }) {
  return (
    <section id="experience" className="border-b border-white/10 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Work Experience"
          title="Professional Experience"
          description="Practical industry experience managing billing operations, statutory GST compliance, and MIS reporting."
        />

        <div className="space-y-6">
          {experience.map((job) => (
            <article
              key={job.id}
              className="relative rounded-2xl border border-white/10 bg-zinc-900/60 p-6 transition-colors hover:border-white/20 sm:p-8"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-xl font-bold text-white">{job.role}</h3>
                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-zinc-300">
                    <span className="inline-flex items-center gap-1.5 font-medium text-sky-400">
                      <Building2 className="h-4 w-4" aria-hidden="true" />
                      {job.company}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-zinc-400">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                      {job.location}
                    </span>
                  </div>
                </div>

                <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2 font-mono text-xs font-medium text-zinc-300">
                  <Calendar className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                  {job.period}
                </div>
              </div>

              <ul className="mt-6 space-y-3">
                {job.responsibilities.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300 sm:text-base"
                  >
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {job.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-white/10 bg-zinc-950/80 px-3 py-1 font-mono text-xs text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
