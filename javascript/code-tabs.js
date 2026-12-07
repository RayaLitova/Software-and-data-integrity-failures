(function () {
    "use strict";
    var $ = App.$,
        $$ = App.$$,
        copyText = App.copyText;

    (function () {
        var codes = [
            {
                cap: "Код 1. Небезопасен шаблон: възстановяване на обект от клиентски данни (не използвайте)",
                note: "Документацията на Python предупреждава, че pickle може да изпълни произволен код при възстановяване [14].",
                code: "import pickle\n\ndef load_session(cookie_bytes: bytes):\n    return pickle.loads(cookie_bytes)\n",
            },
            {
                cap: "Код 2. Безопасно състояние: JSON и HMAC-SHA256, проверка преди разчитане",
                note: "Следва препоръките на OWASP и CWE-502 [2][13][14]. Изпробвайте го в лаборатория Б.",
                code: 'import base64\nimport hashlib\nimport hmac\nimport json\n\nSECRET = b"replace-with-a-long-random-key-from-a-secret-store"\n\n\ndef pack(state: dict) -> str:\n    body = base64.urlsafe_b64encode(json.dumps(state, separators=(",", ":")).encode())\n    tag = hmac.new(SECRET, body, hashlib.sha256).hexdigest()\n    return f"{body.decode()}.{tag}"\n\n\ndef unpack(token: str) -> dict:\n    body, _, tag = token.rpartition(".")\n    expected = hmac.new(SECRET, body.encode(), hashlib.sha256).hexdigest()\n    if not hmac.compare_digest(tag, expected):\n        raise ValueError("integrity check failed")\n    state = json.loads(base64.urlsafe_b64decode(body))\n    if not isinstance(state, dict) or set(state) - {"user", "cart"}:\n        raise ValueError("unexpected structure")\n    return state\n',
            },
            {
                cap: "Код 3. Изчисляване на SRI хеш и използването му в HTML",
                note: "Атрибутът crossorigin е необходим при междудомейнови ресурси [15]. Изпробвайте го в лаборатория А.",
                code: 'openssl dgst -sha384 -binary app.js | openssl base64 -A\n\n<script\n  src="https://cdn.example.com/app.js"\n  integrity="sha384-M5mGpKxRozBpvsX+PXs0ssm1NdoBYDPN4gQsyCwq+RTqmuLt5T6LWQKklQd4sArc"\n  crossorigin="anonymous"><\/script>\n',
            },
            {
                cap: "Код 4. Проверка на SHA-256 преди изпълнение на изтеглен скрипт",
                note: "Прилага принципа, по който клиент открива Codecov [9]. Изпробвайте го в лаборатория В.",
                code: 'import hashlib\nimport subprocess\nimport sys\n\nEXPECTED_SHA256 = sys.argv[2]\n\n\ndef sha256_of(path: str) -> str:\n    h = hashlib.sha256()\n    with open(path, "rb") as f:\n        for chunk in iter(lambda: f.read(65536), b""):\n            h.update(chunk)\n    return h.hexdigest()\n\n\npath = sys.argv[1]\nif sha256_of(path) != EXPECTED_SHA256.lower():\n    sys.exit(f"REFUSING to run {path}: checksum mismatch")\nprint("checksum OK, running", path)\nsubprocess.run(["bash", path], check=True)\n',
            },
        ];
        var tabs = $$(".tab"),
            out = $("#codeOut"),
            cap = $("#codeCap"),
            note = $("#codeNote"),
            panel = $("#cp"),
            cur = 0;
        function show(i) {
            cur = i;
            tabs.forEach(function (t, j) {
                t.setAttribute("aria-selected", String(i === j));
                t.tabIndex = i === j ? 0 : -1;
            });
            out.textContent = codes[i].code;
            cap.textContent = codes[i].cap;
            note.textContent = codes[i].note;
            panel.setAttribute("aria-labelledby", "t" + i);
            window.linkCites && window.linkCites(note);
        }
        tabs.forEach(function (t, i) {
            t.addEventListener("click", function () {
                show(i);
            });
            t.addEventListener("keydown", function (e) {
                if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                    var n =
                        (cur + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) %
                        tabs.length;
                    show(n);
                    tabs[n].focus();
                }
            });
        });
        $("#copyBtn").addEventListener("click", function () {
            copyText(codes[cur].code, this);
        });
        show(0);
    })();
})();
