/**
 * The dawn sky. `--p` (0 night, 1 day) comes from the theme in styles.css, so
 * switching theme moves the sun. Decorative parts are hidden from screen readers.
 */
export default function Sky({ as: Tag = 'section', className = '', children, ...rest }) {
  return (
    <Tag className={`sky ${className}`} {...rest}>
      <div className="stars" aria-hidden="true" />
      <div className="sun" aria-hidden="true" />
      <svg className="hills" viewBox="0 0 1200 132" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 70C140 20 260 28 400 62S660 96 800 48s270-34 400 6v78H0z" />
        <path d="M0 96c160-34 300-26 460 0s300 22 440-12 210-18 300 0v48H0z" />
        <path d="M0 118c200-22 380-16 600-2s420 8 600-8v24H0z" />
      </svg>
      <div className="wrap relative">{children}</div>
    </Tag>
  )
}
