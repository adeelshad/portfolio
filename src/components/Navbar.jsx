import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { profile } from '../data/profile';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './Navbar.css';

const SECTION_IDS = ['home', 'about', 'skills', 'projects', 'education', 'contact'];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollSection, setScrollSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const reducedMotion = useReducedMotion();

  const activeSection =
    location.pathname === '/contact'
      ? 'contact'
      : location.pathname === '/'
        ? scrollSection
        : '';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track active home section on scroll
  useEffect(() => {
    if (location.pathname !== '/') {
      return undefined;
    }

    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setScrollSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 860) setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  const handleNavClick = (e, item) => {
    setMenuOpen(false);

    if (item.id === 'home') {
      if (location.pathname === '/') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
        setScrollSection('home');
      }
      return;
    }

    if (item.to.startsWith('/#')) {
      const targetId = item.to.slice(2);
      if (location.pathname === '/') {
        e.preventDefault();
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
          setScrollSection(targetId);
        }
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
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <Link
          to="/"
          className="navbar__brand spider-sense"
          aria-label="Adeel Shad Home"
          onClick={(e) => handleNavClick(e, profile.navLinks[0])}
        >
          <span className="navbar__avatar">
            <picture>
              {/* CHANGED: face-crop avatar instead of profile.photo.webp */}
              <source srcSet="/images/adeel-avatar-zoom.webp" type="image/webp" />
              <img
                /* CHANGED: face-crop avatar instead of profile.photo.jpg */
                src="/images/adeel-avatar-zoom.jpg"
                alt="Adeel Shad"
                width="40"
                height="40"
                className="navbar__avatar-img"
                loading="eager"
                decoding="async"
              />
            </picture>
          </span>
          <span className="navbar__brand-text">
            <span className="navbar__brand-name">ADEEL SHAD</span>
            <span className="navbar__brand-tag">DEV // PK</span>
          </span>
        </Link>

        <nav className="navbar__desktop" aria-label="Primary navigation">
          <ul className="navbar__list">
            {profile.navLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <Link
                    to={item.to}
                    onClick={(e) => handleNavClick(e, item)}
                    className={`navbar__link ${isActive ? 'is-active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          type="button"
          className={`navbar__burger spider-sense ${menuOpen ? 'is-open' : ''}`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-web-menu"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          <span className="navbar__burger-line" />
          <span className="navbar__burger-line" />
          <span className="navbar__burger-line" />
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-web-menu"
            className="navbar__mobile"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, clipPath: 'circle(0% at 92% 6%)' }}
            animate={reducedMotion ? { opacity: 1 } : { opacity: 1, clipPath: 'circle(150% at 92% 6%)' }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, clipPath: 'circle(0% at 92% 6%)' }}
            transition={{ duration: reducedMotion ? 0.01 : 0.36, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Web-line open animation overlay */}
            <svg
              className="navbar__mobile-web"
              viewBox="0 0 400 700"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <motion.path
                d="M400 0 L120 140 M400 0 L40 310 M400 0 L180 480 M400 0 L310 660"
                stroke="rgba(61, 214, 255, 0.28)"
                strokeWidth="1.5"
                fill="none"
                initial={{ pathLength: reducedMotion ? 1 : 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: reducedMotion ? 0.01 : 0.45, ease: 'easeOut' }}
              />
              <motion.path
                d="M270 65 Q230 140 280 230 Q335 320 365 440"
                stroke="rgba(225, 29, 46, 0.38)"
                strokeWidth="1.5"
                fill="none"
                initial={{ pathLength: reducedMotion ? 1 : 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: reducedMotion ? 0.01 : 0.5, delay: 0.08 }}
              />
            </svg>

            <div className="navbar__mobile-inner">
              <p className="navbar__mobile-kicker">// WEB NAVIGATION</p>
              <ul className="navbar__mobile-list">
                {profile.navLinks.map((item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <motion.li
                      key={item.id}
                      initial={reducedMotion ? false : { opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: reducedMotion ? 0.01 : 0.25,
                        delay: reducedMotion ? 0 : 0.05 + idx * 0.045,
                      }}
                    >
                      <Link
                        to={item.to}
                        onClick={(e) => handleNavClick(e, item)}
                        className={`navbar__mobile-link ${isActive ? 'is-active' : ''}`}
                      >
                        <span className="navbar__mobile-index">0{idx + 1}</span>
                        <span>{item.label}</span>
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>

              <div className="navbar__mobile-footer">
                <span>{profile.location}</span>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}