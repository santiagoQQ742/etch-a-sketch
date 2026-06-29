const container = document.getElementById('container');

function createGrid(size = 16) {
  container.innerHTML = "";

  for (let i = 0; i < size * size; i++) {
    const square = document.createElement('div');

    square.addEventListener('mouseover', () => {
      square.style.backgroundColor = 'black';
    });

    container.appendChild(square);
  }
}

createGrid();

const btn = document.getElementById("btn");

btn.addEventListener('click', () => {
  const size = prompt("Enter grid size");
  const num = Number(size);

  if (Number.isNaN(num) || num < 1 || num > 100) {
    alert("Please enter a number between 1 and 100");
    return;
  }

  createGrid(num);
});