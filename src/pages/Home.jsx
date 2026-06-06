import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import Reveal from '../components/Reveal'
import Icon from '../components/Icon'
import SectionHeading from '../components/SectionHeading'
import { city, stats, sections, attractions } from '../data/content'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
}
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function Home() {
  return (
    <PageTransition>
      {/* HERO */}
      <section className="hero">
        <motion.div
          className="hero-bg"
          initial={{ scale: 1.12, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          style={{ backgroundImage: 'url(/images/palacyk-zima.jpg)' }}
        />
        <div className="hero-overlay" />

        <motion.div className="hero-content" variants={container} initial="hidden" animate="show">
          <motion.span className="hero-kicker" variants={item}>
            <Icon name="i-crown" size={16} /> Polesie · obwód brzeski · Białoruś
          </motion.span>
          <motion.h1 className="hero-title" variants={item}>
            {city.name}
          </motion.h1>
          <motion.p className="hero-local" variants={item}>
            {city.nameLocal}
          </motion.p>
          <motion.p className="hero-tagline" variants={item}>
            {city.tagline}
          </motion.p>
          <motion.div className="hero-actions" variants={item}>
            <Link to="/atrakcje" className="btn btn-primary">
              Zobacz atrakcje <Icon name="i-arrow-right" size={18} />
            </Link>
            <Link to="/historia" className="btn btn-ghost">
              Poznaj historię
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-scroll"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          >
            <Icon name="i-chevron-down" size={22} />
          </motion.span>
        </motion.div>
      </section>

      {/* INTRO + STATY */}
      <section className="section intro">
        <div className="container intro-grid">
          <Reveal className="intro-text">
            <span className="kicker"><Icon name="i-info" size={16} /> O mieście</span>
            <h2 className="section-title">Witamy w Prużanie</h2>
            <p>{city.intro}</p>
          </Reveal>

          <motion.div
            className="stats"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
          >
            {stats.map((s) => (
              <motion.div className="stat-card" key={s.label} variants={item}>
                <span className="stat-icon"><Icon name={s.icon} /></span>
                <strong className="stat-value">{s.value}</strong>
                <span className="stat-label">{s.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SEKCJE / NAWIGACJA KAFELKOWA */}
      <section className="section sections-band">
        <div className="container">
          <SectionHeading kicker="Odkryj" icon="i-compass" title="Czego szukasz?" center />
          <motion.div
            className="cards-grid"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
          >
            {sections.map((s) => (
              <motion.div key={s.to} variants={item}>
                <Link to={s.to} className="link-card">
                  <span className="link-card-icon"><Icon name={s.icon} /></span>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                  <span className="link-card-go">
                    Przejdź <Icon name="i-arrow-right" size={16} />
                  </span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* WYBRANE ATRAKCJE */}
      <section className="section">
        <div className="container">
          <SectionHeading kicker="Najważniejsze" icon="i-star" title="Co warto zobaczyć" />
          <div className="feature-list">
            {attractions.slice(0, 3).map((a, i) => (
              <Reveal key={a.id} delay={i * 0.08}>
                <article className={`feature-row ${i % 2 ? 'is-reverse' : ''}`}>
                  <div className="feature-media">
                    <img src={a.image} alt={a.title} loading="lazy" />
                    <span className="feature-tag">{a.tag}</span>
                  </div>
                  <div className="feature-body">
                    <span className="feature-icon"><Icon name={a.icon} /></span>
                    <h3>{a.title}</h3>
                    <p>{a.text}</p>
                    <Link to="/atrakcje" className="text-link">
                      Więcej atrakcji <Icon name="i-arrow-right" size={16} />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="cta" style={{ backgroundImage: 'url(/images/park.jpg)' }}>
              <div className="cta-inner">
                <h2>Zaplanuj wizytę w Prużanie</h2>
                <p>Pałacyk, stary park i skraj Puszczy Białowieskiej — wszystko w zasięgu jednego dnia.</p>
                <Link to="/kontakt" className="btn btn-primary">
                  Informacje praktyczne <Icon name="i-arrow-right" size={18} />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  )
}
