// SPA Page Navigation
function openPage(pageId) {
    document.querySelectorAll(".page").forEach(p => p.style.display = "none");
    document.getElementById(pageId).style.display = "block";

    if (pageId === "scores") updateScoreUI();
}

// Load initial page
openPage("home");

// SCORE SYSTEM
let ecoPoints = parseInt(localStorage.getItem("ecoPoints")) || 0;

// Complete a task
function completeTask(category, points) {
    ecoPoints += points;
    localStorage.setItem("ecoPoints", ecoPoints);

    alert(`+${points} Eco Points Earned! 🌱`);
}

// Update score UI
function updateScoreUI() {
    document.getElementById("totalPoints").innerText = ecoPoints;
}

// Reset scores
function resetScores() {
    if (confirm("Reset all scores?")) {
        ecoPoints = 0;
        localStorage.setItem("ecoPoints", 0);
        updateScoreUI();
    }
}
