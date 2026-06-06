import { motion } from 'framer-motion'
import Icon from '../components/Icon'

// Wspólny nagłówek podstron z tłem zdjęciowym.
export default function PageHeader({ kicker, title, lead, image, icon }) {
  return (
    <header className="page-header" style={{ backgroundImage: `url(${image})` }}>
      <div className="page-header-overlay" />
      <motion.div
        className="container page-header-content"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        {kicker && (
          <span className="page-header-kicker">
            {icon && <Icon name={icon} size={16} />} {kicker}
          </span>
        )}
        <h1>{title}</h1>
        {lead && <p>{lead}</p>}
      </motion.div>
    </header>
  )
}
