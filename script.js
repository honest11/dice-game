'use strict';

// select all needed elements
// select the players
const player0E1 = document.querySelector(".player--0");
const player1E1 = document.querySelector(".player--1");

// select the scores
const score0E1 = document.querySelector("#score--0");
const score1E1 = document.querySelector("#score--1");

// select the current players
const current0E1 = document.querySelector("#current--0");
const current1E1 = document.querySelector("#current--1");

// select the dice
const diceE1 = document.querySelector(".dice");

// select the buttons (New Game, Hold, and Roll Dice)
const btnNew = document.querySelector(".btn--new");
const btnRoll = document.querySelector(".btn--roll");
const btnHold = document.querySelector(".btn--hold");

// create the dynamic variables (variables that changes)
let scores, currentScore, activePlayer, playing;


// starting conditions

const init = function () {
    scores = [0, 0]; // set total scores of both player to zero
    currentScore = 0;  // set current scores of both player current playing to zero
    activePlayer = 0; // set active player to zero
    playing = true;   // set a player that is currently playing

    score0E1.textContent = 0; // display the starting score
    score1E1.textContent = 0; // display the starting score
    current0E1.textContent = 0; // display the starting score of player 1
    current1E1.textContent = 0;  // display the starting score of player 2

    diceE1.classList.add("hidden"); // hides the dice at the start of the game
    player0E1.classList.remove("player--winner"); // remove player 1 as the winner
    player1E1.classList.remove("player--winner"); // remove player 2 as the winner
    player0E1.classList.add("player--active"); // make player 1 as the first player to play
    player1E1.classList.remove("player--active"); // remove player 1 as the first player to start
}
init()