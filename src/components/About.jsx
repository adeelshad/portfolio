import { motion } from 'framer-motion';
import { profile } from '../data/profile';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './About.css';

export default function About() {
  const reducedMotion = useReducedMotion();

  const thwipInitial = reducedMotion
    ? { opacity: 0 }
    : { opacity: 0, y: 28, skewY: 1.4 };
  const thwipAnimate = { opacity: 1, y: 0, skewY: 0 };

  return (
    <section id="about" className="about" aria-labelledby="about-heading">
      <div className="container">
        <motion.div
          className="section-header"
          initial={thwipInitial}
          whileInView={thwipAnimate}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: reducedMotion ? 0.15 : 0.42, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-kicker">01 // ABOUT</span>
          <h2 id="about-heading" className="comic-heading section-title">
            About Me
          </h2>
          <p className="section-lead">
            A quick look at what I build and how I work.
          </p>
        </motion.div>

        <motion.article
          className="about__bio comic-panel spider-sense"
          initial={thwipInitial}
          whileInView={thwipAnimate}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reducedMotion ? 0.15 : 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="about__bio-halftone" aria-hidden="true" />
          <div className="about__bio-header">
            <span className="about__issue-tag">{profile.location}</span>
            <span className="about__langs">{profile.languages.join(' • ')}</span>
          </div>
          <p className="about__text" lang="en">
            {profile.aboutSummary}
          </p>
        </motion.article>
      </div>
    </section>
  );
}
