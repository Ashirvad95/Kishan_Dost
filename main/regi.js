document.getElementById("registerForm").addEventListener("submit", function (e) {
    e.preventDefault(); // Prevent form submission

    // Simulate a successful registration
    document.getElementById("successPopup").style.display = "flex";
  });

  document.getElementById("closePopup").addEventListener("click", function () {
    // Redirect to welcome.html when the close button is clicked
    window.location.href = "/main/main.html";
  });