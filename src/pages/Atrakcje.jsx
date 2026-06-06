import { motion } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import Icon from '../components/Icon'
import PageHeader from './PageHeader'
import { attractions } from '../data/content'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function Atrakcje() {
  return (
    <PageTransition>
      <PageHeader
        kicker="Co zobaczyć"
        icon="i-castle"
        title="Atrakcje Prużany"
        lead="Pałacyk, świątynie, park i przyroda Polesia — przewodnik po najważniejszych miejscach."
        image="/images/palacyk-lato.jpg"
      />

      <section className="section">
        <div className="container">
          <motion.div
            className="attraction-grid"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
          >
            {attractions.map((a) => (
              <motion.article className="attraction-card" key={a.id} variants={item}>
                <div className="attraction-media">
                  <img src={a.image} alt={a.title} loading="lazy" />
                  <span className="attraction-tag">
                    <Icon name={a.icon} size={15} /> {a.tag}
                  </span>
                </div>
                <div className="attraction-body">
                  <h3>{a.title}</h3>
                  <p>{a.text}</p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>
    </PageTransition>
  )
}
