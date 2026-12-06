import { motion } from 'framer-motion';
import { skillGroups } from '../data/skills';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './Skills.css';

export default function Skills() {
  const reducedMotion = useReducedMotion();

  const thwipInitial = reducedMotion
    ? { opacity: 0 }
    : { opacity: 0, y: 26, skewY: 1.5 };
  const thwipAnimate = { opacity: 1, y: 0, skewY: 0 };

  return (
    <section id="skills" className="skills" aria-labelledby="skills-heading">
      <div className="container">
        <motion.div
          className="section-header"
          initial={thwipInitial}
          whileInView={thwipAnimate}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: reducedMotion ? 0.15 : 0.42, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-kicker">02 // SKILLS</span>
          <h2 id="skills-heading" className="comic-heading section-title">
            Skills &amp; Tools
          </h2>
          <p className="section-lead">
            The languages, frameworks, and tools I use to build web and Android apps.
          </p>
        </motion.div>

        <div className="skills__grid">
          {skillGroups.map((group, groupIdx) => (
            <motion.article
              key={group.id}
              className={`skills__card comic-panel spider-sense skills__card--${group.accent}`}
              initial={thwipInitial}
              whileInView={thwipAnimate}
              viewport={{ once: true, amount: 0.18 }}
              transition={{
                duration: reducedMotion ? 0.15 : 0.4,
                delay: reducedMotion ? 0 : groupIdx * 0.055,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <header className="skills__card-header">
                <div>
                  <h3 className="skills__group-title">{group.title}</h3>
                  <p className="skills__group-subtitle">{group.subtitle}</p>
                </div>
                <span className="skills__count" aria-label={`${group.items.length} skills`}>
                  0{group.items.length}
                </span>
              </header>

              <ul className="skills__chips">
                {group.items.map((skill) => (
                  <li
                    key={skill.name}
                    className={`skills__chip ${skill.bonus ? 'skills__chip--bonus' : ''}`}
                  >
                    {skill.bonus ? (
                      <svg
                        viewBox="0 0 16 16"
                        className="skills__chip-plus"
                        aria-hidden="true"
                      >
                        <path
                          d="M8 3v10M3 8h10"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                    ) : (
                      <span className="skills__chip-dot" aria-hidden="true" />
                    )}
                    <span className="skills__chip-name">{skill.name}</span>
                    {skill.level && (
                      <span className="skills__chip-level">{skill.level}</span>
                    )}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
