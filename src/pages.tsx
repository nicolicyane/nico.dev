import { profile, tools } from "./content.js";
import { DiagonalArrow, PageLink } from "./layout.js";
import { HomeProjects } from "./work.js";

export function Home({ discipline }: { discipline?: string | null }) {
  return (
    <>
      <section className="home-intro" aria-labelledby="portfolio-title">
        <nav className="home-contact-links" aria-label="Contact links">
          {profile.linkedIn && (
            <a href={profile.linkedIn}>LinkedIn <DiagonalArrow /></a>
          )}
          {profile.email && (
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          )}
        </nav>
        <div className="home-intro-content">
          <img
            className="home-intro-portrait"
            src={profile.portrait || "/portrait.webp"}
            width={758}
            height={820}
            alt={profile.portrait ? `Portrait of ${profile.name}` : ""}
            fetchPriority="high"
          />
          <div>
            <h1 id="portfolio-title">
              Hi, I’m <span className="home-intro-name">{profile.name}.</span>
              <span className="home-intro-role">{profile.role}.</span>
            </h1>
            <div className="home-intro-links">
              <a href="/about">About me <DiagonalArrow /></a>
            </div>
          </div>
        </div>
        <a className="home-work-link" href="/work">
          Explore projects <DiagonalArrow />
        </a>
      </section>
      <HomeProjects discipline={discipline} />
    </>
  );
}

export function About() {
  const experience = [
    {
      period: "High school",
      role: "Systems Development",
      place: "Technical program",
      summary:
        "At 14, I began studying systems development. Building school projects introduced me to UI/UX and made Figma part of how I thought through an interface.",
    },
    {
      period: "Early projects",
      role: "Prototyping & hackathons",
      place: "Innovation competitions",
      summary:
        "At 15, I won first place in an innovation competition with an app prototype. I later became a South American finalist in the Uber Hackathon.",
    },
    {
      period: "From December 2023",
      role: "App Development Intern",
      place: "Intelbras",
      summary:
        "I worked on the app development team and deepened my front-end skills with Next.js. I was later admitted to Computer Science at UDESC with the top ranking.",
    },
    {
      period: "Independent work",
      role: "Co-founder & Designer",
      place: "Digital agency",
      summary:
        "Freelancing grew into an agency I co-founded. I led two designers and one developer and stayed hands-on in design and implementation for international clients.",
    },
  ];

  return (
    <article className="reading-section about-story" aria-labelledby="about-title">
      <img
        className="about-story-portrait"
        src={profile.portrait || "/portrait.webp"}
        width={758}
        height={820}
        alt={profile.portrait ? `Portrait of ${profile.name}` : ""}
      />
      <h1 className="reading-title" id="about-title">A bit about me</h1>
      <p>
        I’m Nicole Licyane, a Brazilian designer and creative developer. I work
        across product design and front-end development, from early prototypes
        to the websites and products people use.
      </p>

      <section className="about-experience" aria-labelledby="experience-title">
        <h2 id="experience-title">How I got here</h2>
        {experience.map((item) => (
          <section key={item.role}>
            <h3>{item.role}</h3>
            <p className="reading-meta">{item.period} · {item.place}</p>
            <p>{item.summary}</p>
          </section>
        ))}
      </section>

      <dl className="about-stats" aria-label="Experience at a glance">
        <div><dt>3</dt><dd>Years of professional experience</dd></div>
        <div><dt>30+</dt><dd>Projects delivered</dd></div>
        <div><dt>15+</dt><dd>Clients served</dd></div>
      </dl>

      <section aria-labelledby="toolkit-title">
        <h2 id="toolkit-title">Tools &amp; skills</h2>
        <ul className="about-tools">
          {tools.map((tool) => <li key={tool}>{tool}</li>)}
        </ul>
      </section>

      <div className="reading-links">
        <PageLink href="/work">See my work <DiagonalArrow /></PageLink>
        <PageLink href="/contact">Get in touch <DiagonalArrow /></PageLink>
        {profile.github && <PageLink href={profile.github}>GitHub <DiagonalArrow /></PageLink>}
        {profile.instagram && <PageLink href={profile.instagram}>Instagram <DiagonalArrow /></PageLink>}
        {profile.resume && (
          <PageLink href={profile.resume} download>
            Download résumé <span aria-hidden="true">↓</span>
          </PageLink>
        )}
      </div>
    </article>
  );
}
