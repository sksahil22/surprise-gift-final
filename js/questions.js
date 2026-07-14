let wrongAttempts = 0;

function checkAnswer() {

    const answer = document
        .getElementById("answer")
        .value
        .trim()
        .toLowerCase();

    const message = document.getElementById("message");

    if (answer === "pinky") {

        wrongAttempts = 0;
        message.innerHTML = "";

        startMemoryGame();

    } else {

        wrongAttempts++;

        if (wrongAttempts === 1) {

            message.innerHTML = `
                ❌ Wrong answer!<br><br>
                💡 Hint #1<br>
                Just look at the mirror...<br>
                You might find the answer there. ❤️
            `;

        } else if (wrongAttempts === 2) {

            message.innerHTML = `
                ❌ Still not right!<br><br>
                💡 Final Hint<br>
                The answer starts with <b>P</b> and has <b>5 letters</b>. ❤️
            `;

        } else {

            message.innerHTML = `
                ❌ Wrong answer! Try again ❤️
            `;

        }

    }

}