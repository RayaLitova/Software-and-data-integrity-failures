(function () {
    "use strict";
    var $$ = App.$$;

    (function () {
        var links = $$(".rail a"),
            map = {};
        links.forEach(function (a) {
            map[a.getAttribute("href").slice(1)] = a;
        });
        var secs = $$("main section");
        if (!("IntersectionObserver" in window)) return;
        var io = new IntersectionObserver(
            function (es) {
                es.forEach(function (e) {
                    if (e.isIntersecting) {
                        links.forEach(function (l) {
                            l.removeAttribute("aria-current");
                        });
                        var a = map[e.target.id];
                        if (a) {
                            a.setAttribute("aria-current", "true");
                            if (matchMedia("(max-width:900px)").matches) {
                                try {
                                    a.scrollIntoView({
                                        inline: "center",
                                        block: "nearest",
                                    });
                                } catch (x) {}
                            }
                        }
                    }
                });
            },
            { rootMargin: "-20% 0px -70% 0px" },
        );
        secs.forEach(function (s) {
            io.observe(s);
        });
        links[0].setAttribute("aria-current", "true");
    })();
})();
