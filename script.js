(function () {
  var form = document.getElementById("trial-form");
  var success = document.getElementById("form-success");
  var again = document.getElementById("form-again");
  var waAfter = document.getElementById("wa-after");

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
