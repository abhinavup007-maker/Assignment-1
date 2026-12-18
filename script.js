$(document).ready(function () {
  $("#registrationForm").on("submit", function (event) {
    event.preventDefault();

    const form = this;

    // Use the browser's built-in validation before showing the result.
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const fields = [
      ["Full Name", $("#fullName").val().trim()],
      ["Email Address", $("#email").val().trim()],
      ["Phone Number", $("#phone").val().trim()],
      ["Gender", $("#gender").val()],
      ["Course", $("#course").val()],
      ["Address", $("#address").val().trim()]
    ];

    // Build the submitted-details section safely using textContent.
    const detailsList = document.getElementById("detailsList");
    detailsList.replaceChildren();

    fields.forEach(function (field) {
      const row = document.createElement("div");
      row.className = "detail-row";

      const label = document.createElement("dt");
      label.textContent = field[0];

      const value = document.createElement("dd");
      value.textContent = field[1];

      row.appendChild(label);
      row.appendChild(value);
      detailsList.appendChild(row);
    });

    $("#formSection").prop("hidden", true);
    $("#resultSection").prop("hidden", false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  $("#editButton").on("click", function () {
    $("#resultSection").prop("hidden", true);
    $("#formSection").prop("hidden", false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  $("#printButton").on("click", function () {
    window.print();
  });
});
