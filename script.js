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
// init()

/**
 * function to display switch player based on their color
 */

const switchPlayer = function () {

    // get the current active player class
    document.getElementById(`current--${activePlayer}`).textContent = 0;

    // set the current score to zero to start counting again from 1
    currentScore = 0;

    //  switch to next player css class
    activePlayer = activePlayer === 0 ? 1 : 0;

    //  change the styling for the players
    player0E1.classList.toggle('player--active')
    player1E1.classList.toggle('player--active')

};


//  ROLLING THE DICE
btnRoll.addEventListener('click', function() {
    if (playing){

        diceE1.classList.remove('hidden');
        // generate a random dice roll
        const dice = Math.trunc(Math.random() * 6 + 1);

        // display dice
        diceE1.src = `dice-${dice}.png`

        //  assigning variable check to the sum of current score which was set to 0 initially to the the figure of dice rolls
        let check = currentScore + dice

        //  the conditional statement for checking if the currentScore named checked if over the winner target 

        if (check >= 20){

            // displays the check in the current player display
            document.getElementById(`current--${activePlayer}`).textContent = check;
            // ends the game
            playing = false
            // the check is added to the active player scores
            scores[activePlayer] += check;

            // displays the scores in the player display
            document.getElementById(`score--${activePlayer}`).textContent = scores[activePlayer]

            // hides the dice
            diceE1.classList.add('hidden');
            // adds the winner css
            document.querySelector(`.player--${activePlayer}`).classList.add('player--winner');

            // removes active player
            document.querySelector(`.player--${activePlayer}`).classList.remove('player--active')
        }
        // runs whenever the dice isnt 1 
        else if (dice != 1){
        // whenever the dice isnt 1 it adds the rolled dice number to the currentscore
            currentScore += dice;
            document.getElementById(`current--${activePlayer}`).textContent = currentScore;
         
        } 
        // switches whenever the dice is 1 to the next player
        else if(dice == 1){
            switchPlayer()
        } 
    } 
});

//  for new game
btnNew.addEventListener('click', init);


btnHold.addEventListener('click', ()=>{

    if (playing) {

        // add current score to active player's score
        scores[activePlayer] += currentScore;

        // display the active player's score
        document.getElementById(`score--${activePlayer}`).textContent = scores[activePlayer]

        // check if active player's total score is >= 100
        if (scores[activePlayer] >= 30){

            // end the game
            playing = false;
            diceE1.classList.add('hidden');

            document
            .querySelector(`.player--${activePlayer}`)
            .classList.add('player--winner');

            document
            .querySelector(`.player--${activePlayer}`)
            .classList.remove('player--active')
        }
        else{
            // switch to the next player
            switchPlayer()
        }


    }
});
