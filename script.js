const equationPairs = [
    { id: 1, q: "x + 2 = 5", a: "x = 3" },
    { id: 2, q: "x - 4 = 6", a: "x = 10" },
    { id: 3, q: "3x = 12", a: "x = 4" },
    { id: 4, q: "x / 2 = 4", a: "x = 8" },
    { id: 5, q: "2x + 1 = 11", a: "x = 5" },
    { id: 6, q: "5x - 5 = 20", a: "x = 5" }
];

let cards = [];
let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let timerInterval;
let secondsElapsed = 0;
let gameStarted = false;

const grid = document.getElementById('cardGrid');
const movesDisplay = document.getElementById('movesCount');
const timerDisplay = document.getElementById('timerDisplay');
const modal = document.getElementById('resultModal');

function initGame() {
    // Generate card deck (duplicate pairs, one for Q, one for A)
    const deck = [];
    equationPairs.forEach(pair => {
        deck.push({ pairId: pair.id, type: 'q', text: pair.q });
        deck.push({ pairId: pair.id, type: 'a', text: pair.a });
    });

    // Shuffle deck
    shuffleArray(deck);

    // Render cards
    grid.innerHTML = '';
    deck.forEach((cardData, index) => {
        const cardElement = document.createElement('div');
        cardElement.classList.add('card');
        cardElement.dataset.pairId = cardData.pairId;
        cardElement.dataset.index = index;

        cardElement.innerHTML = `
            <div class="card-face card-front"></div>
            <div class="card-face card-back">${cardData.text}</div>
        `;

        cardElement.addEventListener('click', onCardClick);
        grid.appendChild(cardElement);
    });
}

function onCardClick(e) {
    const clickedCard = e.currentTarget;

    // Prevent clicking if already flipped, matched, or 2 cards already evaluating
    if (
        clickedCard.classList.contains('flipped') ||
        clickedCard.classList.contains('matched') ||
        flippedCards.length >= 2
    ) {
        return;
    }

    if (!gameStarted) {
        startGame();
    }

    // Flip card
    clickedCard.classList.add('flipped');
    flippedCards.push(clickedCard);

    if (flippedCards.length === 2) {
        moves++;
        movesDisplay.textContent = moves;
        checkForMatch();
    }
}

function checkForMatch() {
    const [card1, card2] = flippedCards;
    
    if (card1.dataset.pairId === card2.dataset.pairId) {
        // It's a match
        setTimeout(() => {
            card1.classList.add('matched');
            card2.classList.add('matched');
            flippedCards = [];
            matchedPairs++;
            
            if (matchedPairs === equationPairs.length) {
                endGame();
            }
        }, 500);
    } else {
        // Not a match, unflip
        setTimeout(() => {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            flippedCards = [];
        }, 1000);
    }
}

function startGame() {
    gameStarted = true;
    timerInterval = setInterval(() => {
        secondsElapsed++;
        timerDisplay.textContent = formatTime(secondsElapsed);
    }, 1000);
}

function endGame() {
    clearInterval(timerInterval);
    document.getElementById('finalMoves').textContent = moves;
    document.getElementById('finalTime').textContent = formatTime(secondsElapsed);
    setTimeout(() => {
        modal.classList.add('active');
    }, 500);
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function formatTime(seconds) {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
}

// Start on load
document.addEventListener('DOMContentLoaded', initGame);
