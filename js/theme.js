// Applies the saved colour theme before first paint and wires up the
// system → light → dark toggle. Loaded synchronously in <head>.
(function () {
  "use strict";

  var root = document.documentElement;
  var ORDER = ["system", "light", "dark"];
  var THEME_COLORS = { light: "#f3f0ea", dark: "#0f0f0e" };
  var prefersDark = window.matchMedia("(prefers-color-scheme: dark)");

  function readChoice() {
    try {
      var saved = window.localStorage.getItem("theme");
      return ORDER.indexOf(saved) === -1 ? "system" : saved;
    } catch (_) {
      return "system";
    }
  }

  function resolve(choice) {
    return choice === "system"
      ? prefersDark.matches
        ? "dark"
        : "light"
      : choice;
  }

  function nextChoice(choice) {
    return ORDER[(ORDER.indexOf(choice) + 1) % ORDER.length];
  }

  function apply(choice, persist) {
    var theme = resolve(choice);
    var next = nextChoice(choice);

    root.dataset.themeChoice = choice;
    root.dataset.theme = theme;

    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", THEME_COLORS[theme]);
    }

    var toggle = document.querySelector(".theme-toggle");
    if (toggle) {
      toggle.title = "Theme: " + choice;
      toggle.setAttribute(
        "aria-label",
        "Colour theme: " + choice + ". Switch to " + next + ".",
      );
    }

    if (persist) {
      try {
        window.localStorage.setItem("theme", choice);
      } catch (_) {
        // Storage can be unavailable in private modes; the theme still applies.
      }
    }
  }

  // Resolve and apply immediately so CSS paints the correct theme.
  apply(readChoice(), false);

  if (prefersDark.addEventListener) {
    prefersDark.addEventListener("change", function () {
      if ((root.dataset.themeChoice || "system") === "system") {
        apply("system", false);
      }
    });
  }

  function initToggle() {
    var toggle = document.querySelector(".theme-toggle");
    if (!toggle) {
      return;
    }
    apply(root.dataset.themeChoice || "system", false);
    toggle.addEventListener("click", function () {
      var current = root.dataset.themeChoice || "system";
      apply(nextChoice(current), true);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initToggle);
  } else {
    initToggle();
  }
})();
