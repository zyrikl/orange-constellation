const element = document.getElementById("game-container");
const data = document.getElementById("data-game").textContent.split(',');

data.forEach((gameUntrimmed, index) => {
    let game = gameUntrimmed.trim();
    if (game !== "") {
        let url = game.toLowerCase();
        element.innerHTML += `<a href="./${url.replaceAll(' ','-')}" target="_blank">
        <div class="game-button">
            <div class="game-image">
                <img loading="lazy" src="../img/${url.replaceAll(' ','-')}.png" class="game-preview" alt="${game}" />
            </div>
            <span>${game}</span>
        </div>
    </a>`;
    }
});