// Cienka nakładka na sprite SVG z public/icons.svg.
// Użycie: <Icon name="i-castle" /> — kolor dziedziczy z currentColor.
export default function Icon({ name, size = 24, className = '', ...rest }) {
  return (
    <svg
      className={`icon ${className}`}
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      <use href={`/icons.svg#${name}`} />
    </svg>
  )
}
