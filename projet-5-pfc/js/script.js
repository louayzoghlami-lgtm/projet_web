
const hChoiceButtons = document.querySelectorAll(".choice-button");
const ePlayerScoreDisplay = document.getElementById("e-player-score");
const bComputerScoreDisplay = document.getElementById("b-computer-score");
const cGameMessage = document.getElementById("c-game-message");
const gResultDetail = document.getElementById("g-result-detail");
const dPlayerChoiceDisplay = document.getElementById("d-player-choice");
const aComputerChoiceDisplay = document.getElementById("a-computer-choice");
const fResetButton = document.getElementById("f-reset-button");
const zChoices = {
  rock: "✊",
  paper: "✋",
  scissors: "✌️"
};

let playerScore = 0;
let computerScore = 0;

function aCapitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

function bGetComputerChoice() {
  const possibleChoices = Object.keys(zChoices);
  const randomIndex = Math.floor(Math.random() * possibleChoices.length);
  return possibleChoices[randomIndex];
}

function cGetWinner(player, computer) {
  if (player === computer) {
    return "draw";
  }

  if (
    (player === "rock" && computer === "scissors") ||
    (player === "paper" && computer === "rock") ||
    (player === "scissors" && computer === "paper")
  ) {
    return "player";
  }

  return "computer";
}

function dPlayRound(playerChoice) {
  const computerChoice = bGetComputerChoice();
  const winner = cGetWinner(playerChoice, computerChoice);

  fShowChoices(playerChoice, computerChoice);
  gShowResult(winner, playerChoice, computerChoice);
}

function eResetGame() {
  playerScore = 0;
  computerScore = 0;

  cGameMessage.textContent = "LET'S PLAY!";
  gResultDetail.textContent = "Choose rock, paper or scissors to start.";
  dPlayerChoiceDisplay.textContent = "YOUR CHOICE: —";
  aComputerChoiceDisplay.textContent = "COMPUTER: —";

  hUpdateScores();
}

function fShowChoices(player, computer) {
  dPlayerChoiceDisplay.textContent = "YOUR CHOICE: " + zChoices[player] + " " + player.toUpperCase();
  aComputerChoiceDisplay.textContent = "COMPUTER: " + zChoices[computer] + " " + computer.toUpperCase();
}

function gShowResult(winner, player, computer) {
  if (winner === "player") {
    playerScore++;
    cGameMessage.textContent = "YOU WIN! 🎉";
    gResultDetail.textContent = aCapitalize(player) + " beats " + aCapitalize(computer) + ".";
  } else if (winner === "computer") {
    computerScore++;
    cGameMessage.textContent = "COMPUTER WINS!";
    gResultDetail.textContent = aCapitalize(computer) + " beats " + aCapitalize(player) + ".";
  } else {
    cGameMessage.textContent = "IT'S A DRAW!";
    gResultDetail.textContent = "You both chose " + player + ". Try again!";
  }

  hUpdateScores();
}

function hUpdateScores() {
  ePlayerScoreDisplay.textContent = String(playerScore).padStart(2, "0");
  bComputerScoreDisplay.textContent = String(computerScore).padStart(2, "0");
}

hChoiceButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    dPlayRound(button.dataset.choice);
  });
});

fResetButton.addEventListener("click", eResetGame);

hUpdateScores();
