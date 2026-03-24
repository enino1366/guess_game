function startGame() {
    let randomNumber = Math.floor(Math.random() * 10) + 1;
    let maxAttempts = 3;

    for (let i = 1; i <= maxAttempts; i++) {
        let input = prompt("Attempt " + i + ": Enter a number between 1 and 10");

        if (input === null) {
            alert("Game canceled.");
            return;
        }

        let guess = Number(input);

        if (isNaN(guess) || guess < 1 || guess > 10) {
            alert("Invalid input. Please enter a whole number between 1 and 10.");
        } else if (guess === randomNumber) {
            alert("Congratulations! You guessed the correct number: " + randomNumber);
            return;
        } else if (guess > randomNumber) {
            alert("Too high!");
        } else {
            alert("Too low!");
        }
    }

    alert("Game Over! The correct number was " + randomNumber);
}
