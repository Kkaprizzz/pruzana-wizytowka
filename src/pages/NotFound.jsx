import { Link } from 'react-router-dom'
import PageTransition from '../components/PageTransition'
import Icon from '../components/Icon'

export default function NotFound() {
  return (
    <PageTransition>
      <section className="section notfound">
        <div className="container">
          <img src="/favicon.svg" alt="" width="72" height="72" />
          <h1>404</h1>
          <p>Niestety, nie znaleźliśmy tej strony.</p>
          <Link to="/" className="btn btn-primary">
            <Icon name="i-arrow-left" size={18} /> Wróć na stronę główną
          </Link>
        </div>
      </section>
    </PageTransition>
  )
}
