import { motion } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './ProjectCard.css';

function GitHubLinkIcon() {
  return (
    <svg viewBox="0 0 24 24" className="project-card__btn-icon" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2C6.48 2 2 6.58 2 12.22c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.55-1.14-4.55-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.72 0 0 .84-.27 2.75 1.05A9.38 9.38 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.46.1 2.72.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.02 10.02 0 0 0 22 12.22C22 6.58 17.52 2 12 2Z"
      />
    </svg>
  );
}

function ExternalLinkIcon() {
  return (
    <svg viewBox="0 0 24 24" className="project-card__btn-icon" aria-hidden="true">
      <path
        fill="currentColor"
        d="M14 3h7v7h-2V6.41l-9.29 9.3-1.42-1.42 9.3-9.29H14V3ZM5 5h6v2H7v10h10v-4h2v6H5V5Z"
      />
    </svg>
  );
}

export default function ProjectCard({ project, index = 0 }) {
  const reducedMotion = useReducedMotion();

  const thwipInitial = reducedMotion
    ? { opacity: 0 }
    : { opacity: 0, y: 24, skewY: 1.2 };
  const thwipAnimate = { opacity: 1, y: 0, skewY: 0 };

  return (
    <motion.article
      className={`project-card project-card--featured comic-panel spider-sense project-card--${project.accent || 'red'}`}
      initial={thwipInitial}
      whileInView={thwipAnimate}
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration: reducedMotion ? 0.15 : 0.4,
        delay: reducedMotion ? 0 : Math.min(index * 0.06, 0.24),
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className="project-card__halftone" aria-hidden="true" />
      <header className="project-card__header">
        <div className="project-card__kicker-row">
          <span className="project-card__badge">FEATURED 0{index + 1}</span>
          {project.subtitle && (
            <span className="project-card__subtitle">{project.subtitle}</span>
          )}
        </div>
        <h3 className="project-card__title project-card__title--featured">
          {project.title}
        </h3>
      </header>

      <p className="project-card__desc">{project.description}</p>

      {Array.isArray(project.tags) && project.tags.length > 0 && (
        <ul className="project-card__tags" aria-label="Technologies used">
          {project.tags.map((tag) => (
            <li key={tag} className="project-card__tag">
              {tag}
            </li>
          ))}
        </ul>
      )}

      <div className="project-card__actions">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary project-card__btn spider-sense"
        >
          <GitHubLinkIcon />
          <span>GitHub</span>
        </a>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary project-card__btn spider-sense"
          >
            <ExternalLinkIcon />
            <span>Live Demo</span>
          </a>
        )}
      </div>
    </motion.article>
  );
}
