const movedexElement = document.getElementById("movedex");
const imageElement = document.getElementById("typechart");

function makeDraggable(element) {
    let isDragging = false;
    let offset = { x: 0, y: 0 };

    element.addEventListener("mousedown", (e) => {
        bringToFront(element)
        isDragging = true;
        offset.x = e.clientX - element.offsetLeft;
        offset.y = e.clientY - element.offsetTop;
    });

    document.addEventListener("mousemove", (e) => {
        if (isDragging) {
            element.style.left = `${e.clientX - offset.x}px`;
            element.style.top = `${e.clientY - offset.y}px`;
        }
    });

    document.addEventListener('mouseup', () => {
        isDragging = false;
    });
}
makeDraggable(movedexElement);
makeDraggable(imageElement);

let highestZ = 1;
function bringToFront(element) {
    highestZ++;
    element.style.zIndex = highestZ;
}
//movedexElement.onmousedown = () => bringToFront(movedexElement);
//imageElement.onmousedown = () => bringToFront(imageElement);