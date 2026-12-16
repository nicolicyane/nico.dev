const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

for (const image of document.querySelectorAll("[data-project-image]")) {
  const useCover = () => {
    image.hidden = true;
  };
  image.addEventListener("error", useCover, { once: true });
  if (image.complete && !image.naturalWidth) useCover();
}

if (!reducedMotion.matches && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.15 },
  );
  document
    .querySelectorAll(".cover")
    .forEach((cover) => observer.observe(cover));
}

for (const directory of document.querySelectorAll("[data-work]")) {
  const filters = [...directory.querySelectorAll("[data-filter]")];
  const views = [...directory.querySelectorAll("[data-view]")];
  const panels = [...directory.querySelectorAll("[data-work-panel]")];
  const count = directory.querySelector("[data-work-count]");
  const empty = directory.querySelector("[data-empty]");
  const read = () => new URL(location.href).searchParams;

  const render = () => {
    const params = read();
    const filter =
      filters.find((button) => button.dataset.filter === params.get("category"))
        ?.dataset.filter || "All Work";
    const view = params.get("view") === "index" ? "index" : "gallery";
    filters.forEach((button) =>
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.filter === filter),
      ),
    );
    views.forEach((button) =>
      button.setAttribute("aria-pressed", String(button.dataset.view === view)),
    );
    let visible = 0;
    for (const panel of panels) {
      const active = panel.dataset.workPanel === view;
      panel.hidden = !active;
      for (const item of panel.querySelectorAll("[data-categories]")) {
        const matching =
          filter === "All Work" ||
          item.dataset.categories.split("|").includes(filter);
        item.hidden = !matching;
        if (matching && active) visible++;
      }
    }
    count.textContent = visible + (visible === 1 ? " project" : " projects");
    empty.hidden = visible > 0;
  };

  const select = (param, value, initial) => {
    const url = new URL(location.href);
    if (value === initial) url.searchParams.delete(param);
    else url.searchParams.set(param, value);
    history.replaceState(null, "", url);
    render();
  };
  filters.forEach((button) =>
    button.addEventListener("click", () =>
      select("category", button.dataset.filter, "All Work"),
    ),
  );
  views.forEach((button) =>
    button.addEventListener("click", () =>
      select("view", button.dataset.view, "gallery"),
    ),
  );
  window.addEventListener("popstate", render);
  render();
}

const inquiry = document.querySelector("[data-inquiry]");
if (inquiry) {
  const submit = inquiry.querySelector("button[type=submit]");
  const status = inquiry.querySelector("[data-form-status]");
  const errors = [...inquiry.querySelectorAll("[data-error]")];

  const show = (message, isError) => {
    status.textContent = message;
    status.toggleAttribute("data-error-state", isError);
  };

  const fieldErrors = (issues) => {
    for (const element of errors) {
      const key = element.dataset.error;
      element.textContent = issues[key] || "";
      inquiry.elements
        .namedItem(key)
        ?.setAttribute("aria-invalid", String(!!issues[key]));
    }
  };

  inquiry.addEventListener("input", (event) => {
    const target = event.target;
    const error = errors.find(
      (element) => element.dataset.error === target.name,
    );
    if (error) error.textContent = "";
    target.removeAttribute("aria-invalid");
  });

  inquiry.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (submit.disabled) return;
    const data = new URLSearchParams(new FormData(inquiry));
    const issues = {};
    if (data.get("name").trim().length < 2)
      issues.name = "Enter your full name.";
    if (data.get("message").trim().length < 20)
      issues.message =
        "Tell me a little more about your project (at least 20 characters).";
    fieldErrors(issues);
    if (Object.keys(issues).length) {
      show("Please check the highlighted fields and try again.", true);
      inquiry.querySelector("[aria-invalid=true]")?.focus();
      return;
    }

    submit.disabled = true;
    inquiry.setAttribute("aria-busy", "true");
    show("Sending your inquiry…", false);
    try {
      const response = await fetch(inquiry.action, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      const result = await response.json();
      fieldErrors(result.errors || {});
      if (response.ok) inquiry.reset();
      show(result.message, !response.ok);
      (inquiry.querySelector("[aria-invalid=true]") || status).focus();
    } catch {
      show(
        "Your inquiry couldn’t be confirmed. Check your connection and try again.",
        true,
      );
      status.focus();
    } finally {
      submit.disabled = false;
      inquiry.removeAttribute("aria-busy");
    }
  });
}

const portfolio = document.querySelector("[data-portfolio-work]");

if (portfolio) {
  const links = [...portfolio.querySelectorAll("[data-discipline]")];
  const projects = portfolio.querySelectorAll("[data-disciplines]");
  const status = portfolio.querySelector("[data-portfolio-status]");
  const scrollPanel = portfolio.querySelector("[data-portfolio-scroll]");

  const renderDiscipline = () => {
    const discipline = new URL(location.href).searchParams.get("discipline");
    const active =
      links.find((link) => link.dataset.discipline === discipline) ?? links[0];
    for (const link of links) {
      if (link === active) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
    let count = 0;
    for (const project of projects) {
      project.hidden = !project.dataset.disciplines
        .split(" ")
        .includes(active.dataset.discipline);
      if (!project.hidden) count += 1;
    }
    status.textContent = `${count} ${count === 1 ? "project" : "projects"}`;
    scrollPanel.scrollTop = 0;
  };

  for (const link of links) {
    link.addEventListener("click", (event) => {
      if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      event.preventDefault();
      if (location.href !== link.href) history.pushState(null, "", link.href);
      renderDiscipline();
    });
  }
  window.addEventListener("popstate", renderDiscipline);
}
