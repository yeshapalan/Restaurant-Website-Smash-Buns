document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contact-form");
  const emailInput = document.getElementById("email");

  form.addEventListener("submit", function (e) {
    const email = emailInput.value;
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (!email.match(emailPattern)) {
      e.preventDefault();
      alert("Please enter a valid email address.");
    }
  });
});
