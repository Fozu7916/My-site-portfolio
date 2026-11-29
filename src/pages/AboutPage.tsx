import { profile, skills, socialLinks } from '../shared/data/profile';

import { PageIntro } from '../shared/ui/PageIntro';
import { Reveal } from '../shared/ui/Reveal';

export function AboutPage() {
  const aboutLinks = socialLinks.filter((link) => link.showIn.includes('about'));

  return (
    <div className="page-shell about-page">
      <PageIntro
        title="About me"
        description="I’m a backend developer working with C# and .NET, studying Software Engineering at Tomsk Polytechnic University."
      />

      <section className="about-grid">
        <Reveal className="profile-card">
          <div className="profile-card__portrait">
            <img src={profile.avatar} alt={`Avatar of ${profile.name}`} />

            <small>
              Backend
              <br />
              engineering
            </small>
          </div>

          <div>
            <h2>{profile.name}</h2>
            <p>{profile.role}</p>
          </div>

          {profile.email && <p className="profile-email">{profile.email}</p>}

          <div
            className="profile-socials"
            aria-label="Contact and coding profiles"
          >
            {aboutLinks.map((link) => (
              <a
                key={link.id}
                className={`profile-social profile-social--${link.id.replace(/\s+/g, '-')}`}
                href={link.href}
                target="_blank"
                rel="noreferrer"
              >
                {link.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </Reveal>

        <div className="about-content">
          <Reveal className="content-card">
            <span className="eyebrow">Background</span>

            <h2>How I approach development.</h2>

            <div className="about-copy">
              <p>
                <strong>Backend and data</strong>
                I write C# and ASP.NET Core services, work with relational
                databases, use EF Core alongside Dapper for heavier queries,
                and handle real-time events over SignalR.
              </p>

              <p>
                <strong>Shipping and testing</strong>
                I care about idempotency, clear error handling, containerization
                with Docker, and running tests in CI before code reaches
                deployment.
              </p>

              <p>
                <strong>Where I’m heading</strong>
                I study Software Engineering at TPU and build hands-on projects
                to get stronger in backend engineering. Looking for a backend
                internship or junior position.
              </p>
            </div>

            <div className="about-metrics">
              <div>
                <strong>C# / .NET</strong>
                <span>Primary stack</span>
              </div>

              <div>
                <strong>Backend</strong>
                <span>Main focus</span>
              </div>

              <div>
                <strong>B2</strong>
                <span>English level</span>
              </div>
            </div>
          </Reveal>

          <Reveal className="content-card stack-card">
            <h2>Stack</h2>

            <div className="skill-groups">
              {skills.map((group) => (
                <div className="skill-group" key={group.category}>
                  <h3>{group.category}</h3>

                  <div className="tag-list">
                    {group.items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}