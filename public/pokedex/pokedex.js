// Helper function

function isNum(str) {
    const num = Number(str);
    return str.trim() !== '' && Number.isInteger(num);
}

const inputElement = document.getElementById("input");
const outputElement = document.getElementById("output");
const datalistElement = document.getElementById("pokemon-names");

inputElement.value = localStorage.getItem("current");
/*if (localStorage.getItem("current") !== "") {
                display(format(findPokemon(localStorage.getItem("current").toLowerCase())));
            }*/

// Editing datalist options and adding better info to completion that updates in real time
async function workerPokemonNames() {
    for (let d of pokemondb) {
        document.getElementById("pokemon-names").innerHTML += `<option value="${d[0]}" />`;
    }
}
workerPokemonNames();
document.getElementById("completion").innerHTML = `Current known Pokémon: ${pokemondb.length}/151 (Kanto only). You can also search by number. Type + or - inside the input to add 1 or subtract 1 to a number inside the input.`;

// Basic options for HTML styling
function format(l) {
    let entryHTML = `
                <div class="entry">
                    <h2>${l[0]}</h2>
                    <p><b>#${l[4]}</b>, ${l[3]} type. ${l[10]} Pokémon.</p>
                    <hr />
                    <img src="./img/${l[1]}" style="height: 100px; width: auto;" />
                    <p>Height: ${l[5]}, Width: ${l[6]}</p>
                    <p>${l[2]}</p>
                    <table>
                        <tr>
                            <th>Level</th>
                            <th>Moves</th>
                        </tr>`;
    let levelsmoves = l[7].split(',');
    for (let a = 0; a < levelsmoves.length; a++) {
        let current = levelsmoves[a].split(':');
        entryHTML += `
                        <tr>
                            <td>${current[0]}</td><td>${current[1]}</td>
                        </tr>`;
    }
    entryHTML += `
                    </table>
                    <p>Found on: ${l[8]}, Rarity: ${l[9]}</p>
                </div>`;
    return entryHTML;
}

// Change entry
function display(message) {
    outputElement.innerHTML = message;
}

// Locate Pokemon by name or number
function findPokemon(name) {
    let returnval = errorInfo;
    for (let pokemondbitem of pokemondb) {
        if (pokemondbitem[0].toLowerCase() === name) {
            returnval = pokemondbitem;
        } else if (isNum(name) && Number(name) <= pokemondb.length && Number(name) > 0) {
            returnval = pokemondb[Number(name)-1];
        }
    }
    return returnval;
}

inputElement.addEventListener("keydown", (e) => {
    let a = inputElement.value;
    if (e.key === "Enter") {
        display(format(findPokemon(a.toLowerCase())));
        localStorage.setItem("current", a);
    } else if (e.key === "+" && isNum(a) && Number(a) <= pokemondb.length-1 && Number(a) > 0) {
        e.preventDefault();
        let n = Number(a) + 1;
        inputElement.value = n.toString();
        display(format(findPokemon(n.toString().toLowerCase())));
    } else if (e.key === "-" && isNum(a) && Number(a) <= pokemondb.length && Number(a) > 1) {
        e.preventDefault();
        let n = Number(a) - 1;
        inputElement.value = n.toString();
        display(format(findPokemon(n.toString().toLowerCase())));
    }
});