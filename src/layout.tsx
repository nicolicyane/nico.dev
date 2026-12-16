import type { ReactNode } from "react";
import { profile } from "./content.js";

export function DiagonalArrow() {
  return (
    <span className="diagonal-arrow" aria-hidden="true">
      <span>↗</span>
      <span>↗</span>
    </span>
  );
}

export function PageLink({
  href,
  children,
  download,
}: {
  href: string;
  children: ReactNode;
  download?: boolean;
}) {
  return (
    <a className="page-link" href={href} download={download}>
      {children}
    </a>
  );
}

export function Document({
  children,
  path,
  title,
  description,
  image,
}: {
  children: ReactNode;
  path: string;
  title: string;
  description: string;
  image?: string;
}) {
  const isHome = path === "/";
  const layoutClass = isHome
    ? "home-layout"
    : path === "/work"
      ? "reading-page archive-page"
      : "reading-page";
  const canonical = new URL(path, profile.origin).href;
  const ogImage = image || new URL("/social.png", profile.origin).href;
  return (
    <html lang="en" className={isHome ? "home-document" : undefined}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#ffffff" />
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content={ogImage} />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="icon" href="/star.svg?v=2" type="image/svg+xml" />
        <link rel="stylesheet" href="/styles.css?v=37" />
        <script type="module" src="/interactions.js?v=16" />
      </head>
      <body>
        <a href={isHome ? "#project-gallery" : "#main"} className="skip">
          Skip to content
        </a>
        <main id="main" className={layoutClass} tabIndex={-1}>
          {!isHome && (
            <PageLink href={path.startsWith("/work/") ? "/work" : "/"}>
              <span aria-hidden="true">←</span>{" "}
              {path.startsWith("/work/") ? "All projects" : "Back home"}
            </PageLink>
          )}
          {children}
        </main>
      </body>
    </html>
  );
}

export function NotFound() {
  return (
    <section className="reading-section">
      <h1 className="reading-title">Page not found</h1>
      <p>This page may have moved. Browse the project archive to keep exploring.</p>
      <PageLink href="/work">See projects <DiagonalArrow /></PageLink>
    </section>
  );
}
