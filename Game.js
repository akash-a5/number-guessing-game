// Unique Number Guessing Game - Web Version
let maxNumber = 10;
let randomNumber;
let attempts = 0;

document.addEventListener('DOMContentLoaded', function() {
    const startBtn = document.getElementById('start-game');
    const guessBtn = document.getElementById('guess-btn');
    const quitBtn = document.getElementById('quit-btn');
    const playAgainBtn = document.getElementById('play-again');
    const maxInput = document.getElementById('max-number');
    const guessInput = document.getElementById('guess-input');
    const hintDisplay = document.getElementById('hint-display');
    const attemptsCount = document.getElementById('attempts-count');
    const resultMessage = document.getElementById('result-message');
    const setupSection = document.querySelector('.setup-section');
    const gameSection = document.getElementById('game-section');
    const resultSection = document.getElementById('result-section');

    startBtn.addEventListener('click', startGame);
    guessBtn.addEventListener('click', makeGuess);
    quitBtn.addEventListener('click', quitGame);
    playAgainBtn.addEventListener('click', playAgain);

    function startGame() {
        maxNumber = parseInt(maxInput.value) || 10;
        randomNumber = Math.floor(Math.random() * maxNumber) + 1;
        attempts = 0;
        
        setupSection.style.display = 'none';
        gameSection.style.display = 'block';
        resultSection.style.display = 'none';
        
        hintDisplay.textContent = `I'm thinking of a number between 1 and ${maxNumber}. Can you guess it?`;
        attemptsCount.textContent = attempts;
        guessInput.value = '';
        guessInput.focus();
    }

    function makeGuess() {
        const guess = parseInt(guessInput.value);
        
        if (isNaN(guess) || guess < 1 || guess > maxNumber) {
            hintDisplay.textContent = `Please enter a number between 1 and ${maxNumber}!`;
            return;
        }
        
        attempts++;
        attemptsCount.textContent = attempts;
        
        if (guess === randomNumber) {
            showResult(`🎉 Congratulations! You guessed it in ${attempts} attempts! The number was ${randomNumber}.`, true);
        } else if (guess < randomNumber) {
            hintDisplay.textContent = `📉 Too low! Try a higher number.`;
            animateHint();
        } else {
            hintDisplay.textContent = `📈 Too high! Try a lower number.`;
            animateHint();
        }
        
        guessInput.value = '';
        guessInput.focus();
    }

    function quitGame() {
        showResult(`😔 Game quit. The number was ${randomNumber}. Better luck next time!`, false);
    }

    function showResult(message, isWin) {
        resultMessage.textContent = message;
        resultMessage.style.color = isWin ? '#4CAF50' : '#f44336';
        gameSection.style.display = 'none';
        resultSection.style.display = 'block';
    }

    function playAgain() {
        setupSection.style.display = 'block';
        resultSection.style.display = 'none';
        maxInput.focus();
    }

    function animateHint() {
        hintDisplay.style.animation = 'none';
        setTimeout(() => {
            hintDisplay.style.animation = 'slideIn 0.5s ease-out';
        }, 10);
    }

    // Allow Enter key to submit guess
    guessInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            makeGuess();
        }
    });
});