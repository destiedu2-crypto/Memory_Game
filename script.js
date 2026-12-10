const gameBoard = document.getElementById("board");
const movesDisplay = document.getElementById("moves");
const timerDisplay = document.getElementById("timer");
const restartButton = document.getElementById("restart");

const originalEmojis = [
    "🐰", "🍓", "🎀", "🐱", "🍰", "🌸",
    "🐰", "🍓", "🎀", "🐱", "🍰", "🌸"
];

let flippedCards = [];
let lockBoard = false;
let moves = 0;
let matchedPairs = 0;
let seconds = 0;
let timerInterval = null;
let timerStarted = false;


// Create and shuffle cards
function createCards() {
    gameBoard.innerHTML = "";

    const shuffledEmojis = [...originalEmojis]
        .sort(() => Math.random() - 0.5);

    shuffledEmojis.forEach((emoji) => {
        const card = document.createElement("div");

        card.classList.add("card");
        card.dataset.emoji = emoji;
        card.textContent = "♡";

        gameBoard.appendChild(card);
    });
}

// Start timer
function startTimer() {
    if (timerStarted) return;

    timerStarted = true;

    timerInterval = setInterval(() => {
        seconds++;

        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;

        timerDisplay.textContent =
            String(minutes).padStart(2, "0") + ":" +
            String(remainingSeconds).padStart(2, "0");

    }, 1000);
}

// Card clicks
gameBoard.addEventListener("click", (event) => {
    const card = event.target.closest(".card");

    if (!card || lockBoard) return;
    if (card.classList.contains("flipped")) return;
    if (card.classList.contains("matched")) return;

    startTimer();

    card.classList.add("flipped");
    card.textContent = card.dataset.emoji;

    flippedCards.push(card);

    if (flippedCards.length === 2) {
        moves++;

        movesDisplay.textContent = moves;

        checkMatch();
    }
});

// Check matching
function checkMatch() {
    const [firstCard, secondCard] = flippedCards;

    if (firstCard.dataset.emoji === secondCard.dataset.emoji) {

        firstCard.classList.add("matched");
        secondCard.classList.add("matched");

        matchedPairs++;

        flippedCards = [];

        if (matchedPairs === 6) {
            clearInterval(timerInterval);
            let name=prompt("what your name");
            alert("i know♡♡♡"
                +name +", and you  won! 🎉");
        }

    } else {
        lockBoard = true;

        setTimeout(() => {
            firstCard.classList.remove("flipped");
            secondCard.classList.remove("flipped");

            firstCard.textContent = "♡";
            secondCard.textContent = "♡";

            flippedCards = [];
            lockBoard = false;

        }, 800);
    }
}

// Reset game
function resetGame() {
    clearInterval(timerInterval);

    flippedCards = [];
    lockBoard = false;
    moves = 0;
    matchedPairs = 0;
    seconds = 0;
    timerStarted = false;

    movesDisplay.textContent = "0";
    timerDisplay.textContent = "00:00";

    createCards();
}

// Restart button
restartButton.addEventListener("click", resetGame);

// Initial game
createCards();