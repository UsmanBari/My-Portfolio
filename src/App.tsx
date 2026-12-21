import Ask from "./Ask";
import { EMAIL, GITHUB, LINKEDIN, certificates, experience, moreProjects, projects, skills, type Project } from "./data";

const ext = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

function Shot({ project }: { project: Project }) {
  if (!project.image) return null;
  const live = project.links[0].href;
  return (
    <a className="shot" href={live} {...ext(live)} aria-label={`Open ${project.name}`}>
      <img src={project.image.src} alt={project.image.alt} loading="lazy" />
    </a>
  );
}

function Evidence({ project }: { project: Project }) {
  if (!project.chart) return null;
  const { title, bars, caption } = project.chart;
  return (
    <figure className="evidence">
      <h4>{title}</h4>
      {bars.map((b) => (
        <div className={b.mine ? "bar mine" : "bar"} key={b.label}>
          <div className="bar-top">
            <span>{b.label}</span>
            <strong>{b.display}</strong>
          </div>
          <div className="track" aria-hidden="true">
            <div style={{ width: `${b.value}%` }} />
          </div>
        </div>
      ))}
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

const ACTORS = { ai: "AI", rules: "Rules", doctor: "Doctor" };

function Pipeline({ steps }: { steps: NonNullable<Project["steps"]> }) {
  return (
    <figure className="pipeline">
      <h4>How one check-in is decided</h4>
      <ol>
        {steps.map((s) => (
          <li key={s.name} className={s.by}>
            <span className="by">{ACTORS[s.by]}</span>
            <strong>{s.name}</strong>
            <span>{s.text}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

export default function App() {
  return (
    <>
      <a className="skip" href="#work">Skip to work</a>
      <header className="nav">
        <div className="wrap">
          <a className="name" href="#top">Usman Bari</a>
          <nav aria-label="Main">
            <a href="#work">Work</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
            <a className="cv" href="/Usman_Bari_CV.pdf" download>Download CV</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="wrap">
          <div>
            <h1>AI engineer building agents that can prove they work.</h1>
            <p className="lead">
              I'm Usman Bari, an AI engineer at Acme One. I design agents, retrieval systems and healthcare AI, then test
              them against real baselines. I'm also in my final year of computer science at FAST-NUCES, Islamabad.
            </p>
            <div className="actions">
              <a className="primary" href="#work">See my work</a>
              <a href={`mailto:${EMAIL}`}>Email me</a>
              <a href={GITHUB} {...ext(GITHUB)}>GitHub</a>
              <a href={LINKEDIN} {...ext(LINKEDIN)}>LinkedIn</a>
            </div>
          </div>
          <img className="portrait" src="/usman.jpg" alt="Usman Bari" width={720} height={860} />
          </div>
        </section>

        <section id="work" className="wrap" aria-labelledby="work-title">
          <h2 id="work-title">Selected work</h2>
          {projects.map((p) => (
            <article className="project" key={p.name}>
              <div>
                <h3><a href={p.links[0].href} {...ext(p.links[0].href)}>{p.name}</a></h3>
                <p className="kind">{p.kind}</p>
                <p className="summary">{p.summary}</p>
                <ul>{p.details.map((d) => <li key={d}>{d}</li>)}</ul>
                <p className="stack">{p.stack}</p>
                <p className="links">
                  {p.links.map((l) => <a key={l.label} href={l.href} {...ext(l.href)}>{l.label}</a>)}
                </p>
                {p.note && <p className="note">{p.note}</p>}
              </div>
              <div className="side">
                <Shot project={p} />
                <Evidence project={p} />
              </div>
              {p.steps && <Pipeline steps={p.steps} />}
            </article>
          ))}
        </section>

        <section className="wrap" aria-labelledby="more-title">
          <h2 id="more-title">More projects</h2>
          <ul className="more">
            {moreProjects.map((p) => (
              <li key={p.name}>
                <a href={p.href} {...ext(p.href)}>{p.name}</a>
                <span>{p.text}</span>
                <span className="muted">{p.stack}</span>
              </li>
            ))}
          </ul>
          <p className="all"><a href={`${GITHUB}?tab=repositories`} {...ext(GITHUB)}>See all repositories on GitHub</a></p>
        </section>

        <Ask />

        <section id="experience" className="wrap" aria-labelledby="exp-title">
          <h2 id="exp-title">Experience</h2>
          <ol className="exp">
            {experience.map((e) => (
              <li key={e.role + e.dates}>
                <p className="muted">{e.dates}</p>
                <div>
                  <h3>{e.role}</h3>
                  <p className="kind">{e.org}</p>
                  <p>{e.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="wrap two" aria-label="Skills and education">
          <div>
            <h2>Skills</h2>
            <dl>
              {skills.map((s) => (
                <div key={s.group}>
                  <dt>{s.group}</dt>
                  <dd>{s.items}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2>Education</h2>
            <h3>BS Computer Science</h3>
            <p className="kind">FAST-NUCES, Islamabad</p>
            <p className="muted">Aug 2023 to 2027</p>
            <h3 className="certs">Intermediate, Pre-Engineering</h3>
            <p className="kind">Punjab College, Rawalpindi</p>
            <p>1st position in Rawalpindi Board, Part 1, 2022 (489 out of 520)</p>
            <h3 className="certs">Certificates</h3>
            <ul className="plain">{certificates.map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
        </section>
      </main>

      <footer id="contact">
        <div className="wrap">
          <h2>Let's talk</h2>
          <p>Email is the best way to reach me about a role or a project.</p>
          <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <p className="foot-links">
            <a href={GITHUB} {...ext(GITHUB)}>GitHub</a>
            <a href={LINKEDIN} {...ext(LINKEDIN)}>LinkedIn</a>
            <a href="/Usman_Bari_CV.pdf" download>Download CV</a>
          </p>
        </div>
      </footer>
    </>
  );
}
