const container = document.getElementById('container');

let createGrid = (size) => {
    for (i = 0; i < size; i++) {
        let newSquare = document.createElement('div');
        newSquare.classList = 'gridSquare';
        container.appendChild(newSquare);
    };
};