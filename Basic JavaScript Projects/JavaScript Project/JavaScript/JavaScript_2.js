var contactForm = document.getElementById("contact-form");
var formMessage = document.getElementById("form-message");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    var firstName = document.getElementById("fname").value.trim();
    formMessage.textContent = "Thanks, " + firstName + "! Your details have been submitted.";
    contactForm.classList.add("is-submitted");
});
