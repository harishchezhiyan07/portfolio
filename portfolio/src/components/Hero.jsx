import {
  ArrowRight,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from './SocialIcons'

export default function Hero({ personal, highlights }) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/10 bg-grid-pattern"
    >
      {/* Ambient Dark Premium Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-sky-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-indigo-500/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Identity & Primary Actions */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {personal.availabilityLabel}
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {personal.name}
            </h1>

            <p className="mt-3 flex flex-wrap items-center gap-2 font-mono text-base font-medium text-sky-400 sm:text-lg">
              <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{personal.role}</span>
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              {personal.tagline}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-sky-400" aria-hidden="true" />
                {personal.location}
              </span>
              <a
                href={personal.phoneHref}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-200 focus:outline-none focus-visible:text-sky-300"
              >
                <Phone className="h-4 w-4 text-sky-400" aria-hidden="true" />
                {personal.phone}
              </a>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-sky-400 px-5 py-3 text-sm font-semibold text-zinc-950 shadow-lg shadow-sky-500/20 transition-all hover:-translate-y-0.5 hover:bg-sky-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
              >
                View Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                Contact Me
              </a>

              <div className="flex items-center gap-2 pl-1">
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-zinc-900/90 text-zinc-300 transition-colors hover:border-sky-400/40 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <GitHubIcon className="h-5 w-5" />
                </a>
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-zinc-900/90 text-zinc-300 transition-colors hover:border-sky-400/40 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <LinkedInIcon className="h-5 w-5" />
                </a>
                <a
                  href={`mailto:${personal.email}`}
                  aria-label="Send Email"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-zinc-900/90 text-zinc-300 transition-colors hover:border-sky-400/40 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Recruiter Snapshot Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/10 bg-zinc-900/80 p-6 shadow-2xl shadow-black/50 backdrop-blur-sm">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
                    Profile Snapshot
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    Recruiter Quick Overview
                  </p>
                </div>
                <span className="rounded-lg border border-white/10 bg-zinc-950 px-2.5 py-1 font-mono text-xs text-zinc-300">
                  B.Com · MERN
                </span>
              </div>

              <dl className="mt-5 space-y-3.5">
                {highlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-white/5 bg-zinc-950/70 px-4 py-3"
                  >
                    <dt className="text-xs font-medium text-zinc-400">
                      {item.label}
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold text-zinc-100">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-zinc-400">
                <span>Verified Profile Details</span>
                <a
                  href="#experience"
                  className="font-medium text-sky-400 transition-colors hover:text-sky-300"
                >
                  View Experience →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
