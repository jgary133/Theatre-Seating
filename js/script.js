//Main game

//Player selection
const playerCountButtons =
document.querySelectorAll(".player-count-options button");

let selectedPlayerCount = 2;

playerCountButtons.forEach(button => {
    button.addEventListener("click", () => {
       selectedPlayerCount =
    Number(button.dataset.players);

            playerCountButtons.forEach(button =>
        {
            button.classList.remove("selected");
        });
        button.classList.add("selected");
    });
});

//Start game

const startButton =
document.querySelector(".start-button");
const setupScreen =
document.querySelector(".setup-screen");
const gameScreen =
document.querySelector(".game-screen");
const gameTitle =
document.querySelector("#game-title");

startButton.addEventListener("click", () => {
    setupScreen.hidden = true;
    gameScreen.hidden = false;

    gameTitle.textContent = `Game for
    ${selectedPlayerCount} players`;
});

