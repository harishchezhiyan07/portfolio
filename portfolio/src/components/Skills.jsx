import { useState } from 'react'
import { Calculator, CheckCircle2, Code2 } from 'lucide-react'
import SectionHeading from './SectionHeading'

const CATEGORY_TABS = [
  { id: 'all', label: 'All Skills' },
  { id: 'web-development', label: 'Web Development' },
  { id: 'accounting-operations', label: 'Accounting & Finance' },
]

export default function Skills({ skillGroups }) {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const visibleGroups =
    selectedCategory === 'all'
      ? skillGroups
      : skillGroups.filter((group) => group.id === selectedCategory)

  return (
    <section id="skills" className="border-b border-white/10 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Skills & Tools"
            title="Core Technical & Accounting Stack"
            description="Dual capability across front-end web development and statutory accounting operations."
          />

          {/* Accessible Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="mb-10 inline-flex flex-wrap gap-2 rounded-xl border border-white/10 bg-zinc-900/80 p-1.5 sm:mb-12"
          >
            {CATEGORY_TABS.map((tab) => {
              const isSelected = selectedCategory === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 sm:text-sm ${
                    isSelected
                      ? 'bg-sky-400 text-zinc-950 shadow-sm'
                      : 'text-zinc-400 hover:bg-white/5 hover:text-zinc-100'
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>

        <div
          className={`grid gap-6 ${
            visibleGroups.length === 1 ? 'grid-cols-1' : 'lg:grid-cols-2'
          }`}
        >
          {visibleGroups.map((group) => {
            const isWeb = group.accent === 'sky'
            const Icon = isWeb ? Code2 : Calculator
            const iconClasses = isWeb
              ? 'border-sky-400/25 bg-sky-500/10 text-sky-400'
              : 'border-emerald-400/25 bg-emerald-500/10 text-emerald-400'
            const checkClasses = isWeb ? 'text-sky-400' : 'text-emerald-400'

            return (
              <div
                key={group.id}
                className="rounded-2xl border border-white/10 bg-zinc-900/60 p-6 sm:p-8"
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${iconClasses}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {group.title}
                    </h3>
                    <p className="mt-1 text-sm text-zinc-400">
                      {group.subtitle}
                    </p>
                  </div>
                </div>

                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-center gap-2.5 rounded-xl border border-white/5 bg-zinc-950/75 px-4 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-white/15"
                    >
                      <CheckCircle2
                        className={`h-4 w-4 shrink-0 ${checkClasses}`}
                        aria-hidden="true"
                      />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
