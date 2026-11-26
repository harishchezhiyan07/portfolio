import { BriefcaseBusiness, Code2, Download, FileText } from 'lucide-react'
import SectionHeading from './SectionHeading'

export default function About({ personal }) {
  return (
    <section id="about" className="border-b border-white/10 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Financial Precision Meets Modern Frontend Engineering"
          description="Grounded in real billing and statutory GST operations, paired with structured React.js application development."
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Summary Card */}
          <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-6 sm:p-8 lg:col-span-7">
            <h3 className="text-lg font-semibold text-white">
              Professional Summary
            </h3>
            <p className="mt-4 text-sm leading-7 text-zinc-300 sm:text-base">
              {personal.summary}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
              {personal.resumeUrl ? (
                <a
                  href={personal.resumeUrl}
                  download
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download Resume
                </a>
              ) : (
                <a
                  href={`mailto:${personal.email}?subject=Resume%20Request%20-%20${encodeURIComponent(
                    personal.name
                  )}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  Request Resume PDF
                </a>
              )}

              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-zinc-950 px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-white/25 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                Explore Deployed Work
              </a>
            </div>
          </div>

          {/* Two Pillar Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-6 transition-colors hover:border-sky-400/30">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/10 text-sky-400">
                <Code2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-white">
                Frontend &amp; MERN Development
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Building reusable React.js components, responsive Tailwind CSS
                interfaces, client-side routing, and Local Storage workflows
                backed by SLA MERN Stack training.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-6 transition-colors hover:border-emerald-400/30">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-500/10 text-emerald-400">
                <BriefcaseBusiness className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-white">
                Accounting, GST &amp; MIS Operations
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Hands-on experience at TRIWAY CFS managing end-to-end billing,
                Tally Prime invoice processing, GST filing compliance, and
                periodic MIS reports.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
