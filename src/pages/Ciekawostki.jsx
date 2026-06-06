import { motion } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import Icon from '../components/Icon'
import PageHeader from './PageHeader'
import { facts } from '../data/content'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}
const item = {
  hidden: { opacity: 0, y: 26, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

export default function Ciekawostki() {
  return (
    <PageTransition>
      <PageHeader
        kicker="Wiedza w pigułce"
        icon="i-star"
        title="Ciekawostki o Prużanie"
        lead="Osiem faktów, dzięki którym spojrzysz na miasteczko zupełnie inaczej."
        image="/images/ceramika.jpg"
      />

      <section className="section">
        <div className="container">
          <motion.div
            className="facts-grid"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
          >
            {facts.map((f, i) => (
              <motion.article className="fact-card" key={f.title} variants={item}>
                <span className="fact-number">{String(i + 1).padStart(2, '0')}</span>
                <span className="fact-icon"><Icon name={f.icon} /></span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>
    </PageTransition>
  )
}
