import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { profile } from '../data/profile';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './Hero.css';

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="hero__icon">
      <path
        fill="currentColor"
        d="M12 2C6.48 2 2 6.58 2 12.22c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.55-1.14-4.55-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.72 0 0 .84-.27 2.75 1.05A9.38 9.38 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.46.1 2.72.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.02 10.02 0 0 0 22 12.22C22 6.58 17.52 2 12 2Z"
      />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="hero__icon">
      <path
        fill="currentColor"
        d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.94V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.07 12.11 17.07 13.6V19.5H20.44V13.02Z"
      />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="hero__icon">
      <path
        fill="currentColor"
        d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm0 2v.4l8 5.1 8-5.1V7H4Zm16 10V9.77l-7.46 4.76a1 1 0 0 1-1.08 0L4 9.77V17h16Z"
      />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="hero__btn-icon">
      <path
        fill="currentColor"
        d="M12 3a1 1 0 0 1 1 1v9.59l2.3-2.3a1 1 0 1 1 1.4 1.42l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.42l2.3 2.3V4a1 1 0 0 1 1-1ZM5 19a1 1 0 1 1 0-2h14a1 1 0 1 1 0 2H5Z"
      />
    </svg>
  );
}

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return undefined;
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.roles.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  const handleScrollToProjects = (e) => {
    const el = document.getElementById('projects');
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  const handleScrollToAbout = (e) => {
    const el = document.getElementById('about');
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section id="home" className="hero" aria-label="Introduction">
      {/* Subtle ambient hero gradient & corner web */}
      <div className="hero__backdrop" aria-hidden="true" />
      <svg className="hero__corner-web" viewBox="0 0 360 360" aria-hidden="true">
        <g stroke="rgba(61, 214, 255, 0.16)" strokeWidth="1" fill="none">
          <path d="M360 0 L40 90 M360 0 L110 210 M360 0 L220 310 M360 0 L320 355" />
          <path d="M270 22 Q265 75 295 110 Q325 140 352 165" />
          <path d="M180 48 Q195 125 235 180 Q285 235 342 260" />
          <path d="M90 75 Q130 175 190 245 Q255 305 330 335" />
        </g>
      </svg>

      <div className="container hero__grid">
        <motion.div
          className="hero__content"
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 24, skewY: 1.5 }}
          animate={{ opacity: 1, y: 0, skewY: 0 }}
          transition={{ duration: reducedMotion ? 0.01 : 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero__badge-row">
            <span className="hero__kicker">
              <span className="hero__pulse-dot" aria-hidden="true" />
              {profile.location.toUpperCase()}
            </span>
            <span className="hero__tag">WEB + ANDROID</span>
          </div>

          <h1
            className={`hero__title comic-heading ${!reducedMotion ? 'hero__title--glitch' : ''}`}
            data-text={profile.name}
          >
            {profile.name}
          </h1>

          <div className="hero__role-wrap" aria-live="polite">
            <span className="hero__role-prefix" aria-hidden="true">
              &gt;_
            </span>
            {reducedMotion ? (
              <span className="hero__role">{profile.roles[0]}</span>
            ) : (
              <AnimatePresence mode="wait">
                <motion.span
                  key={profile.roles[roleIndex]}
                  className="hero__role"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                >
                  {profile.roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            )}
          </div>

          <p className="hero__summary">{profile.heroOneLiner}</p>

          <div className="hero__actions">
            <a
              href="#projects"
              onClick={handleScrollToProjects}
              className="btn btn-primary spider-sense"
            >
              <span>View Projects</span>
              <span aria-hidden="true">-&gt;</span>
            </a>

            <div className="hero__cv-group">
              <a
                href={profile.cv.mainUrl}
                download={profile.cv.mainDownloadName}
                className="btn btn-secondary spider-sense"
              >
                <DownloadIcon />
                <span>Download CV</span>
              </a>
              <a
                href={profile.cv.androidUrl}
                download={profile.cv.androidDownloadName}
                className="hero__android-cv"
              >
                Android CV
              </a>
            </div>
          </div>

          <div className="hero__socials" aria-label="Social links">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer noopener"
              className="hero__social-btn spider-sense"
              aria-label="Adeel Shad on GitHub"
            >
              <GitHubIcon />
              <span>GitHub</span>
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="hero__social-btn spider-sense"
              aria-label="Adeel Shad on LinkedIn"
            >
              <LinkedInIcon />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="hero__social-btn spider-sense"
              aria-label={`Email ${profile.email}`}
            >
              <MailIcon />
              <span>Email</span>
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero__visual"
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, x: 28, rotate: 1.5 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ duration: reducedMotion ? 0.01 : 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero__frame-stack">
            {/* Red & Blue glitch-offset duplicate comic borders */}
            <div className="hero__frame-offset hero__frame-offset--red" aria-hidden="true" />
            <div className="hero__frame-offset hero__frame-offset--blue" aria-hidden="true" />

            <figure className="hero__panel">
              <picture>
                <source srcSet={profile.photo.webp} type="image/webp" />
                <img
                  src={profile.photo.jpg}
                  alt={profile.photo.alt}
                  width="1000"
                  height="1333"
                  className="hero__photo"
                  loading="eager"
                  decoding="async"
                />
              </picture>

              {/* Subtle halftone dot overlay */}
              <div className="hero__halftone" aria-hidden="true" />

              {/* Web strands crossing top-right corner */}
              <svg className="hero__panel-web" viewBox="0 0 160 160" aria-hidden="true">
                <g stroke="rgba(243, 245, 255, 0.45)" strokeWidth="1.2" fill="none">
                  <path d="M160 0 L28 34 M160 0 L58 84 M160 0 L106 128 M160 0 L145 152" />
                  <path d="M115 12 Q115 40 132 58 Q148 75 158 82" />
                  <path d="M72 22 Q82 65 106 94 Q128 118 154 128" />
                </g>
              </svg>

              <figcaption className="hero__panel-caption">
                <span>ISSUE #01</span>
                <span>FRONT-END &amp; ANDROID</span>
              </figcaption>
            </figure>
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        onClick={handleScrollToAbout}
        className="hero__scroll-cue"
        aria-label="Scroll to About section"
      >
        <span className="hero__scroll-label">SCROLL</span>
        <span className="hero__scroll-thread" aria-hidden="true">
          <span className="hero__scroll-drop" />
        </span>
      </a>
    </section>
  );
}
