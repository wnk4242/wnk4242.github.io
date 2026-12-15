/* Use the page default unless a theme link or a saved preference overrides it. */
(function () {
  "use strict";
  var root = document.documentElement;
  var key = "naike-academic-site-mode";
  function valid(value) { return value === "retro" || value === "classic"; }
  function remember(mode) {
    try { window.localStorage.setItem(key, mode); } catch (error) { /* Private browsing. */ }
  }
  var mode = root.getAttribute("data-site-mode") || "retro";
  try {
    var requested = new URLSearchParams(window.location.search).get("theme");
    if (valid(requested)) {
      mode = requested;
      remember(mode);
    } else {
      var saved = window.localStorage.getItem(key);
      if (valid(saved)) mode = saved;
    }
  } catch (error) { /* Keep the page default if storage is unavailable. */ }
  root.setAttribute("data-site-mode", mode);
  function sync() {
    var isRetro = mode === "retro";
    root.setAttribute("data-site-mode", mode);
    document.querySelectorAll("[data-site-mode-toggle]").forEach(function (button) {
      button.setAttribute("aria-pressed", String(isRetro));
    });
    var location = document.querySelector("[data-site-location]");
    if (location) location.textContent = window.location.origin + window.location.pathname;
  }
  document.addEventListener("DOMContentLoaded", function () {
    sync();
    document.querySelectorAll("[data-site-mode-toggle]").forEach(function (button) {
      button.addEventListener("click", function () {
        mode = mode === "retro" ? "classic" : "retro";
        remember(mode);
        // Remove an explicit theme parameter once the visitor switches modes.
        try {
          var url = new URL(window.location.href);
          if (url.searchParams.has("theme")) {
            url.searchParams.delete("theme");
            window.history.replaceState(null, "", url.href);
          }
        } catch (error) { /* The switch still works. */ }
        sync();
        var next = document.querySelector(mode === "retro" ? ".retro-mode-control" : ".academic-classic-switch");
        if (next) next.focus({ preventScroll: true });
        window.dispatchEvent(new Event("resize"));
      });
    });
  });
}());
