import { useState } from 'react'
import { motion } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import PageHeader from './PageHeader'
import Lightbox from '../components/Lightbox'
import Icon from '../components/Icon'
import { gallery } from '../data/content'

const item = {
  hidden: { opacity: 0, scale: 0.94 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

export default function Galeria() {
  const [index, setIndex] = useState(null)
  const close = () => setIndex(null)
  const prev = () => setIndex((i) => (i - 1 + gallery.length) % gallery.length)
  const next = () => setIndex((i) => (i + 1) % gallery.length)

  return (
    <PageTransition>
      <PageHeader
        kicker="Miasto w obiektywie"
        icon="i-camera"
        title="Galeria"
        lead="Prużana dawniej i dziś — kliknij zdjęcie, aby powiększyć."
        image="/images/miasto.jpg"
      />

      <section className="section">
        <div className="container">
          <div className="masonry">
            {gallery.map((g, i) => (
              <motion.button
                type="button"
                key={g.src}
                className={`masonry-item ${g.span ? `span-${g.span}` : ''}`}
                variants={item}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '-40px' }}
                whileHover={{ y: -4 }}
                onClick={() => setIndex(i)}
                aria-label={`Powiększ: ${g.caption}`}
              >
                <img src={g.src} alt={g.caption} loading="lazy" />
                <span className="masonry-caption">
                  <Icon name="i-camera" size={15} /> {g.caption}
                </span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <Lightbox items={gallery} index={index} onClose={close} onPrev={prev} onNext={next} />
    </PageTransition>
  )
}
