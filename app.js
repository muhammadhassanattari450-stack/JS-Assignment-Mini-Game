let secretNumber = Math.floor(Math.random() * 10) + 1;

let attempts = 0;
let maxAttempts = 3;

while (attempts < maxAttempts) {
  let guess = prompt("Guess the number (1 to 10):");

  if (guess === null) {
    alert("Game cancelled");
    break;
  }

  guess = Number(guess);
  attempts++;

  if (guess === secretNumber) {
    alert("🎉 Correct! You guessed the number in " + attempts + " attempts.");
    break;
  } else {
    alert("❌ Wrong guess! Attempts left: " + (maxAttempts - attempts));
  }

  if (attempts === maxAttempts) {
    alert("😢 Game Over! The correct number was " + secretNumber);
  }
}
