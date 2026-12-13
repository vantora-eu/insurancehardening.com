(function () {
  var form = document.getElementById("assessment-form");
  var status = document.getElementById("form-status");
  if (!form) return;

  var TO = "hello@insurancehardening.com";

  function lines(data) {
    var rows = [
      ["Name", data.get("name")],
      ["Company", data.get("company")],
      ["Work email", data.get("email")],
      ["Employees", data.get("size")],
      ["Microsoft 365", data.get("m365")],
      ["Insurer asks for", data.get("message")]
    ];
    return rows
      .filter(function (row) {
        return row[1] && String(row[1]).trim() !== "";
      })
      .map(function (row) {
        return row[0] + ": " + String(row[1]).trim();
      })
      .join("\n");
  }

  function setStatus(message, isError) {
    if (!status) return;
    status.textContent = message;
    status.classList.toggle("error", Boolean(isError));
  }

  function labelFor(field) {
    var input = field.querySelector("input, select, textarea");
    var label = field.querySelector("label, legend");
    var text = label ? label.textContent : "this field";
    return { input: input, text: text.replace("(optional)", "").trim() };
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!form.checkValidity()) {
      var fields = form.querySelectorAll(".field");
      for (var i = 0; i < fields.length; i++) {
        var info = labelFor(fields[i]);
        if (info.input && !info.input.checkValidity()) {
          info.input.focus();
          setStatus("Please complete “" + info.text + "”.", true);
          return;
        }
      }
    }

    var data = new FormData(form);
    var company = (data.get("company") || "").toString().trim();
    var subject = "Cyber Insurance Readiness Assessment" + (company ? " — " + company : "");
    var body =
      "Hello Insurance Hardening,\n\n" +
      "I would like to request the fixed-price readiness assessment.\n\n" +
      lines(data) +
      "\n\nThank you.";

    var href =
      "mailto:" +
      TO +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body);

    window.location.href = href;
    setStatus("Your email app is opening with the details filled in. Nothing is sent until you press send.", false);
  });
})();
