const headerBarBatteryElement = document.getElementById("header-bar-battery");

navigator.getBattery().then((battery) => {
    headerBarBatteryElement.textContent = battery.level * 100 + "%";
});