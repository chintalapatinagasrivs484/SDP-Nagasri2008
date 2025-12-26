function showgreeting() {
    const answer = document.getElementById("Answer").value.trim().toLowerCase();
    const greeting = document.getElementById("greeting");

    if (answer === "b. r. ambedkar" || answer === "br ambedkar" || answer === "dr. b. r. ambedkar") {
        greeting.textContent = "Correct! Dr. B. R. Ambedkar was the chairman of the drafting committee.";
    } else {
        greeting.textContent = "Incorrect. Try again!";
    }
}