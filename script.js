'use strict';

const player0El = document.querySelector(`.player--0`);
const player1El = document.querySelector(`.player--1`);
const score0EL = document.getElementById('score--0');
const score1EL = document.getElementById('score--1');
const current0El = document.getElementById(`current--0`);
const current1El = document.getElementById(`current--1`);

const diceEL = document.querySelector('.dice');
const btnNew = document.querySelector('.btn--new');
const btnRoll = document.querySelector('.btn--roll');
const btnHold = document.querySelector('.btn--hold');

score0EL.textContent = 0;
score1EL.textContent = 0;
diceEL.classList.add('hidden');

const scores = [0, 0];
let currentScore = 0;
let activePlayer = 0;

const switchPlayer = function() {
    // switch player
    document.getElementById(`current--${activePlayer}`).textContent = 0;
    currentScore = 0;
    activePlayer = activePlayer === 0 ? 1 : 0;
    player0El.classList.toggle(`player--active`);
    player1El.classList.toggle(`player--active`);
};

btnRoll.addEventListener(`click`, function() {
    // 1. Generatng a random dice roll
    const dice = Math.trunc(Math.random() * 6) + 1;
    console.log(dice);

    // display dice
    diceEL.classList.remove(`hidden`);
    diceEL.src = `dice-${dice}.png`;

    // 3. Check for rolled
    if (dice !== 1) {
        currentScore += dice;
        document.getElementById(`current--${activePlayer}`).textContent =
            currentScore;
        // current0El.textContent = currentScore;
    } else {
        switchPlayer();
    }
});

btnHold.addEventListener(`click`, function() {
    scores[activePlayer] += currentScore;
    document.getElementById(`score--${activePlayer}`).textContent =
        scores[activePlayer];

    if (scores[activePlayer] >= 100) {
        // finish the game

        document
            .querySelector(`.player--${activePlayer}`)
            .classList.add(`player--winner`);

        document
            .querySelector(`.player--${activePlayer}`)
            .classList.add(`player--active`);
    } else {
        switchPlayer();
    }
});

// hero
//     container hero-container hero__container
//         hero-content
//             hero-groups hero-items
//                 hero-item//                 hero-item