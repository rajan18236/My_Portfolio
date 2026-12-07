/**
 * Consistent heading block for each section: small mono kicker + big title +
 * optional subtitle.
 */
export default function SectionHeading({ kicker, title, subtitle, align = 'left' }) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left'

  return (
    <div className={`max-w-2xl ${alignClass}`}>
      {kicker && (
        <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent">
          {kicker}
        </p>
      )}
      <h2 className="mt-2 text-[28px] font-bold leading-tight text-ink md:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-ink-soft">
          {subtitle}
        </p>
      )}
    </div>
  )
}
