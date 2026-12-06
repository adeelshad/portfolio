import { featuredProjects } from '../data/featured';
import { profile } from '../data/profile';
import Hero from '../components/Hero';
import SectionDivider from '../components/SectionDivider';
import About from '../components/About';
import Skills from '../components/Skills';
import ProjectCard from '../components/ProjectCard';
import Timeline from '../components/Timeline';
import ContactForm from '../components/ContactForm';
import './Home.css';

function GitHubButtonIcon() {
  return (
    <svg viewBox="0 0 24 24" className="home-projects__btn-icon" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2C6.48 2 2 6.58 2 12.22c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.55-1.14-4.55-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.72 0 0 .84-.27 2.75 1.05A9.38 9.38 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.46.1 2.72.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.02 10.02 0 0 0 22 12.22C22 6.58 17.52 2 12 2Z"
      />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <SectionDivider align="right" />
      <About />
      <SectionDivider align="left" />
      <Skills />
      <SectionDivider align="both" />

      <section id="projects" className="home-projects" aria-labelledby="projects-heading">
        <div className="container">
          <div className="section-header">
            <span className="section-kicker">03 // PROJECTS</span>
            <h2 id="projects-heading" className="comic-heading section-title">
              Featured Projects
            </h2>
            <p className="section-lead">
              A few web and Android projects I built, with links to the code.
            </p>
          </div>

          <div className="featured-grid">
            {featuredProjects.map((project, idx) => (
              <ProjectCard key={project.id} project={project} index={idx} />
            ))}
          </div>

          <div className="home-projects__cta">
            <p className="home-projects__more">
              There are more projects on my GitHub.
            </p>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary spider-sense"
            >
              <GitHubButtonIcon />
              <span>Visit my GitHub</span>
            </a>
          </div>
        </div>
      </section>

      <SectionDivider align="right" />
      <Timeline />
      <SectionDivider align="left" />
      <ContactForm />
    </>
  );
}
