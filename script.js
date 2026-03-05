document.getElementById("registrationForm").addEventListener("submit", function(event) {
    event.preventDefault();

    document.getElementById("successMessage").innerText =
        "Registration Successful! Thank you for registering.";

    this.reset();
});