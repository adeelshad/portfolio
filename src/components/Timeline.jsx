import { motion } from 'framer-motion';
import { educationHistory } from '../data/education';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './Timeline.css';

export default function Timeline() {
  const reducedMotion = useReducedMotion();
  const isSingle = educationHistory.length === 1;

  const thwipInitial = reducedMotion
    ? { opacity: 0 }
    : { opacity: 0, x: -24, skewY: 1 };
  const thwipAnimate = { opacity: 1, x: 0, skewY: 0 };

  return (
    <section id="education" className="education" aria-labelledby="education-heading">
      <div className="container">
        <motion.div
          className={`section-header ${isSingle ? 'education__header--centered' : ''}`}
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: reducedMotion ? 0.15 : 0.42, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-kicker">04 // EDUCATION</span>
          <h2 id="education-heading" className="comic-heading section-title">
            Education
          </h2>
          <p className="section-lead">
            My university degree in software engineering.
          </p>
        </motion.div>

        <ol className={`timeline ${isSingle ? 'timeline--single' : ''}`}>
          {educationHistory.map((item, idx) => (
            <motion.li
              key={item.id}
              className="timeline__item"
              initial={thwipInitial}
              whileInView={thwipAnimate}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: reducedMotion ? 0.15 : 0.42,
                delay: reducedMotion ? 0 : idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <span className="timeline__node" aria-hidden="true">
                <span className="timeline__node-core" />
              </span>

              <article className="timeline__card comic-panel spider-sense">
                <div className="timeline__meta">
                  <span className="timeline__period">{item.period}</span>
                  <span className="timeline__result">{item.result}</span>
                </div>

                <h3 className="timeline__degree">{item.degree}</h3>
                <p className="timeline__institution">{item.institution}</p>

                {item.highlights && item.highlights.length > 0 && (
                  <ul className="timeline__highlights">
                    {item.highlights.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                )}
              </article>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
