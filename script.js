const container = document.getElementById('container');

let createGrid = (size) => { 
    let totalSqrs = size * size;
    for (i = 0; i < totalSqrs; i++) {
        let newSquare = document.createElement('div');
        newSquare.classList.add('gridSquare');
        newSquare.addEventListener('mouseenter', () => {
            newSquare.style.backgroundColor = randomColor();
        });
        container.appendChild(newSquare);
    };
    const squares = document.querySelectorAll('.gridSquare');
    let sqrSize = 100 / size;
    squares.forEach(sqr => {
        sqr.style.width = `${sqrSize}vw`;
    });
};

let randomColor = () => {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r},${g},${b})`;
};

const getSizeBtn = document.querySelector('.gridSize');
getSizeBtn.addEventListener('click', () => {
    container.replaceChildren();
    let size = prompt('New grid size (ex. 16 for 16x16):');
    createGrid(size);
});

createGrid(16);