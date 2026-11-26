export default function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  const alignment = align === 'center' ? 'mx-auto text-center max-w-2xl' : 'max-w-2xl'

  return (
    <div className={`mb-10 sm:mb-12 ${alignment}`}>
      {eyebrow && (
        <p className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-sky-400">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
          {description}
        </p>
      )}
    </div>
  )
}
