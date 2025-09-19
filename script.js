
let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

const userInput = document.getElementById("userGuess");
const message = document.getElementById("message");
const attemptsDisplay = document.getElementById("attempts");
const guessBtn = document.getElementById("guessBtn");
const resetBtn = document.getElementById("resetBtn");

function checkGuess() {
  const userGuess = Number(userInput.value);

  if (!userGuess || userGuess < 1 || userGuess > 100) {
    message.textContent = "⚠️ Enter a number between 1 and 100!";
    message.style.color = "orange";
    return;
  }

  attempts++;
  attemptsDisplay.textContent = `Attempts: ${attempts}`;

  if (userGuess === randomNumber) {
    message.textContent = `🎉 Correct! You guessed in ${attempts} attempts.`;
    message.style.color = "green";
    guessBtn.disabled = true; // stop game until reset
  } else if (userGuess > randomNumber) {
    message.textContent = "📉 Too High! Try again.";
    message.style.color = "red";
  } else {
    message.textContent = "📈 Too Low! Try again.";
    message.style.color = "blue";
  }

  userInput.value = ""; // clear input after guess
}

// function checkGuess(){
//     const userGuess = Number(userInput.value)
//     if(!userGuess || userGuess < 1 || userGuess>100){
//         message.textContent = "enter number";
//         message.style.color = "orange";
//         return
//     }

//     attempts++;
//     attemptsDisplay = `attempts: ${attempts}`

//    if (userGuess === randomNumber) {
//     message.textContent = `🎉 Correct! You guessed in ${attempts} attempts.`;
//     message.style.color = "green";
//     guessBtn.disabled = true; // stop game until reset
//   } else if (userGuess > randomNumber) {
//     message.textContent = "📉 Too High! Try again.";
//     message.style.color = "red";
//   } else {
//     message.textContent = "📈 Too Low! Try again.";
//     message.style.color = "blue";
//   }

//   userInput.value="";
// }

function resetGame() {
  randomNumber = Math.floor(Math.random() * 100) + 1;
  attempts = 0;
  attemptsDisplay.textContent = `Attempts: 0`;
  message.textContent = "🔄 Game has been reset!";
  message.style.color = "black";
  guessBtn.disabled = false;
  userInput.value = "";
}

guessBtn.addEventListener("click", checkGuess);
resetBtn.addEventListener("click", resetGame);
