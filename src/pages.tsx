import { profile, tools } from "./content.js";
import { DiagonalArrow, PageLink } from "./layout.js";
import { HomeProjects } from "./work.js";

export function Home({ discipline }: { discipline?: string | null }) {
  return (
    <>
      <section className="home-intro" aria-labelledby="portfolio-title">
        <svg className="home-pencil-stars" viewBox="0 0 800 800" fill="none" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <filter id="pencil-grain" x="-10%" y="-10%" width="120%" height="120%">
              <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" seed="8" result="grain" />
              <feDisplacementMap in="SourceGraphic" in2="grain" scale="2.5" xChannelSelector="R" yChannelSelector="G" result="rough" />
              <feComposite in="rough" in2="grain" operator="in" />
            </filter>
          </defs>
          <g filter="url(#pencil-grain)">
            <path d="M70 -30L104 19L160 29L122 65L131 132L73 101L8 134L29 70L-17 39L42 21Z" />
            <path d="M797 461L824 514L883 531L833 565L824 626L784 584L719 586L754 536L746 481L782 504Z" />
            <path d="M691 621L740 685L822 657L798 733L851 799L765 795L719 854L702 777L621 754L690 715Z" />
          </g>
        </svg>
        <nav className="home-contact-links" aria-label="Contact links">
          {profile.linkedIn && (
            <a href={profile.linkedIn}>LinkedIn <DiagonalArrow /></a>
          )}
          {profile.email && (
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          )}
        </nav>
        <div className="home-intro-content">
          <div className="home-intro-portrait">
            <img
              src="/nico-home-cutout.png"
              width={960}
              height={1280}
              alt={`Portrait of ${profile.name}`}
              fetchPriority="high"
            />
            <img
              className="home-portrait-hover"
              src="/nico-home-hover-cutout.png"
              width={960}
              height={1280}
              alt=""
              aria-hidden="true"
            />
          </div>
          <div>
            <h1 id="portfolio-title">
              <span className="home-intro-name">Heyy! I'm Nico Licyane,</span>{" "}
              <span className="home-intro-role">A Product Designer and Developer.</span>
            </h1>
            <div className="home-intro-links">
              <a href="/about">About me <DiagonalArrow /></a>
            </div>
          </div>
        </div>
        <a className="home-inquiry-link" href="/contact">
          <span>Got a project?</span>
          Get in touch <DiagonalArrow />
        </a>
      </section>
      <HomeProjects discipline={discipline} />
    </>
  );
}

export function About() {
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
        I’m a Brazilian product designer and developer, and my path into
        technology started early.
      </p>
      <p>
        At 14, I joined a technical program in systems development during high
        school. That’s where I had my first contact with product building and
        was introduced to UI/UX design. When I discovered Figma, it quickly
        became central to how I approached everything I built, even simple
        school projects, where I focused on structure, clarity, and visual
        quality.
      </p>
      <p>
        During that time, I stayed involved in different activities, from
        extracurricular courses in administration and telecommunications to
        part-time work and participation in hackathons and competitions. At
        15, I won first place in an innovation competition by designing a full
        app prototype, and later became a South America finalist in the Uber
        Hackathon.
      </p>
      <p>
        My first professional experience came soon after, as an intern in the
        app development team at Intelbras. There, I strengthened both my
        design and development skills, especially with Next.js, and gained a
        clearer understanding of how real products are built.
      </p>
      <p>
        I was later accepted in first place for computer science at UDESC,
        while also starting to freelance as a designer and developer in search
        of financial independence. What began as small projects quickly grew
        into my own agency, where I led a small team while staying hands-on
        with design and development.
      </p>
      <p>
        This experience shaped how I think about products - not just from a
        design perspective, but also from a business and decision-making
        standpoint.
      </p>
      <p>
        After some time balancing both university and the agency, I decided to
        fully commit to the business. Over the past two years, I’ve worked
        with international clients and had the opportunity to travel, which
        expanded both my professional and personal perspective.
      </p>
      <p>
        Now, I’m looking for a new opportunity to keep growing, especially by
        working closely with a team, exchanging knowledge, and contributing to
        the evolution of a product over time.
      </p>
      <p>
        I value thoughtful work, clear communication, and building things that
        are both functional and well-designed.
      </p>
      <p>
        I really appreciate you reading all of this, thanks!
      </p>

      <div className="story-photos" aria-hidden="true">
        <img src="/about/1.png" width={840} height={1024} alt="" loading="lazy" />
        <img src="/about/2.png" width={512} height={452} alt="" loading="lazy" />
        <img src="/about/3.png" width={512} height={413} alt="" loading="lazy" />
        <img src="/about/4.png" width={887} height={1024} alt="" loading="lazy" />
        <img src="/about/5.png" width={967} height={1024} alt="" loading="lazy" />
        <img src="/about/6.jpg" width={768} height={1024} alt="" loading="lazy" />
      </div>

      <dl className="about-stats" aria-label="Experience at a glance">
        <div><dt>3</dt><dd>Years of professional experience</dd></div>
        <div><dt>30+</dt><dd>Projects delivered</dd></div>
        <div><dt>15+</dt><dd>Clients served</dd></div>
      </dl>

      <section aria-labelledby="toolkit-title">
        <h2 id="toolkit-title">Tools &amp; skills</h2>
        <dl className="about-tools">
          {Object.entries(tools).map(([category, skills]) => (
            <div key={category}>
              <dt>{category}: </dt>
              <dd>{skills.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="reading-links">
        <PageLink href="/">See my work <DiagonalArrow /></PageLink>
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
