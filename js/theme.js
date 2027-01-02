/* Light/dark toggle. Dark is the default; choice persists in localStorage. */
(function () {
    "use strict";

    var root = document.documentElement;
    var button = document.getElementById("theme-toggle");
    var label = document.getElementById("theme-label");
    var meta = document.getElementById("meta-theme-color");

    function currentTheme() {
        return root.getAttribute("data-theme") === "light" ? "light" : "dark";
    }

    function applyTheme(theme, persist) {
        root.setAttribute("data-theme", theme);

        if (meta) {
            meta.setAttribute("content", theme === "light" ? "#fafafa" : "#0b0e14");
        }

        if (button) {
            var next = theme === "light" ? "dark" : "light";
            button.setAttribute("aria-label", "Switch to " + next + " theme");
            button.setAttribute("aria-pressed", theme === "light" ? "true" : "false");
        }

        if (label) {
            label.textContent = theme === "light" ? "dark" : "light";
        }

        if (persist) {
            try {
                localStorage.setItem("theme", theme);
            } catch (e) {
                /* localStorage can be unavailable in private/strict modes. */
            }
        }
    }

    applyTheme(currentTheme(), false);

    if (button) {
        button.addEventListener("click", function () {
            applyTheme(currentTheme() === "light" ? "dark" : "light", true);
        });
    }
})();
