const headerElement = document.getElementById("header-bar");
headerElement.innerHTML = `
<a href="../"><button class="header-buttons">Home</button></a>
<a href="../offline-games"><button class="header-buttons">Offline Games</button></a>
<a href="../emulator-games"><button class="header-buttons">Emulator Games</button></a>
<a href="../proxies"><button class="header-buttons">Proxies</button></a>
<a href="../free-web-hosts"><button class="header-buttons">Free Web Hosting</button></a>
<div id="orange-logo-wrapper">
    <img src="../favicon.ico" id="orange-logo" alt="Orange Logo" />
</div>
`;

const element = document.getElementById("game-container");
const rawData = document.getElementById("data-game").textContent.trim().split(',');
console.log(rawData);
const data = rawData.toSorted();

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