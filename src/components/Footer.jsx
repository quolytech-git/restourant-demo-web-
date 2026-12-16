import { Link } from 'react-router-dom';
import PillButton from './PillButton';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__top">
        <h2 className="h2-display">
          Come hungry.
          <br />
          Leave <span className="serif-italic">warm.</span>
        </h2>

        <PillButton to="/reserve" variant="solid">
          RESERVE A TABLE
        </PillButton>
      </div>

      <div className="site-footer__grid">
        <div>
          <h3 className="site-footer__col-label">VISIT</h3>
          <ul className="site-footer__list">
            <li className="site-footer__text">Rruga Mustafa Matohiti 18</li>
            <li className="site-footer__text">1001 Tirana, Shqipëri</li>
            <li>
              <a
                href="https://maps.google.com/?q=Rruga+Mustafa+Matohiti+18+Tirana"
                target="_blank"
                rel="noreferrer"
                className="site-footer__link site-footer__link--accent"
              >
                Get directions ↗
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="site-footer__col-label">HOURS</h3>
          <ul className="site-footer__list">
            <li className="site-footer__text">Tue – Thu 18:00 – 23:00</li>
            <li className="site-footer__text">Fri – Sun 12:00 – 00:00</li>
            <li className="site-footer__text">Monday — the oven rests</li>
          </ul>
        </div>

        <div>
          <h3 className="site-footer__col-label">CONTACT</h3>
          <ul className="site-footer__list">
            <li>
              <a href="tel:+35542200000" className="site-footer__link">
                +355 4 220 0000
              </a>
            </li>
            <li>
              <a href="mailto:ciao@brumi.al" className="site-footer__link">
                ciao@brumi.al
              </a>
            </li>
            <li>
              <Link to="/reserve" className="site-footer__link">
                Private dining &amp; events
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="site-footer__col-label">CRAFTED BY</h3>
          <ul className="site-footer__list">
            <li className="site-footer__text">Digital experience</li>
            <li>
              <a
                href="https://quolytech.com/"
                target="_blank"
                rel="noreferrer"
                className="site-footer__link site-footer__link--accent"
              >
                Made by Quolytech ↗
              </a>
            </li>
          </ul>
        </div>
      </div>

      <p className="site-footer__wordmark" aria-hidden="true">
        Brumi
      </p>

      <div className="site-footer__bottom">
        <span>© 2026 Brumi Furrë Druri &amp; Trattoria</span>
        <nav className="site-footer__nav" aria-label="Footer navigation">
          <Link to="/menu">MENU</Link>
          <Link to="/story">STORY</Link>
          <Link to="/journal">JOURNAL</Link>
          <Link to="/gallery">GALLERY</Link>
          <Link to="/reserve">RESERVE</Link>
          <Link to="/privacy">PRIVACY</Link>
        </nav>
        <a
          href="https://quolytech.com/"
          target="_blank"
          rel="noreferrer"
          className="site-footer__credit"
        >
          Made by Quolytech ↗
        </a>
      </div>
    </footer>
  );
}
