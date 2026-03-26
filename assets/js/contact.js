const alertBox = document.getElementById("form-alert");
const alertMessage = alertBox.querySelector(".message");
const alertClose = alertBox.querySelector(".close");
const loader = document.getElementById("form-loader");

function showAlert(message, type = "success") {
  alertMessage.textContent = message;
  alertBox.className = `form-alert show ${type}`;

  const timeout = setTimeout(() => hideAlert(), 4000);

  alertClose.onclick = () => {
    clearTimeout(timeout);
    hideAlert();
  };
}

function hideAlert() {
  alertBox.classList.remove("show");
  setTimeout(() => {
    alertBox.className = "form-alert";
  }, 400);
}

document
  .getElementById("contact-form")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    loader.classList.remove("hidden");

    emailjs.sendForm("service_yb0ynqr", "template_163z27s", this).then(
      function () {
        loader.classList.add("hidden");
        showAlert("Your message has been sent successfully!", "success");
        document.getElementById("contact-form").reset();
      },
      function (error) {
        loader.classList.add("hidden");
        showAlert("Failed to send message. Try again.", "error");
        console.error(error);
      }
    );
  });
