const word = ["F", "O", "X"];
const guessed = ["_", "_", "_"];
let money = 0;

while (guessed.includes("_")) { //Game loop, while there are still letters to guess...
  const guess = prompt("Guess a letter:\n" + guessed.join(" ") + `\nMoney: $${money}`); //Prompt user for a letter
  if (!guess) break; //Exit if user cancels

  let correct = false; //Flag to check if the guess was correct
  for (let i = 0; i < word.length; i++) { //Check if the guessed letter is in the word
    if (word[i] === guess.toUpperCase() && guessed[i] === "_") {
      guessed[i] = guess.toUpperCase(); //Update the guessed array with the correct letter
      correct = true; //Set correct flag to true
    }
  }

  if (correct) {
    money += 100;
    alert(`Correct! You guessed a letter.\n${guessed.join(" ")}\nMoney: $${money}`); 
  } else {
    money -= 50;
    alert(`Wrong guess! Try again.\n${guessed.join(" ")}\nMoney: $${money}`);
  }
}

if (!guessed.includes("_")) { //User has guessed all letters
  alert(`You won! The word was ${word.join("")}.\nFinal Money: $${money}`);
}