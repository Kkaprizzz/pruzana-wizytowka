import { Link } from 'react-router-dom'
import Icon from './Icon'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <img src="/favicon.svg" alt="" width="40" height="40" />
          <div>
            <strong>Prużana</strong>
            <p>Poleskie miasteczko z renesansowym sercem.</p>
          </div>
        </div>

        <nav className="footer-nav" aria-label="Stopka">
          <Link to="/historia">Historia</Link>
          <Link to="/atrakcje">Atrakcje</Link>
          <Link to="/ciekawostki">Ciekawostki</Link>
          <Link to="/galeria">Galeria</Link>
          <Link to="/kontakt">Kontakt</Link>
        </nav>

        <div className="footer-meta">
          <p className="footer-loc">
            <Icon name="i-pin" size={16} /> Obwód brzeski, Białoruś
          </p>
          <p className="footer-credit">
            Zdjęcia: Wikimedia Commons (licencje CC / domena publiczna).
          </p>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Prużana — strona informacyjna</span>
        <span>Wykonano z dbałością o detal · Polesie</span>
      </div>
    </footer>
  )
}
