// Created by Charles Wang, do not remove

// API keys
document.addEventListener("DOMContentLoaded", (e) => {
    if (typeof apiKey === "undefined" || typeof base === "undefined") {
        const error = document.createElement("div");
        error.className = "iframe-embed";
        error.innerHTML = `
        <span style='font-family: mono;'>
            <b style='color: red;'>Your current url is</b>: ${window.self.location.href}<br>
            <b style='color: yellow;'>Invalid API key or base</b>: Not set<br>
            <br>Omicron was not hosted correctly. Please contact the host for them to fix it. If you are the host: Remember to update your base attribute every time you update Omicron. 
            <br>
            <br>~brevix (<b style="color: aqua">v0.0.0 how did you even get here</b>)
            <br>You're running ${navigator.userAgent}
        </span>`;
        document.body.appendChild(error);
    }
    var validApi = true;

    // Work on fetch url later
    const apiUrl = `https://cdn.fwh.is/omicron/api.php?key=${apiKey}&base=${base}url=${window.self.location.href}`;
    var returnData = fetch(apiUrl).then(response => {
        if (!response.ok) {
            console.log(`Failing...`);
        }
        return response.text();
    }).then(data => {
        return data;
    }).catch(error => {
        console.log(`Failing...`);
    });

    if (window.top !== window.self) {
        var fileName;
        if (document.referrer === "") {
            fileName = `Local or shared private file`;
        } else {
            fileName = document.referrer;
        }
        const error = document.createElement("div");
        error.className = "iframe-embed";
        error.innerHTML = `
        <span style='font-family: mono;'>
            <b style='color: red;'>Your current url is</b>: ${fileName}<br>
            <b style='color: lightgreen;'>Valid url</b>: ${window.self.location.href}<br>
            <br>Sorry, but you're not using a real version of Omicron. This version has embeded a valid version, which you can navigate to with the url above. Omicron is created by Charles Wang and can be found through cdn.fwh.is, where you can download the single file. But thanks anyways for using Omicron.
            <br>
            <br>~brevix (<b style="color: aqua">v0.0.0 how did you even get here</b>)
            <br>You're running ${navigator.userAgent}
        </span>`;
        document.body.appendChild(error);
    } else if (!validApi) {
        const error = document.createElement("div");
        error.className = "iframe-embed";
        error.innerHTML = `
        <span style='font-family: mono;'>
            <b style='color: red;'>Your current url is</b>: ${window.self.location.href}<br>
            <br>Sorry, Omicron isn't hosted correctly on this server. You are missing any one of the following: <b style='color: lightgreen;'>API key, base content, url</b>.
            <br>
            <br>~brevix (<b style="color: aqua">v0.0.0 how did you even get here</b>)
            <br>You're running ${navigator.userAgent}
        </span>`;
        document.body.appendChild(error);
    }
});

// Particulate background
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
let particles = [];
let numParticles = 100;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.radius = Math.random() * 2 + 3;
        this.speed = Math.random() * 1 + 0.5;
    }
    update() {
        this.y += this.speed;
        if (this.y > canvas.height + 5) {
            this.y = 0;
            this.x = Math.random() * canvas.width;
        }
    }
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI*2);
        ctx.fillStyle = "white";
        ctx.fill();
    }
}
for (let i = 0; i < numParticles; i++) {
    particles.push(new Particle());
}
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animate);
}
animate();

// Functionality
const minTabs = 1;
const tabBar = document.getElementById('tab-bar');
const browser = document.getElementById('browser');
const newTabButton = document.getElementById('new-tab');
const addressBar = document.getElementById('address-bar');
const backBtn = document.getElementById('back');
const forwardBtn = document.getElementById('forward');
const reloadBtn = document.getElementById("reload");
const searchBar = document.getElementById("search-bar");

let tabs = [];
let activeIndex = 0;

searchBar.addEventListener('keydown', (e) => {
    if (e.key === "Enter") {
        navigate(`https://www.google.com/search?igu=1&q=${searchBar.value.replaceAll(" ","%20")}`);
        searchBar.value = "";
    }
});

function createTab(title, url) {
    const tabIndex = tabs.length;
    const tabButton = document.createElement('div');
    tabButton.className = 'tab';
    tabButton.textContent = title;

    const closeBtn = document.createElement('span');
    closeBtn.textContent = 'x';
    closeBtn.className = 'close';
    closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeTab(tabIndex);
    });
    tabButton.appendChild(closeBtn);

    tabButton.addEventListener('click', () => activateTab(tabIndex));
    tabBar.insertBefore(tabButton, newTabButton);

    var info = false;
    const iframe = document.createElement('iframe');
    if (url === 'omicron:new') {
        iframe.src = "about:blank";
    } else if (url == "omicron:info") {
        iframe.src = "about:blank";
        iframe.contentDocument.open();
        iframe.contentDocument.write("asdf");
        iframe.contentDocument.close();
        info = true;
    } else {
        iframe.src = url;
    }
    browser.appendChild(iframe);
    if (info === true) {
        iframe.addEventListener('load', () => {
            const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
        
            const newDiv = iframeDoc.createElement('div');
            newDiv.textContent = 'This is a dynamically added div.';
            newDiv.style.color = 'blue';
        
            iframeDoc.body.appendChild(newDiv);
        });
    }

    tabs.push({
        tabButton,
        iframe,
        history: [url],
        historyIndex: 0
    });

    activateTab(tabIndex);
}

function closeTab(index) {
    if (!tabs[index]) return;
    if (tabs.length-1 >= minTabs) {
        const { tabButton, iframe } = tabs[index];
        tabButton.remove();
        iframe.remove();
        tabs[index] = null;
        const nextActive = [...tabs.keys()].reverse().find(i => tabs[i]);
        if (nextActive !== undefined) activateTab(nextActive);
    }
}

function activateTab(index) {
    activeIndex = index;
    tabs.forEach((tab, i) => {
        if (!tab) return;
        const active = i === index;
        tab.tabButton.classList.toggle('active', active);
        tab.iframe.classList.toggle('active', active);
    });
    updateAddressBar();
}

function updateAddressBar() {
    const activeTab = tabs[activeIndex];
    if (activeTab) {
        var d = activeTab.history[activeTab.historyIndex];
        if (d === "omicron:new") {
            addressBar.value = "";
        } else {
            addressBar.value = d || '';
        }
    }
}

function navigate(url) {
    if (!url.startsWith('http')) {
        if (!url.startsWith("omicron:")) {
            url = 'https://' + url;
        }
    }
    const activeTab = tabs[activeIndex];
    activeTab.iframe.src = url;
    activeTab.history = activeTab.history.slice(0, activeTab.historyIndex + 1);
    activeTab.history.push(url);
    activeTab.historyIndex++;
    updateAddressBar();
}

addressBar.addEventListener('keydown', (e) => {
    const keyVal = addressBar.value;
    if (e.key === 'Enter') {
        addressBar.blur();
        if (keyVal.startsWith('https://') || keyVal.startsWith('http://')) {
            navigate(keyVal);
        } else if (keyVal.startsWith("omicron:")) {
            navigate(keyVal);
        } else {
            navigate(`https://www.google.com/search?igu=1&q=${keyVal.replaceAll(" ","%20")}`);
        }
    }
});

backBtn.addEventListener('click', () => {
    const activeTab = tabs[activeIndex];
    if (activeTab.historyIndex > 0) {
        activeTab.historyIndex--;
        activeTab.iframe.src = activeTab.history[activeTab.historyIndex];
        updateAddressBar();
    }
});

forwardBtn.addEventListener('click', () => {
    const activeTab = tabs[activeIndex];
    if (activeTab.historyIndex < activeTab.history.length - 1) {
        activeTab.historyIndex++;
        activeTab.iframe.src = activeTab.history[activeTab.historyIndex];
        updateAddressBar();
    }
});

newTabButton.addEventListener('click', () => {
    createTab('New Tab', 'omicron:new');
});

// Initial tab
createTab('New Tab', 'omicron:new');

// Styling
const styling = document.createElement("style");
styling.textContent = `
.iframe-embed {
    position: fixed;
    z-index: 999;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: black;
    color: white;
}

@keyframes tilt {
    0% {
        transform: rotateX(0deg) rotateY(0deg);
    }
    33% {
        transform: rotateX(-15deg) rotateY(15deg);
    }
    67% {
        transform: rotateX(15deg) rotateY(15deg);
    }
    100% {
        transform: rotateX(0deg) rotateY(0deg);
    }
}
body {
    margin: 0;
    font-family: Arial, sans-serif;
    background: #111;
    user-select: none;
    -webkit-user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;
}
#tab-bar {
    display: flex;
    background: rgba(0,0,0,0);
    color: white;
    align-items: center;
    padding-left: 10px;
    padding-top: 5px;
}
.tab {
    padding: 10px 15px;
    cursor: pointer;
    background: #333;
    border-right: 1px solid #555;
    display: flex;
    align-items: center;
    border-radius: 20px;
    /* min-width: 100px;
        max-width: 300px; */
    margin-right: 5px;
    color: #aaa;
}
.tab.active {
    color: white;
    background: #555;
}
.tab .close {
    font-family: Verdana, sans-serif;
    font-size: 10pt;
    margin-left: 8px;
    font-weight: bold;
    cursor: pointer;
    color: #bbb;
}
.tab .close:hover {
    color: white;
}
#new-tab {
    cursor: pointer;
    background: #000;
    font-size: 12pt;
    padding: 5px 9px 5px 9px;
    border-radius: 20px;
    color: #aaa;
}
#new-tab:hover {
    color: white;
    background: #333;
}
#controls {
    display: flex;
    background: #000;
    padding: 5px;
    align-items: center;
}
#controls button {
    padding: 10px;
    color: white;
    background: #000;
    border: none;
    border-radius: 20px;
    height: 35px;
    width: 35px;
    color: #bbb;
}
#controls button:hover {
    color: white;
    background: #333;
    cursor: pointer;
}
#address-bar {
    flex: 1;
    font-size: 14px;
    background: rgba(255,255,255,0.2);
    border: none;
    color: #bbb;
    border-radius: 20px;
    padding: 10px;
    margin-left: 10px;
}
#address-bar:focus {
    color: white;
}
iframe {
    width: 100%;
    height: calc(100% - 90px);
    border: none;
    display: none;
    position: fixed;
    background: white;
}
iframe.active {
    display: block;
} 
.close-text {
    text-align: right;
}
#reload {
    padding-top: 5px !important;
    font-size: 8pt;
    transform: rotate(315deg);
}
#default {
    color: white;
    position: fixed;
    z-index: 0;
    width: 60%;
    margin-left: 20%;
    text-align: center;
    height: 20%;
    margin-top: 10%;
}
#default h1 {
    font-size: 50pt;
}
#search-bar {
    font-family: 15pt;
    padding: 15px;
    border-radius: 30px;
    border: none;
    width: 400px;
    background: #333;
    color: #aaa;
}
#search-bar:focus {
    color: white;
    animation: tilt 2s 1;
}
iframe[src="about:blank"] {
    z-index: -1;
    background: rgba(0,0,0,0);
}
#particles {
    position: fixed;
    border: none;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: -999;
}
.draggable {
    position: fixed;
}
`;
document.head.appendChild(styling);