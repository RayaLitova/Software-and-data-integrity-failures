(function () {
    "use strict";
    var $ = function (s, r) {
            return (r || document).querySelector(s);
        },
        $$ = function (s, r) {
            return Array.from((r || document).querySelectorAll(s));
        };
    var enc = new TextEncoder(),
        dec = new TextDecoder();

    function hex(u) {
        return Array.from(u, function (b) {
            return b.toString(16).padStart(2, "0");
        }).join("");
    }
    function b64(u) {
        return btoa(String.fromCharCode.apply(null, u));
    }
    function digest(alg, text) {
        return crypto.subtle.digest(alg, enc.encode(text)).then(function (b) {
            return new Uint8Array(b);
        });
    }
    function toUrl(str) {
        return b64(enc.encode(str)).replace(/\+/g, "-").replace(/\//g, "_");
    }
    function fromUrl(s) {
        var bin = atob(s.replace(/-/g, "+").replace(/_/g, "/")),
            u = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
        return dec.decode(u);
    }
    function hmac(secret, msg) {
        return crypto.subtle
            .importKey(
                "raw",
                enc.encode(secret),
                { name: "HMAC", hash: "SHA-256" },
                false,
                ["sign"],
            )
            .then(function (k) {
                return crypto.subtle.sign("HMAC", k, enc.encode(msg));
            })
            .then(function (b) {
                return hex(new Uint8Array(b));
            });
    }
    function same(a, b) {
        if (a.length !== b.length) return false;
        var d = 0;
        for (var i = 0; i < a.length; i++)
            d |= a.charCodeAt(i) ^ b.charCodeAt(i);
        return d === 0;
    }
    function noCrypto(el) {
        el.textContent = "Web Crypto не е достъпен в този браузър.";
    }
    var hasCrypto = !!(window.crypto && crypto.subtle);

    function copyText(text, btn) {
        var old = btn.textContent;
        function done(ok) {
            btn.textContent = ok ? "Копирано" : "Маркирайте ръчно";
            setTimeout(function () {
                btn.textContent = old;
            }, 1500);
        }
        try {
            navigator.clipboard.writeText(text).then(
                function () {
                    done(true);
                },
                function () {
                    fallback();
                },
            );
        } catch (e) {
            fallback();
        }
        function fallback() {
            var t = document.createElement("textarea");
            t.value = text;
            document.body.appendChild(t);
            t.select();
            var ok = false;
            try {
                ok = document.execCommand("copy");
            } catch (e) {}
            document.body.removeChild(t);
            done(ok);
        }
    }

    function chipFilter(chipSel, key, items, itemKey) {
        var chips = $$(chipSel);
        chips.forEach(function (c) {
            c.addEventListener("click", function () {
                chips.forEach(function (x) {
                    x.setAttribute("aria-pressed", String(x === c));
                });
                items.forEach(function (it) {
                    it.hidden = !(
                        c.dataset[key] === "all" ||
                        it.dataset[itemKey] === c.dataset[key]
                    );
                });
            });
        });
    }

    window.App = {
        copyText: copyText,
        $: $,
        $$: $$,
        hex: hex,
        b64: b64,
        digest: digest,
        toUrl: toUrl,
        fromUrl: fromUrl,
        hmac: hmac,
        same: same,
        noCrypto: noCrypto,
        hasCrypto: hasCrypto,
        chipFilter: chipFilter,
    };
})();
