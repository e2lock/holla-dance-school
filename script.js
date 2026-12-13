(function () {
  var form = document.getElementById("trial-form");
  var success = document.getElementById("form-success");
  var again = document.getElementById("form-again");
  var waAfter = document.getElementById("wa-after");

  // #region agent log
  function dbgMeasure(el, label, hypothesisId) {
    if (!el) return;
    var cs = getComputedStyle(el);
    var r = el.getBoundingClientRect();
    var range = document.createRange();
    range.selectNodeContents(el);
    var tr = range.getBoundingClientRect();
    var top = Math.round(tr.top - r.top);
    var bottom = Math.round(r.bottom - tr.bottom);
    var left = Math.round(tr.left - r.left);
    var right = Math.round(r.right - tr.right);
    fetch("http://127.0.0.1:7587/ingest/2303d327-9ae4-4b4d-bf58-b12942657f72", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Debug-Session-Id": "e68f2c",
      },
      body: JSON.stringify({
        sessionId: "e68f2c",
        runId: "post-fix",
        hypothesisId: hypothesisId,
        location: "script.js:btn-measure",
        message: label,
        data: {
          tag: el.tagName,
          className: el.className,
          display: cs.display,
          alignItems: cs.alignItems,
          justifyContent: cs.justifyContent,
          height: Math.round(r.height),
          width: Math.round(r.width),
          textTopOffset: top,
          textBottomGap: bottom,
          textLeftOffset: left,
          textRightGap: right,
          verticalCentered: Math.abs(top - bottom) <= 2,
          horizontalCentered: Math.abs(left - right) <= 2,
          viewportW: window.innerWidth,
        },
        timestamp: Date.now(),
      }),
    }).catch(function () {});
  }

  function dbgButtons() {
    dbgMeasure(
      document.querySelector(".hero-actions .btn:not(.btn-ghost)"),
      "hero primary btn",
      "A"
    );
    dbgMeasure(
      document.querySelector(".hero-actions .btn-ghost"),
      "hero ghost btn",
      "A"
    );
    dbgMeasure(document.querySelector(".header-cta"), "header cta", "A");
    dbgMeasure(
      document.querySelector("#trial-form .btn"),
      "form submit btn",
      "C"
    );
    dbgMeasure(
      document.querySelector(".messengers a"),
      "contacts messenger link",
      "D"
    );
    var actions = document.querySelector(".hero-actions");
    if (actions) {
      var ar = actions.getBoundingClientRect();
      var parent = actions.parentElement.getBoundingClientRect();
      fetch("http://127.0.0.1:7587/ingest/2303d327-9ae4-4b4d-bf58-b12942657f72", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Debug-Session-Id": "e68f2c",
        },
        body: JSON.stringify({
          sessionId: "e68f2c",
          runId: "post-fix",
          hypothesisId: "B",
          location: "script.js:hero-actions-pos",
          message: "hero actions group vs column",
          data: {
            actionsLeftInParent: Math.round(ar.left - parent.left),
            actionsRightGap: Math.round(parent.right - ar.right),
            justifyContent: getComputedStyle(actions).justifyContent,
            viewportW: window.innerWidth,
          },
          timestamp: Date.now(),
        }),
      }).catch(function () {});
    }
  }

  window.addEventListener("load", dbgButtons);
  window.addEventListener("resize", dbgButtons);
  // #endregion

  function buildWhatsAppLink(name, phone, direction) {
    var text =
      "Здравствуйте! Хочу записаться на пробное в Holla Dance School.\n" +
      "Имя: " + name + "\n" +
      "Телефон: " + phone + "\n" +
      "Направление: " + direction;
    return "https://wa.me/79006652143?text=" + encodeURIComponent(text);
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var data = new FormData(form);
    var name = String(data.get("name") || "").trim();
    var phone = String(data.get("phone") || "").trim();
    var direction = String(data.get("direction") || "").trim();
    waAfter.href = buildWhatsAppLink(name, phone, direction);
    form.hidden = true;
    success.hidden = false;
  });

  again.addEventListener("click", function () {
    form.reset();
    success.hidden = true;
    form.hidden = false;
    form.querySelector("input").focus();
  });
})();
