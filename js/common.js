/* ==========================================================================
   common.js — shared by every page
   - Theme toggle button (only on pages that have #themeToggleBtn)
   - Scroll-reveal animation for elements with the .reveal class
   - Current year in the footer
   ========================================================================== */

const Portfolio = (() => {
  const root = document.documentElement;

  /* ---------- Theme ---------- */

  function getTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function setTheme(theme) {
    root.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("theme", theme);
    } catch (e) {
      /* storage blocked: theme still changes for this visit */
    }
    updateThemeButton();
  }

  // Sun icon in light mode, moon icon in dark mode
  function updateThemeButton() {
    const btn = document.getElementById("themeToggleBtn");
    const icon = document.getElementById("themeIcon");
    if (!btn || !icon) return;

    const isDark = getTheme() === "dark";
    icon.className = isDark ? "bi bi-moon" : "bi bi-sun";
    btn.setAttribute("aria-pressed", String(isDark));
    btn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  }

  function initThemeToggle() {
    const btn = document.getElementById("themeToggleBtn");
    if (!btn) return;

    updateThemeButton();

    btn.addEventListener("click", () => {
      setTheme(getTheme() === "dark" ? "light" : "dark");

      // replay the icon spin animation
      btn.classList.remove("is-switching");
      void btn.offsetWidth; // forces the browser to restart the animation
      btn.classList.add("is-switching");
    });
  }

  /* ---------- Scroll reveal ---------- */

  const STAGGER_MS = 90; // delay between items that appear together

  const revealObserver =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          (entries, observer) => {
            const visible = entries.filter((entry) => entry.isIntersecting);
            visible.forEach((entry, i) => {
              entry.target.style.setProperty("--reveal-delay", `${i * STAGGER_MS}ms`);
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target); // animate only once
            });
          },
          { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
        )
      : null;

  // Call again after adding new .reveal elements (e.g. rendered from JS)
  function observeReveal(scope = document) {
    scope.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => {
      if (revealObserver) {
        revealObserver.observe(el);
      } else {
        el.classList.add("is-visible"); // very old browsers: just show it
      }
    });
  }

  /* ---------- Footer year ---------- */

  function setFooterYear() {
    document.querySelectorAll("[data-current-year]").forEach((el) => {
      el.textContent = new Date().getFullYear();
    });
  }

  /* ---------- Start ---------- */

  document.addEventListener("DOMContentLoaded", () => {
    initThemeToggle();
    observeReveal();
    setFooterYear();
  });

  return { observeReveal };
})();
