//Main game

// Game state

let currentPlayer = 1;
let diceRoll = [];
let gameStarted = false;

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
    const theatresContainer =
    document.querySelector(".theatres-container");

    theatresContainer.innerHTML = "";

    for (let i = 1; i <= selectedPlayerCount; i++)
    {
        const theatre = createTheatre(i);
        theatresContainer.appendChild(theatre);
    }

    gameTitle.textContent = `Game for ${selectedPlayerCount} players`;
});

//Theatre for one player

function createTheatre(playerNumber) {
    const theatre =
    document.createElement("div");
    theatre.classList.add("theatre-card");

    const theatreHeader =
    document.createElement("div");
    theatreHeader.classList.add("theatre-header");
    
    const playerTitle =
    document.createElement("h3");
    playerTitle.textContent = `Player ${playerNumber}`;

    const seatCounter =
    document.createElement("p");
    seatCounter.textContent = "0 / 36 seats";

    theatreHeader.appendChild(playerTitle);
    theatreHeader.appendChild(seatCounter);

    theatre.appendChild(theatreHeader);

//Create the seating grid

    const seatsGrid =
    document.createElement("div");
    seatsGrid.classList.add("seats-grid");

    for (let row = 1; row <= 6; row++) {
        for (let seat = 1; seat <= 6; seat++) {
            const seatButton =
            document.createElement("button");

                seatButton.classList.add("seat");
                seatButton.type = "button";
                seatButton.dataset.row = row;
                seatButton.dataset.seat = seat;
                seatButton.dataset.player = playerNumber;

                seatButton.setAttribute(
                    "aria-label",
                    `Row ${row}, seat ${seat}`
                );

                seatButton.addEventListener("click", () => {
                    if
                (!seatButton.classList.contains("available"))
                {
                    return;
                    }
                occupySeat(seatButton);
                })

                seatsGrid.appendChild(seatButton);
        }
    }

    theatre.appendChild(seatsGrid);

    return theatre;
}

// Occupy the selected seat

function occupySeat(seat) {
    seat.classList.remove("available");
    seat.classList.add("occupied");
    seat.classList.add(`player-${currentPlayer}`);
    seat.disabled = true;

    document.querySelector("#turn-message").hidden = true;

    const theatre = seat.closest(".theatre-card");
    const seatCounter = theatre.querySelector(".theatre-header p");

    const occupiedSeats =
        theatre.querySelectorAll(".seat.occupied").length;

    seatCounter.textContent = `${occupiedSeats} / 36 seats`;

    if (occupiedSeats === 36) {
        endGame(currentPlayer);
        return;
    }

    document.querySelectorAll(".seat").forEach(seat => {
        seat.classList.remove("available");
    });

    nextPlayer();
}

//Switch to the next player

function nextPlayer() {
    currentPlayer++;

    if (currentPlayer > selectedPlayerCount)
    {
        currentPlayer = 1;
    }
    const currentPlayerDisplay =
        document.querySelector("#current-player");

    currentPlayerDisplay.textContent =
    `Player ${currentPlayer}`;

    rollButton.disabled = false;
}

// Find available seats based on the dice roll

function showAvailableSeats() {
    const possiblePositions = [
        { row: diceRoll[0], seat: diceRoll[1] },
        { row: diceRoll[1], seat: diceRoll[0] }
    ];

    document.querySelectorAll(".seat").forEach(seat => {
        seat.classList.remove("available");

        const row = Number(seat.dataset.row);
        const seatNumber = Number(seat.dataset.seat);
        const player = Number(seat.dataset.player);

        const isCurrentPlayer = player === currentPlayer;

        const isPossiblePosition = possiblePositions.some(position =>
            position.row === row && position.seat === seatNumber
        );

        const isOccupied =
        seat.classList.contains("occupied");

        if (isCurrentPlayer && isPossiblePosition && !isOccupied) {
            seat.classList.add("available");
        }
    });

        const availableSeats =

        document.querySelectorAll(".seat.available");

            if(availableSeats.length === 0) {
                const skippedPlayer = currentPlayer;
                nextPlayer();
                const turnMessage =
                document.querySelector("#turn-message");
                turnMessage.textContent =
                `Player ${skippedPlayer} cannot place
                a seat. Player ${currentPlayer}'s turn.`;
                turnMessage.hidden = false;
            }
}

// End the game

function endGame(winner) {
    rollButton.disabled = true;

    document.querySelectorAll(".seat").forEach(seat => {
        seat.disabled = true;
        seat.classList.remove("available");
    });

    const turnMessage =
        document.querySelector("#turn-message");

    turnMessage.classList.add("winner-message");

    turnMessage.textContent =
        `🎉 Congratulations, Player ${winner}! 🎉 You won the game!`;

    const restartButton =
    document.createElement("button");
    restartButton.textContent = "Play Again";
    restartButton.classList.add("restart-button");
    restartButton.addEventListener("click", restartGame);
    turnMessage.appendChild(restartButton);
    turnMessage.hidden = false;
}

//Restart the game

function restartGame() {
    currentPlayer = 1;
    diceRoll = [];
    const theatresContainer =
    document.querySelector(".theatres-container");
    theatresContainer.innerHTML = "";
    for (let i = 1; i <= selectedPlayerCount; i++) {
        const theatre = createTheatre(i);
        theatresContainer.appendChild(theatre);
    }
    document.querySelector("#current-player").textContent = "Player 1";
    dieOne.textContent = "?";
    dieTwo.textContent = "?";
    const turnMessage =
    document.querySelector("#turn-message");
    turnMessage.hidden = true;
    turnMessage.classList.remove("winner-message");
    turnMessage.textContent = "";
    rollButton.disabled = false;
}


// Roll the dice

const rollButton =
document.querySelector(".roll-button");

const dieOne =
document.querySelector("#die-one");

const dieTwo =
document.querySelector("#die-two");

rollButton.addEventListener("click", () => {
    const firstRoll =
        Math.floor(Math.random() * 6) + 1;

    const secondRoll =
        Math.floor(Math.random() * 6) + 1;

    diceRoll = [firstRoll, secondRoll];

    dieOne.textContent = firstRoll;
    dieTwo.textContent = secondRoll;

    rollButton.disabled = true;

    showAvailableSeats();
});

