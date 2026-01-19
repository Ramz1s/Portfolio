function calculateResult() {
    const correctAnswers = {
        q1: "France",
        q2: "Hyper Text Markup Language",
        q3: "11",
        q4: "CSS",
        q5: "Pacifique",
        q6: "Windows",
        q7: "Mercure",
        q8: "Cristiano Ronaldo",
        q9: "JavaScript",
        q10: "Paris"
    };

    let score = 0;
    let total = Object.keys(correctAnswers).length;
    let answersHTML = "<h3>Réponses correctes :</h3><ul>";

    for (let question in correctAnswers) {
        const selected = document.querySelector(`input[name="${question}"]:checked`);
        const correct = correctAnswers[question];

        if (selected && selected.parentElement.textContent.trim() === correct) {
            score++;
        }

        answersHTML += `<li><strong>${question.toUpperCase()} :</strong> ${correct}</li>`;
    }

    answersHTML += "</ul>";

    const resultBox = document.getElementById("result");
    const answersBox = document.getElementById("answers");

    resultBox.style.display = "block";
    answersBox.style.display = "block";

    resultBox.innerHTML = `Votre score est : <strong>${score} / ${total}</strong>`;
    answersBox.innerHTML = answersHTML;
}
