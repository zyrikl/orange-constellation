const headerBarTimeElement = document.getElementById("header-bar-time");
const headerBarDateElement = document.getElementById("header-bar-date");

function getDateTime() {
    const today = new Date();
    headerBarTimeElement.textContent = today.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    headerBarDateElement.textContent = today.toDateString().substring(0, today.toDateString().length - 5);
    setTimeout(getDateTime, 1000);
}
getDateTime();