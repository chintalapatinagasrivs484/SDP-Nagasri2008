function showgreeting() {
    const answer = document.getElementById("Emotion").value.trim().toLowerCase();
    const greeting = document.getElementById("greeting");

    if (answer === "amendement 61" || answer === "61" || answer === "61 amendement") {
        greeting.textContent = "Correct! you nailed it";
    } else {
        greeting.textContent = "Incorrect. Try again!";
    
    }
}