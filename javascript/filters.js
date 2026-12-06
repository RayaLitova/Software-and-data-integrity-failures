(function () {
    "use strict";
    var $ = App.$,
        $$ = App.$$;

    (function () {
        var f = $("#cweFilter"),
            rows = $$("#cweTable tbody tr"),
            empty = $("#cweEmpty");
        f.addEventListener("input", function () {
            var q = f.value.trim().toLowerCase(),
                n = 0;
            rows.forEach(function (r) {
                var ok = !q || r.textContent.toLowerCase().indexOf(q) > -1;
                r.hidden = !ok;
                if (ok) n++;
            });
            empty.hidden = n > 0;
        });
    })();

    App.chipFilter("[data-f]", "f", $$(".inc"), "t");
    App.chipFilter("[data-m]", "m", $$("#matrix tbody tr"), "c");
})();
