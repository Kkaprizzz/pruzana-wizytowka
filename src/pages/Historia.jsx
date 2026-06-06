import PageTransition from '../components/PageTransition'
import Reveal from '../components/Reveal'
import Icon from '../components/Icon'
import PageHeader from './PageHeader'
import { timeline } from '../data/content'

export default function Historia() {
  return (
    <PageTransition>
      <PageHeader
        kicker="Ponad pięć wieków dziejów"
        icon="i-scroll"
        title="Historia Prużany"
        lead="Od osady Dobuczyn, przez czasy królowej Bony, aż po współczesność."
        image="/images/hist-rynek.jpg"
      />

      <section className="section">
        <div className="container">
          <ol className="timeline">
            {timeline.map((t, i) => (
              <Reveal as="li" key={t.year} delay={(i % 2) * 0.05} className="timeline-item">
                <div className="timeline-marker">
                  <Icon name="i-clock" size={16} />
                </div>
                <div className="timeline-card">
                  <span className="timeline-year">{t.year}</span>
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </PageTransition>
  )
}
