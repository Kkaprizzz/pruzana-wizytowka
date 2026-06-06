import Reveal from './Reveal'
import Icon from './Icon'

// Nagłówek sekcji: opcjonalna ikona, mały nadtytuł (kicker) i tytuł.
export default function SectionHeading({ kicker, title, icon, center = false }) {
  return (
    <Reveal className={`section-heading ${center ? 'is-center' : ''}`}>
      {kicker && (
        <span className="kicker">
          {icon && <Icon name={icon} size={16} />}
          {kicker}
        </span>
      )}
      <h2 className="section-title">{title}</h2>
    </Reveal>
  )
}
