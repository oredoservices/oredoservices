(() => {
  const storageKey = "oredo-theme";
  const root = document.documentElement;

  const readTheme = () => {
    try {
      return localStorage.getItem(storageKey) === "dark" ? "dark" : "light";
    } catch {
      return "light";
    }
  };

  const applyTheme = (theme) => {
    root.dataset.theme = theme;
    const themeSwitch = document.getElementById("theme-switch");
    if (themeSwitch) themeSwitch.checked = theme === "dark";
  };

  applyTheme(readTheme());

  document.addEventListener("DOMContentLoaded", () => {
    applyTheme(readTheme());
    const themeSwitch = document.getElementById("theme-switch");
    if (!themeSwitch) return;
    themeSwitch.addEventListener("change", () => {
      const theme = themeSwitch.checked ? "dark" : "light";
      applyTheme(theme);
      try {
        localStorage.setItem(storageKey, theme);
      } catch {}
    });
  });

  window.addEventListener("pageshow", (event) => {
    if (event.persisted) applyTheme(readTheme());
  });
})();
