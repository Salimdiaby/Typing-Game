// inside script.js

// List of quotes for the typing game
const quotes = [
  "When you have eliminated the impossible, whatever remains, however improbable, must be the truth.",
  "The game is afoot.",
  "You see, but you do not observe.",
  "It is a capital mistake to theorize before one has data.",
  "The world is full of obvious things which nobody by any chance ever observes."
];

// Array for storing the words of the current challenge
let words = [];
// Stores the index of the word the player is currently typing
let wordIndex = 0;
// Default value for startTime (will be set on start)
let startTime = 0;

// Grab UI items
const quoteElement = document.getElementById("quote");
const messageElement = document.getElementById("message");
const typedValueElement = document.getElementById("typed-value");

// Start button click handler
document.getElementById("start").addEventListener("click", function () {
  // Get a random quote
  const quoteIndex = Math.floor(Math.random() * quotes.length);
  const quote = quotes[quoteIndex];

  // Split the quote into words
  words = quote.split(" ");
  wordIndex = 0;

  // Create an array of span elements for each word
  const spanWords = words.map(function (word) {
    return `<span>${word} </span>`;
  });

  // Display the quote
  quoteElement.innerHTML = spanWords.join("");
  quoteElement.children[0].className = "highlight";
  messageElement.innerText = "";

  // Prepare the input box
  typedValueElement.value = "";
  typedValueElement.focus();

  // Start the timer
  startTime = new Date().getTime();
});

// Typing event handler
typedValueElement.addEventListener("input", () => {
  // Get the current word
  const currentWord = words[wordIndex];
  const typedValue = typedValueElement.value;

  // If the full sentence is complete
  if (typedValue === currentWord && wordIndex === words.length - 1) {
    const elapsedTime = new Date().getTime() - startTime;
    const message = `🎉 CONGRATULATIONS! You finished in ${(elapsedTime / 1000).toFixed(2)} seconds.`;
    messageElement.innerText = message;
  }
  // If the word is finished and space pressed
  else if (typedValue.endsWith(" ") && typedValue.trim() === currentWord) {
    typedValueElement.value = "";
    wordIndex++;
    // Reset classes
    for (const wordElement of quoteElement.children) {
      wordElement.className = "";
    }
    // Highlight the next word
    quoteElement.children[wordIndex].className = "highlight";
  }
  // If typing correctly so far
  else if (currentWord.startsWith(typedValue)) {
    typedValueElement.className = "";
  }
  // If there's an error
  else {
    typedValueElement.className = "error";
  }
});
