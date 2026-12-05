
// INTEREST FORM
const interestForm = document.querySelector("#interest-form");

if (interestForm) {
    interestForm.addEventListener("submit", function (event) {
        event.preventDefault();

        document.querySelector("#interest-message").textContent =
            "Thank you for your interest in bringing squash to Fort Worth!";

        interestForm.reset();
    });
}

// SPONSOR FORM
const sponsorForm = document.querySelector("#sponsor-form");

if (sponsorForm) {
    sponsorForm.addEventListener("submit", function (event) {
        event.preventDefault();

        document.querySelector("#sponsor-message-result").textContent =
            "Thank you for wanting to support Fort Worth Squash!";

        sponsorForm.reset();
    });
}
