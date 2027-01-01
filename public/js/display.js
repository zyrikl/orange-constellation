// Going to alert them to control-shift-r the page
document.body.innerHTML += '<div id="notification-container" style="position: fixed; top: 20px; width: 300px; text-align: center; margin-left: calc(50vw - 150px); z-index: 1000;"></div>';
function createToast(message) {
    const container = document.getElementById('notification-container');
    
    // Create the notification element
    const toast = document.createElement('div');
    toast.innerHTML = message;
    
    // Style the toast
    toast.style.background = '#333';
    toast.style.color = '#fff';
    toast.style.padding = '12px 24px';
    //toast.style.marginTop = '10px';
    toast.style.borderRadius = '4px';
    toast.style.boxShadow = '0px 0px 4px 6px orange';
    toast.style.transition = 'opacity 0.5s ease';

    // Append to container
    container.appendChild(toast);

    // Auto-remove after 3 seconds
    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 500);
    }, 3000);
}
createToast(`Hey! Why don't you try out <a href="${window.location.origin}/offline-games/minecraft-26.4/">Minecraft Java 26.4</a>?`);

// Alert for new macOS simulator, etc.
const alertElement = document.createElement("div");
alertElement.classList.add("alert-element");
let f = window.location.origin;
alertElement.innerHTML = `
    <div class="alert-header">
        <b>New update(s):</b>
    </div>
    <div class="alert-body">
        <ul>
            <li>Thousands of new <a href="${f}/proxies">proxies</a></li>
            <li><a href="${f}/calculator-exploits">Calculator exploits</a> updated</li>
            <li>New offline games</li>
        </ul>
    </div>`;
document.body.appendChild(alertElement);

const headerElement = document.getElementById("header-bar");
headerElement.innerHTML = `
<a href="${f}"><button class="header-buttons">Home</button></a>
<a href="${f}/offline-games"><button class="header-buttons">Offline Games</button></a>
<a href="${f}/emulator-games"><button class="header-buttons">Emulator Games</button></a>
<a href="${f}/proxies"><button class="header-buttons">Proxies and Exploits</button></a>
<a href="${f}/free-web-hosts"><button class="header-buttons">Free Web Hosting</button></a>
<div id="orange-logo-wrapper">
    <img src="${f}/img/logo.png" id="orange-logo" alt="Orange Logo" />
</div>
`;

const element = document.getElementById("game-container");
const rawDataElement = document.getElementById("data-game");

if (element && rawDataElement) {
    let rawData = rawDataElement.textContent.trim().split(',');
    const data = rawData.toSorted();

    let count = 0;
    let total = "";
    data.forEach((gameUntrimmed) => {
        let game = gameUntrimmed.trim();
        if (game !== "") {
            let url = game.toLowerCase();
            element.innerHTML += `<a href="./${url.replaceAll(' ','-').replaceAll(':','').replaceAll('\'','')}" target="_blank">
                <div class="game-button">
                    <div class="game-image">
                        <img loading="lazy" src="${f}/img/${url.replaceAll(' ','-').replaceAll(':','').replaceAll('\'','')}.png" class="game-preview" alt="${game}" />
                    </div>
                    <span>${game}</span>
                </div>
            </a>`;
            count++;
        }
    });
    document.getElementById("resolution").textContent = count;
}