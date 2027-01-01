const headerBarElement = document.getElementById("header-bar");
const powerLogoElement = document.getElementById("power-logo");
const headerBarCurrentWindowTitleElement = document.getElementById("header-bar-current-window-title");
const headerBarCurrentWindowOptionsElement = document.getElementById("header-bar-current-window-options");

headerBarCurrentWindowTitleElement.textContent = currentWindowOptions[0];
headerBarCurrentWindowTitleElement.addEventListener("mousedown", () => {
    optionMenuOpen(currentWindowOptions[0]);
});

for (let option of currentWindowOptions[1]) {
    const temporaryOptionElement = document.createElement("a");
    temporaryOptionElement.className = "header-bar-text";
    temporaryOptionElement.addEventListener("mousedown", () => {
        optionMenuOpen(option);
    });
    temporaryOptionElement.textContent = option;
    headerBarCurrentWindowOptionsElement.append(temporaryOptionElement);
}

function optionMenuOpen(option) {
    alert("asdf");
}