/* ==========================================================================
   theme.js — loaded in <head> (NOT deferred) on every page.
   Applies the saved theme before the page is painted, so there is no
   "flash" of the wrong theme. Light mode is the default.
   ========================================================================== */
(function () {
  var root = document.documentElement;
  var saved = null;

  try {
    saved = localStorage.getItem("theme");
  } catch (e) {
    /* localStorage can be blocked (e.g. some file:// or private modes) */
  }

  root.setAttribute("data-theme", saved === "dark" ? "dark" : "light");

  // Marks that JavaScript is running: scroll-reveal animations only hide
  // content when this class is present, so the page still works without JS.
  root.classList.add("js");
})();
