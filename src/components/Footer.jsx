import { Link, useLocation, useNavigate } from 'react-router-dom';
import { profile } from '../data/profile';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './Footer.css';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();
  const reducedMotion = useReducedMotion();

  const handleLinkClick = (e, item) => {
    if (item.id === 'home') {
      if (location.pathname === '/') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
      }
      return;
    }

    if (item.to.startsWith('/#')) {
      const targetId = item.to.slice(2);
      if (location.pathname === '/') {
        e.preventDefault();
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      } else {
        e.preventDefault();
        navigate('/');
        window.setTimeout(() => {
          const el = document.getElementById(targetId);
          if (el) el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
        }, 80);
      }
    }
  };

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__name">{profile.name}</span>
          <span className="footer__meta">
            {profile.location} · Built with React
          </span>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="footer__links">
            {profile.navLinks.map((item) => (
              <li key={item.id}>
                <Link
                  to={item.to}
                  onClick={(e) => handleLinkClick(e, item)}
                  className="footer__link"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <p className="footer__copy">
          &copy; {CURRENT_YEAR} {profile.name}
        </p>
      </div>
    </footer>
  );
}
