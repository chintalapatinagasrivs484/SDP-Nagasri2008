function showgreeting() {
    const answer = document.getElementById("Answer").value.trim().toLowerCase();
    const greeting = document.getElementById("greeting");

    if (answer === "article 32" || answer === "32" || answer === "Article 32") {
        greeting.textContent = "Correct! you nailed it.";
    } else {
        greeting.textContent = "Incorrect. Try again!";
    }
}