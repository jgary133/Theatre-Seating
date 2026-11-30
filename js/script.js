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
    playerTitle.textContent = `Player${playerNumber}`;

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

                seatButton.setAttribute(
                    "aria-label",
                    `Row ${row}, seat ${seat}`
                );

                seatsGrid.appendChild(seatButton);
        }
    }

    theatre.appendChild(seatsGrid);

    return theatre;
}

