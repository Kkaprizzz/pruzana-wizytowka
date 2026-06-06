import { motion } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import Reveal from '../components/Reveal'
import Icon from '../components/Icon'
import PageHeader from './PageHeader'
import { practical } from '../data/content'

const container = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } }
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

export default function Kontakt() {
  return (
    <PageTransition>
      <PageHeader
        kicker="Informacje praktyczne"
        icon="i-info"
        title="Jak dotrzeć do Prużany"
        lead="Najważniejsze informacje dla podróżnych i ciekawskich."
        image="/images/centrum.jpg"
      />

      <section className="section">
        <div className="container contact-grid">
          <motion.div
            className="practical-list"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
          >
            {practical.map((p) => (
              <motion.div className="practical-item" key={p.label} variants={item}>
                <span className="practical-icon"><Icon name={p.icon} /></span>
                <div>
                  <span className="practical-label">{p.label}</span>
                  <strong className="practical-value">{p.value}</strong>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <Reveal className="map-card">
            <div className="map-embed">
              <iframe
                title="Mapa — Prużana"
                src="https://www.openstreetmap.org/export/embed.html?bbox=24.40%2C52.52%2C24.56%2C52.58&layer=mapnik&marker=52.557%2C24.466"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <a
              className="map-link"
              href="https://www.openstreetmap.org/?mlat=52.557&mlon=24.466#map=13/52.557/24.466"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="i-pin" size={16} /> Otwórz większą mapę
            </a>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  )
}
