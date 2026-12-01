const container = document.getElementById('container');

let createGrid = (size) => { 
    let totalSqrs = size * size;
    for (i = 0; i < totalSqrs; i++) {
        let newSquare = document.createElement('div');
        newSquare.classList.add('gridSquare');
        container.appendChild(newSquare);
    };
    const squares = document.querySelectorAll('.gridSquare');
    let sqrSize = 100 / size;
    squares.forEach(sqr => {
        sqr.style.width = `${sqrSize}vw`;
    });
};

createGrid(16);