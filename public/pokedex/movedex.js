const moveInputElement = document.getElementById("move-input");
const moveOutputElement = document.getElementById("move-output");
const moveDatalistElement = document.getElementById("move-names");

moveInputElement.value = localStorage.getItem("moveCurrent");

function formatMoves(l) {
    return `
                    <div class="entry">
                        <h3>${l[0]}</h3>
                        <p>${l[1]}-type move</p>
                        <hr />
                        <p>Deals ${l[2]} damage, with ${l[3]}% accuracy. Has ${l[4]} PP and is a ${l[5]} move.</p>
                        <p>${l[6]}</p>
                    </div>`;
}

function displayMoves(message) {
    moveOutputElement.innerHTML = message;
}

function findMove(name) {
    let returnval = ["Unknown Power", "Unknown", "0", "0", "0", "Unknown", "Further information unknown."];
    for (let movedbitem of movedb) {
        if (movedbitem[0].toLowerCase() === name) {
            returnval = movedbitem;
        }
    }
    return returnval;
}

moveInputElement.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        let b = moveInputElement.value;
        displayMoves(formatMoves(findMove(b.toLowerCase())));
        localStorage.setItem("moveCurrent", b);
    }
});

async function workerMoveNames() {
    for (let b of movedb) {
        moveDatalistElement.innerHTML += `<option value="${b[0]}" />`;
    }
}
workerMoveNames();