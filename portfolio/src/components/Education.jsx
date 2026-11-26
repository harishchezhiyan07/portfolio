import { Award, Calendar, GraduationCap, MapPin } from 'lucide-react'
import SectionHeading from './SectionHeading'

export default function Education({ education, certifications }) {
  return (
    <section id="education" className="border-b border-white/10 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Academic & Credentials"
          title="Education & Certifications"
          description="Undergraduate commerce foundation paired with certified MERN Stack and E-Commerce training."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Education Card */}
          <div className="lg:col-span-6">
            {education.map((edu) => (
              <div
                key={edu.id}
                className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-zinc-900/60 p-6 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/10 text-sky-400">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-300">
                      {edu.scoreLabel}
                    </span>
                  </div>

                  <p className="mt-5 font-mono text-xs uppercase tracking-widest text-zinc-400">
                    Undergraduate Degree
                  </p>
                  <h3 className="mt-1.5 text-xl font-bold text-white">
                    {edu.degree}
                  </h3>
                  <p className="mt-2 text-base font-medium text-sky-300">
                    {edu.institution}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/10 pt-4 text-sm text-zinc-400">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-zinc-500" aria-hidden="true" />
                    {edu.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs">
                    <Calendar className="h-4 w-4 text-zinc-500" aria-hidden="true" />
                    {edu.period}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Certifications Card */}
          <div className="space-y-4 lg:col-span-6">
            {certifications.map((cert) => (
              <div
                key={cert.id}
                className="rounded-2xl border border-white/10 bg-zinc-900/60 p-6 transition-colors hover:border-white/20"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-400/25 bg-indigo-500/10 text-indigo-300">
                    <Award className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-white sm:text-lg">
                      {cert.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs font-medium text-sky-400">
                      {cert.issuer}
                    </p>
                    <p className="mt-2 text-sm text-zinc-400">{cert.detail}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
