(function () {
    "use strict";
    var $ = App.$,
        hex = App.hex,
        digest = App.digest,
        noCrypto = App.noCrypto,
        hasCrypto = App.hasCrypto;

    (function () {
        var inp = $("#heroIn"),
            ref = $("#heroRef"),
            now = $("#heroNow"),
            pill = $("#heroPill"),
            orig = inp.value,
            refHash = "";
        if (!hasCrypto) {
            noCrypto(ref);
            noCrypto(now);
            return;
        }
        function render() {
            digest("SHA-256", inp.value).then(function (u) {
                var h = hex(u),
                    diff = 0,
                    out = "";
                for (var i = 0; i < h.length; i++) {
                    if (h[i] !== refHash[i]) {
                        diff++;
                        out += "<mark>" + h[i] + "</mark>";
                    } else out += h[i];
                }
                now.innerHTML = out;
                if (diff === 0) {
                    pill.className = "pill ok";
                    pill.textContent = "Съвпада";
                } else {
                    pill.className = "pill bad";
                    pill.textContent =
                        "Интегритетът е нарушен: " +
                        diff +
                        " от 64 знака са различни";
                }
            });
        }
        digest("SHA-256", orig).then(function (u) {
            refHash = hex(u);
            ref.textContent = refHash;
            render();
        });
        inp.addEventListener("input", render);
    })();
})();
