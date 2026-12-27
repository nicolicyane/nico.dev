const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

const template = document.querySelector(".portfolio-project-overlay");
if (template) {
  // Keep one cursor alive across card boundaries so transitions can reverse.
  const cursor = template.cloneNode(true);
  cursor.className = "portfolio-project-overlay project-cursor";
  document.body.append(cursor);
  const mouse = matchMedia("(hover: hover) and (pointer: fine) and (forced-colors: none)");
  let current = null;

  const hide = () => {
    current = null;
    cursor.classList.remove("is-open");
    document.documentElement.classList.remove("has-project-cursor");
  };
  const move = (event) => {
    if (event.pointerType !== "mouse" || !mouse.matches || reducedMotion.matches) {
      hide();
      return;
    }
    cursor.style.setProperty("--x", event.clientX + "px");
    cursor.style.setProperty("--y", event.clientY + "px");
    document.documentElement.classList.add("has-project-cursor");
    const media = event.target.closest(".portfolio-project-media");
    if (media === current) return;
    current = media;
    if (media) {
      const button = cursor.firstElementChild;
      cursor.style.setProperty("--button-width", button.offsetWidth + "px");
      cursor.style.setProperty("--button-height", button.offsetHeight + "px");
      const label = media.querySelector(".portfolio-project-overlay");
      cursor.style.setProperty("--tint", window.getComputedStyle(label).getPropertyValue("--tint"));
    }
    cursor.classList.toggle("is-open", Boolean(media));
  };
  document.addEventListener("pointermove", move);
  document.addEventListener("pointerover", move);
  document.documentElement.addEventListener("pointerleave", hide);
  document.addEventListener("pointercancel", hide);
  window.addEventListener("blur", hide);
  reducedMotion.addEventListener("change", hide);
  mouse.addEventListener("change", hide);
}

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
    .querySelectorAll(".cover, .story-photos img")
    .forEach((element) => observer.observe(element));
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
