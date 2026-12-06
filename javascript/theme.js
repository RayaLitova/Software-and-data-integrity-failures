(function () {
    "use strict";
    var $ = App.$;

    (function () {
        var root = document.documentElement,
            btn = $("#themeBtn");
        try {
            var saved = localStorage.getItem("theme");
            if (saved) root.setAttribute("data-theme", saved);
        } catch (e) {}
        btn.addEventListener("click", function () {
            var cur =
                root.getAttribute("data-theme") ||
                (matchMedia("(prefers-color-scheme: dark)").matches
                    ? "dark"
                    : "light");
            var next = cur === "dark" ? "light" : "dark";
            root.setAttribute("data-theme", next);
            try {
                localStorage.setItem("theme", next);
            } catch (e) {}
        });
    })();
})();
