import {
  projects,
  type CaseModule,
  type Project,
} from "./content.js";
import { DiagonalArrow, PageLink } from "./layout.js";

function Cover({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  const { image } = project;
  return (
    <div className={`cover cover-${project.slug}`}>
      <span className="cover-form" aria-hidden="true" />
      <span className="cover-name" aria-hidden="true">
        {project.name}
      </span>
      {image && (
        <img
          data-project-image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
        />
      )}
    </div>
  );
}

function ProjectLink({ project }: { project: Project }) {
  return (
    <a className="portfolio-project" href={`/work/${project.slug}`}>
      <div className="portfolio-project-detail">
        <div className="portfolio-project-title">
          <h3>{project.name}</h3>
          <span className="project-categories">
            {project.categories.map((category) => (
              <span key={category}>{category}</span>
            ))}
          </span>
        </div>
        <p>{project.summary}</p>
      </div>
      <div className="portfolio-project-media">
        <Cover project={project} />
        <span className="portfolio-project-overlay" aria-hidden="true">
          <span>
            See case study
            <span className="case-arrow">
              <svg viewBox="0 0 20 20" width="18" height="18" fill="none">
                <path d="M4 16 16 4M4 4h12v12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </span>
        </span>
      </div>
    </a>
  );
}

const homeDisciplines = [
  { id: "design", label: "Design", categories: ["Product Design", "Web Design"] },
  { id: "dev", label: "Dev", categories: ["Dev"] },
  { id: "branding", label: "Branding", categories: ["Branding"] },
] as const satisfies ReadonlyArray<{
  id: string;
  label: string;
  categories: readonly Project["categories"][number][];
}>;

function matchesDiscipline(
  project: Project,
  discipline: (typeof homeDisciplines)[number],
) {
  return discipline.categories.some((category) =>
    project.categories.includes(category),
  );
}

export function HomeProjects({ discipline }: { discipline?: string | null }) {
  const active =
    homeDisciplines.find(({ id }) => id === discipline) ?? homeDisciplines[0];
  const ordered = [
    ...projects.filter((project) => project.slug === "ec-data"),
    ...projects.filter((project) => project.slug !== "ec-data"),
  ];

  return (
    <section
      className="portfolio-work"
      id="selected"
      data-portfolio-work
      aria-labelledby="selected-title"
    >
      <div className="portfolio-tabs">
        <h2 className="sr-only" id="selected-title">Selected work</h2>
        <nav aria-label="Work by discipline">
          {homeDisciplines.map(({ id, label }, index) => (
            <a
              key={id}
              href={index === 0 ? "/" : `/?discipline=${id}`}
              data-discipline={id}
              aria-current={id === active.id ? "true" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <button className="theme-toggle" type="button" role="switch" aria-checked="false" data-theme-toggle aria-label="Dark theme" title="Switch to dark theme">
          <span className="theme-toggle-thumb" aria-hidden="true" />
          <svg className="theme-icon-moon" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20.5 13A8.5 8.5 0 0 1 11 3.5 8.5 8.5 0 1 0 20.5 13Z" />
          </svg>
          <svg className="theme-icon-sun" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42m0-14.14-1.42 1.42M6.35 17.65l-1.42 1.42" />
          </svg>
        </button>
      </div>
      <div
        className="portfolio-results"
        id="project-gallery"
        data-portfolio-scroll
        tabIndex={0}
        role="region"
        aria-label="Project gallery"
      >
        <p className="sr-only" role="status" data-portfolio-status>
          {active.label} projects
        </p>
        <ul className="portfolio-projects">
          {ordered.map((project) => (
            <li
              key={project.slug}
              data-disciplines={homeDisciplines
                .filter((item) => matchesDiscipline(project, item))
                .map(({ id }) => id)
                .join(" ")}
              hidden={!matchesDiscipline(project, active)}
            >
              <ProjectLink project={project} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Module({ module }: { module: CaseModule }) {
  switch (module.kind) {
    case "image":
      return (
        <figure className="case-media">
          <img
            src={module.src}
            alt={module.alt}
            width={module.width}
            height={module.height}
            loading="lazy"
            decoding="async"
          />
          {module.caption && <figcaption>{module.caption}</figcaption>}
        </figure>
      );
    case "text":
      return (
        <section className="case-module">
          <h2>{module.title}</h2>
          <p>{module.body}</p>
        </section>
      );
    case "facts":
      return (
        <section className="case-module">
          <h2>{module.title}</h2>
          <dl>
            {module.items.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      );
  }
}

export function Case({ project }: { project: Project }) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length]!;
  const role = project.role || project.draft?.role;
  const year = project.year ?? project.draft?.year;
  const details = [
    ["Context & challenge", project.draft?.context],
    ["Technical approach", project.draft?.approach],
    ["Design process", project.draft?.process],
    ["Learnings & outcomes", project.draft?.outcomes],
    ["Technologies", project.draft?.technologies?.join(", ")],
  ];
  return (
    <article className="reading-section case" aria-labelledby="case-title">
      <header className="case-heading">
        <h1 id="case-title" className="reading-title">{project.name}</h1>
        <p className="reading-meta">
          {project.categories.join(" / ")}{year ? ` · ${year}` : ""}
        </p>
      </header>
      <p>{project.summary}</p>
      <Cover project={project} priority />
      {role && (
        <Module module={{ kind: "text", title: "My contribution", body: role }} />
      )}
      {project.modules.map((module, i) => (
        <Module key={i} module={module} />
      ))}
      {details.map(
        ([title, body]) =>
          title &&
          body && (
            <Module key={title} module={{ kind: "text", title, body }} />
          ),
      )}
      <nav className="reading-links" aria-label="Project links">
        {project.url && (
          <PageLink href={project.url}>
            {project.url.startsWith("/") ? "Try the experiment" : "Visit live project"}
            <DiagonalArrow />
          </PageLink>
        )}
        <PageLink href={`/work/${next.slug}`}>
          Next: {next.name} <DiagonalArrow />
        </PageLink>
      </nav>
    </article>
  );
}
