(function () {
    "use strict";
    var $ = App.$,
        $$ = App.$$;

    (function () {
        var short = {};
        $$("#refs .ref").forEach(function (r) {
            var n = r.id.slice(4);
            short[n] = r.textContent
                .replace(/^\[\d+\]/, "")
                .split(", ")
                .slice(0, 2)
                .join(", ")
                .slice(0, 110);
        });
        var main = $("main"),
            w = document.createTreeWalker(main, NodeFilter.SHOW_TEXT, {
                acceptNode: function (n) {
                    if (!/\[\d{1,2}\]/.test(n.nodeValue))
                        return NodeFilter.FILTER_REJECT;
                    var p = n.parentNode;
                    if (
                        p.closest("pre,code,a,script,textarea,#refs,.rail,.tag")
                    )
                        return NodeFilter.FILTER_REJECT;
                    return NodeFilter.FILTER_ACCEPT;
                },
            });
        var nodes = [];
        while (w.nextNode()) nodes.push(w.currentNode);
        nodes.forEach(function (n) {
            var frag = document.createDocumentFragment(),
                s = n.nodeValue,
                re = /\[(\d{1,2})\]/g,
                last = 0,
                m;
            while ((m = re.exec(s))) {
                if (!short[m[1]]) continue;
                frag.appendChild(
                    document.createTextNode(s.slice(last, m.index)),
                );
                var a = document.createElement("a");
                a.className = "cite";
                a.href = "#ref-" + m[1];
                a.textContent = "[" + m[1] + "]";
                a.title = short[m[1]];
                frag.appendChild(a);
                last = m.index + m[0].length;
            }
            frag.appendChild(document.createTextNode(s.slice(last)));
            n.parentNode.replaceChild(frag, n);
        });
    })();
})();
