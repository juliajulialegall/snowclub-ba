// Contact form validation
const form = document.getElementById("clubForm");

if (form) {
  form.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!form.checkValidity()) {
      event.stopPropagation();
    } else {
      document.getElementById("formMessage").textContent = "Thank you! Your message has been received.";
    }

    form.classList.add("was-validated");
  });
}