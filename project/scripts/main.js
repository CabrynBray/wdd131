
// Display a message to the visitor
function showMessage(message) {
    const messageElement = document.querySelector("#interest-message");
    messageElement.textContent = message;
}

// Update the message when someone selects their interest level
function updateInterestPrompt() {
    const interestLevel = document.querySelector("#interest-level").value;

    if (interestLevel === "Very interested") {
        showMessage("That's great! We would love to have you involved.");
    } else if (interestLevel === "Somewhat interested") {
        showMessage("Thank you! Every interested player helps us grow.");
    } else if (interestLevel === "New to squash") {
        showMessage("Welcome! We would love to introduce you to squash.");
    } else {
        showMessage("");
    }
}

// Handle the interest form submission
function handleInterestSubmit(event) {
    event.preventDefault();

    const name = document.querySelector("#interest-name").value.trim();
    const interestLevel = document.querySelector("#interest-level").value;

    if (name === "" || interestLevel === "") {
        showMessage("Please complete all required fields.");
        return;
    }

    showMessage("Thank you, " + name + "! Your interest has been recorded.");

    document.querySelector("#interest-form").reset();
}

// Connect the functions to the form
document.querySelector("#interest-level").addEventListener("change", updateInterestPrompt);

document.querySelector("#interest-form").addEventListener("submit", handleInterestSubmit);

// Display the last modified date of the webpage
function displayLastModified() {
    const lastModified = document.querySelector("#last-modified");

    const modifiedDate = new Date(document.lastModified);

    lastModified.textContent = "Last Modified: " +
        modifiedDate.toLocaleDateString();
}

// Run the function when the page loads
displayLastModified();