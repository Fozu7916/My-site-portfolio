import { Link } from 'react-router-dom';
import { featuredProjects } from '../features/projects/model/projects';
import { ProjectCard } from '../features/projects/ui/ProjectCard';
import { useContact } from '../features/contact/ContactProvider';
import { devlogEntries } from '../shared/data/devlog';
import { profile, skills } from '../shared/data/profile';
import { Reveal } from '../shared/ui/Reveal';

const principles = [
  {
    number: '01',
    title: 'Clear contracts and data integrity',
    text: 'I design predictable APIs, keep data schemas consistent, and write code that is straightforward to read and maintain.',
  },
  {
    number: '02',
    title: 'Practical .NET backend',
    text: 'I build services on C# and ASP.NET Core with PostgreSQL, EF Core, Dapper, SignalR, Docker, and automated tests.',
  },
  {
    number: '03',
    title: 'Steady iteration',
    text: 'I finish projects, review trade-offs honestly, and improve both technical depth and everyday discipline over time.',
  },
];

const contactLinks = [
  { label: 'Telegram', value: profile.telegram, href: profile.telegramUrl },
  { label: 'GitHub', value: 'Fozu7916', href: profile.github },
  { label: 'LeetCode', value: 'Fozuzzzxxxccc', href: profile.leetcode },
];

export function HomePage() {
  const { openContact } = useContact();

  return (
    <>
      <section className="home-hero">
        <div className="home-hero__backdrop" />

        <div className="home-hero__content">
          <h1>
            Backend systems
            <br />
            in C# and .NET.
          </h1>

          <p>
            I’m a Software Engineering student at Tomsk Polytechnic University
            focused on .NET backend development. I build REST APIs, real-time
            services, and data-processing pipelines with attention to
            reliability and clean architecture.
          </p>

          <div className="hero-actions">
            <button
              className="button button--primary"
              type="button"
              onClick={openContact}
            >
              Get in touch
            </button>

            <Link className="button button--ghost" to="/projects">
              See projects
            </Link>
          </div>
        </div>

        <a className="hero-scroll" href="#work">
          Scroll to projects <span aria-hidden="true">↓</span>
        </a>
      </section>

      <section className="section" id="work">
        <Reveal className="section-heading">
          <div>
            <span className="eyebrow">Selected projects</span>
            <h2>What I’ve built recently.</h2>
          </div>

          <Link to="/projects">
            All projects <span aria-hidden="true">↗</span>
          </Link>
        </Reveal>

        <div className="project-grid">
          {featuredProjects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.06}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section section--split">
        <Reveal>
          <span className="eyebrow">How I work</span>
          <h2>
            Less magic, fewer surprises in production.
          </h2>
        </Reveal>

        <div className="principles">
          {principles.map((principle) => (
            <Reveal className="principle" key={principle.number}>
              <span>{principle.number}</span>

              <div>
                <h3>{principle.title}</h3>
                <p>{principle.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section">
        <Reveal className="section-heading">
          <div>
            <span className="eyebrow">Stack</span>
            <h2>Tools I use in practice.</h2>
          </div>

          <Link to="/about">
            More about me <span aria-hidden="true">↗</span>
          </Link>
        </Reveal>

        <div className="stack-grid">
          {skills.map((group) => (
            <Reveal className="stack-row" key={group.category}>
              <h3>{group.category}</h3>
              <div className="tag-list">
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section">
        <Reveal className="section-heading">
          <div>
            <span className="eyebrow">Devlog</span>
            <h2>Recent milestones.</h2>
          </div>

          <Link to="/devlog">
            Full log <span aria-hidden="true">↗</span>
          </Link>
        </Reveal>

        <div className="recent-list">
          {devlogEntries.slice(0, 3).map((entry) => (
            <Reveal key={`${entry.date}-${entry.title}`}>
              <Link className="recent-item" to="/devlog">
                <time>{entry.date}</time>
                <h3>{entry.title}</h3>
                <p>{entry.text}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section">
        <Reveal className="cta-card">
          <div className="cta-card__copy">
            <span className="eyebrow">Contact</span>
            <h2>Open to backend internships and junior roles.</h2>

            <button
              className="button button--primary"
              type="button"
              onClick={openContact}
            >
              Contact me
            </button>
          </div>

          <ul className="cta-links">
            {contactLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noreferrer">
                  <span>{link.label}</span>
                  <span>{link.value} <span aria-hidden="true">↗</span></span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>
    </>
  );
}