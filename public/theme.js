(() => {
  const preference = matchMedia("(prefers-color-scheme: dark)");
  let chosenTheme = null;
  try {
    const saved = window.localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") chosenTheme = saved;
  } catch {
    // Browser preferences still work when storage is unavailable.
  }

  const applyTheme = () => {
    const theme = chosenTheme || (preference.matches ? "dark" : "light");
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      "content", theme === "dark" ? "#181719" : "#ffffff",
    );
    const label = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
    for (const button of document.querySelectorAll("[data-theme-toggle]")) {
      button.setAttribute("aria-checked", String(theme === "dark"));
      button.setAttribute("title", label);
    }
  };

  applyTheme();
  preference.addEventListener("change", applyTheme);
  window.addEventListener("storage", (event) => {
    if (event.key !== "theme" && event.key !== null) return;
    chosenTheme = event.newValue === "light" || event.newValue === "dark" ? event.newValue : null;
    applyTheme();
  });
  document.addEventListener("DOMContentLoaded", () => {
    applyTheme();
    for (const button of document.querySelectorAll("[data-theme-toggle]")) {
      button.addEventListener("click", () => {
        chosenTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
        try {
          window.localStorage.setItem("theme", chosenTheme);
        } catch {
          // Keep the selected theme for this page even without storage.
        }
        applyTheme();
      });
    }
  });
})();
