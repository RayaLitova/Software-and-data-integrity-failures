(function () {
    "use strict";
    var $ = App.$,
        $$ = App.$$;

    (function () {
        var Q = [
            {
                q: "В коя година и под какъв номер е въведена категорията Software and Data Integrity Failures в OWASP Top 10?",
                o: ["2017, A06", "2013, A08", "2021, A03", "2021, A08"],
                a: 3,
                e: "Нова категория през 2021 г., номер A08 [1].",
            },
            {
                q: "Кой от изброените е пример за CWE-502?",
                o: [
                    "Липсва подпис на фърмуера",
                    "Бисквитка без валидиране",
                    "Десериализиране на недоверени данни",
                    "Скрипт от CDN без хеш",
                ],
                a: 2,
                e: "CWE-502 е Deserialization of Untrusted Data [2].",
            },
            {
                q: "Каква е причината за откриването на компрометирането на Codecov Bash Uploader?",
                o: [
                    "Антивирусна програма",
                    "Съобщение на нападателя",
                    "Мониторинг на Codecov",
                    "Клиент, сравнил хеша на скрипта",
                ],
                a: 3,
                e: "Клиент забелязва разминаване в SHA256 [9].",
            },
            {
                q: "Какъв е векторът на атаката при SolarWinds?",
                o: [
                    "SQL инжекция в уеб приложение",
                    "Фишинг към администратори",
                    "Среда за изграждане на производителя",
                    "Стара версия на библиотека",
                ],
                a: 2,
                e: "Векторът е средата за изграждане [6].",
            },
            {
                q: "Какво прави атрибутът integrity на елемента script?",
                o: [
                    "Криптира скрипта",
                    "Указва хеш, с който браузърът сверява файла",
                    "Задава срок на кеширане",
                    "Блокира всички външни скриптове",
                ],
                a: 1,
                e: "Браузърът сравнява хеша с изтегления файл и отказва изпълнение при разлика [15].",
            },
            {
                q: "Защо е за предпочитане закачане на GitHub Action към SHA на къмит, вместо към таг?",
                o: [
                    "Тагът е по-бавен",
                    "SHA е по-кратък",
                    "Тагът не се поддържа",
                    "Тагът може да бъде преместен към друг код",
                ],
                a: 3,
                e: "SHA осигурява неизменност на ползваната версия [21].",
            },
        ];
        var form = $("#quiz"),
            score = $("#quizScore");
        Q.forEach(function (x, i) {
            var fs = document.createElement("fieldset"),
                lg = document.createElement("legend");
            lg.textContent = i + 1 + ". " + x.q;
            fs.appendChild(lg);
            x.o.forEach(function (t, j) {
                var lb = document.createElement("label");
                lb.className = "opt";
                var r = document.createElement("input");
                r.type = "radio";
                r.name = "q" + i;
                r.value = j;
                r.id = "q" + i + "_" + j;
                var s = document.createElement("span");
                s.textContent = t;
                lb.appendChild(r);
                lb.appendChild(s);
                fs.appendChild(lb);
            });
            var fb = document.createElement("div");
            fb.id = "fb" + i;
            fb.setAttribute("aria-live", "polite");
            fs.appendChild(fb);
            form.appendChild(fs);
        });
        form.addEventListener("submit", function (e) {
            e.preventDefault();
        });
        $("#quizCheck").addEventListener("click", function () {
            var n = 0,
                done = 0;
            Q.forEach(function (x, i) {
                var sel = form.querySelector("input[name=q" + i + "]:checked"),
                    fb = $("#fb" + i);
                fb.className = "fb";
                if (!sel) {
                    fb.textContent = "";
                    fb.className = "";
                    return;
                }
                done++;
                var ok = Number(sel.value) === x.a;
                if (ok) n++;
                fb.className = "fb " + (ok ? "ok" : "bad");
                fb.textContent =
                    (ok
                        ? "Вярно. "
                        : "Грешно. Верният отговор: " + x.o[x.a] + ". ") + x.e;
                window.linkCites && window.linkCites(fb);
            });
            score.textContent =
                done < Q.length
                    ? "Отговорени: " +
                      done +
                      " от " +
                      Q.length +
                      ". Верни: " +
                      n +
                      "."
                    : "Резултат: " + n + " от " + Q.length;
        });
        $("#quizReset").addEventListener("click", function () {
            form.reset();
            $$("[id^=fb]", form).forEach(function (f) {
                f.textContent = "";
                f.className = "";
            });
            score.textContent = "";
        });
    })();
})();
