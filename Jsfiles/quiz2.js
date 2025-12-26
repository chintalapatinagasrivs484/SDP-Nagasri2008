function showgreeting() {
    const answer = document.getElementById("Emotion").value.trim().toLowerCase();
    const greeting = document.getElementById("greeting");

    if (answer === "november 26" || answer === "nov 26" || answer === "26 november") {
        greeting.textContent = "Correct! your storm";
    } else {
        greeting.textContent = "Incorrect. Try again!";
    }
}