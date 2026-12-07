/**
 * Reusable button. Renders an <a> when `href` is given, otherwise a <button>.
 * Variants: primary (blue), dark (black), outline.
 */
export default function Button({
  href,
  onClick,
  type = 'button',
  variant = 'primary',
  download = false,
  disabled = false,
  children,
  className = '',
  ...rest
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-[15px] font-semibold transition-colors duration-200 min-h-[44px] cursor-pointer select-none disabled:opacity-60 disabled:cursor-not-allowed'
  const variants = {
    primary:
      'bg-accent text-white hover:bg-accent-strong',
    dark:
      'bg-decor text-white hover:bg-ink',
    outline:
      'border border-line bg-white text-ink hover:border-ink hover:bg-surface',
  }
  const classes = `${base} ${variants[variant]} ${className}`

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        download={download || undefined}
        {...rest}
      >
        {children}
      </a>
    )
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      {...rest}
    >
      {children}
    </button>
  )
}
