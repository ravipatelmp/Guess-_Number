// Generate random number between 1 and 100
let randomNum = Math.floor(Math.random() * 100) + 1;

// Select DOM elements
const submit = document.querySelector('#submit');
const userInput = document.querySelector('#guessField');
const guesses = document.querySelector('.guesses');
const lastResult = document.querySelector('.lastResult');
const lowHigh = document.querySelector('.LowHig');
const resultsDiv = document.querySelector('.results');

// Create restart element
const p = document.createElement('p');

// Game variables
let prevGuess = [];
let numGuess = 1;
let playGame = true;

// Start game
if (playGame) {
    submit.addEventListener('click', function (e) {
        e.preventDefault();

        const guess = parseInt(userInput.value);
        validateGuess(guess);
    });
}

// Validate user guess
function validateGuess(guess) {

    if (isNaN(guess)) {
        alert('Please enter a valid number');

    } else if (guess < 1) {
        alert('Please enter a number greater than 1');

    } else if (guess > 100) {
        alert('Please enter a number less than or equal to 100');

    } else {

        prevGuess.push(guess);

        if (numGuess > 10) {
            displayGuess(guess);
            displayMessage(`Game Over. Random number was ${randomNum}`);
            endGame();

        } else {
            displayGuess(guess);
            checkGuess(guess);
        }
    }
}

// Check guess with random number
function checkGuess(guess) {

    if (guess === randomNum) {
        displayMessage(`🎉 You guessed it right! Number was ${randomNum}`);
        endGame();

    } else if (guess < randomNum) {
        displayMessage('📉 Your guess is TOO LOW');

    } else {
        displayMessage('📈 Your guess is TOO HIGH');
    }
}

// Display previous guesses
function displayGuess(guess) {

    userInput.value = '';
    guesses.textContent += guess + ' ';
    numGuess++;

    lastResult.textContent = `${11 - numGuess}`;
}

// Display hint message
function displayMessage(message) {
    lowHigh.textContent = message;
}

// End game
function endGame() {

    userInput.value = '';
    userInput.setAttribute('disabled', '');

    p.innerHTML = `<h2 id="newGame" style="cursor:pointer; color:blue;">Start New Game</h2>`;
    resultsDiv.appendChild(p);

    playGame = false;
    newGame();
}

// Restart game
function newGame() {

    const newGameButton = document.querySelector('#newGame');

    newGameButton.addEventListener('click', function () {

        randomNum = Math.floor(Math.random() * 100) + 1;

        prevGuess = [];
        numGuess = 1;

        guesses.textContent = '';
        lastResult.textContent = '10';

        userInput.removeAttribute('disabled');
        resultsDiv.removeChild(p);

        lowHigh.textContent = '';

        playGame = true;
    });
}