import {
  categories,
  projects,
  type CaseModule,
  type Project,
} from "./content.js";
import { DiagonalArrow, PageLink } from "./layout.js";

const number = (project: Project) =>
  String(projects.indexOf(project) + 1).padStart(2, "0");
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

function ProjectLink({
  project,
  heading: Heading,
}: {
  project: Project;
  heading: "h2" | "h3";
}) {
  return (
    <a className="portfolio-project" href={`/work/${project.slug}`}>
      <div className="portfolio-project-detail">
        <div className="portfolio-project-title">
          <Heading>{project.name}</Heading>
          <span>{project.categories[0]}</span>
        </div>
        <p>{project.summary}</p>
      </div>
      <div className="portfolio-project-media">
        <Cover project={project} />
        <span className="portfolio-project-overlay" aria-hidden="true">
          <span>See case study</span>
        </span>
      </div>
    </a>
  );
}

const homeDisciplines = [
  { id: "design", label: "Design", categories: ["Product Design", "Web Design"] },
  { id: "dev", label: "Dev", categories: ["Development"] },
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
              <ProjectLink project={project} heading="h3" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Work() {
  const filters = categories.filter(
    (category) =>
      category === "All Work" ||
      projects.some((project) => project.categories.includes(category)),
  );

  return (
    <section
      className="reading-section projects-page"
      aria-labelledby="projects-heading"
      data-work
    >
      <div className="projects-top">
        <div>
          <h1 id="projects-heading" className="reading-title">
            Projects
          </h1>
          <p>
            A selection of digital products, websites and visual identities I’ve
            helped bring to life.
          </p>
        </div>
        <div className="filters" role="group" aria-label="Filter projects">
          {filters.map((category) => (
            <button
              key={category}
              type="button"
              data-filter={category}
              aria-pressed={category === "All Work"}
            >
              {category === "All Work" ? "All" : category}
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" role="status" data-work-count>
        {projects.length} projects
      </p>
      <ul className="home-project-grid" data-work-panel="gallery">
        {projects.map((project) => (
          <li key={project.slug} data-categories={project.categories.join("|")}>
            <ProjectLink project={project} heading="h2" />
          </li>
        ))}
      </ul>
      <div className="project-index" data-work-panel="index" hidden>
        {projects.map((project) => (
          <a
            key={project.slug}
            data-categories={project.categories.join("|")}
            href={`/work/${project.slug}`}
          >
            <span className="meta">{number(project)}</span>
            <span className="project-index-title">{project.name}</span>
            <span>
              {project.role || project.draft?.role || project.summary}
            </span>
            <span className="meta">
              {project.year ?? project.draft?.year ?? "—"}
            </span>
            <DiagonalArrow />
          </a>
        ))}
      </div>
      <div data-empty hidden className="empty">
        <p>No projects in this category yet.</p>
      </div>
      <div
        className="views projects-views"
        role="group"
        aria-label="Project view"
      >
        <button type="button" data-view="gallery" aria-pressed="true">
          Gallery
        </button>
        <button type="button" data-view="index" aria-pressed="false">
          Index
        </button>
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
