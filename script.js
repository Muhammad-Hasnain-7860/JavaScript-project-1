const board = document.querySelector('.board');
const startBtn = document.querySelector('.btn-start');
const modal = document.querySelector('.modal');
const startGameModal = document.querySelector('.start-game');
const OverGameModal = document.querySelector('.game-over');
const restartBtn = document.querySelector('.btn-over');

const highScoreElement = document.querySelector('#high-score');
const scoreElement = document.querySelector('#score');
const timeElement = document.querySelector('#time');

let highScore = localStorage.getItem('highScore') || 0;
let score = 0;
let time = `00-00`;

highScoreElement.textContent = highScore;

const blockWidth = 60;
const blockHeight = 60;

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);

let blocks = [];
let intervalID = null;
let timeInterID = null;
let snake = [
    {
        y: 2, x: 3,
    },
];

let direction = null;

let space = document.createDocumentFragment();

for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
        let blockDiv = document.createElement('div');
        blockDiv.classList.add('block');
        space.appendChild(blockDiv);
        blocks[`${row} - ${col}`] = blockDiv;
    }
}

board.appendChild(space);

let food = { y: Math.floor(Math.random() * rows), x: Math.floor(Math.random() * cols) };

function renderSnake() {
    snake.forEach((segment) => {
        blocks[`${segment.y} - ${segment.x}`].classList.add('fill');
    });
    blocks[`${food.y} - ${food.x}`].classList.add('food');

}



function snakeMove() {
    let head;

    switch (direction) {
        case 'left': head = { x: snake[0].x - 1, y: snake[0].y }; break;
        case 'right': head = { x: snake[0].x + 1, y: snake[0].y }; break;
        case 'up': head = { x: snake[0].x, y: snake[0].y - 1 }; break;
        case 'down': head = { x: snake[0].x, y: snake[0].y + 1 }; break;
        default: head = { x: snake[0].x + 1, y: snake[0].y }; break;
    }


    if (head.y < 0 || head.y >= rows || head.x < 0 || head.x >= cols) {
        clearInterval(intervalID);
        clearInterval(timeInterID);
        modal.classList.remove('modal-display');
        OverGameModal.style.display = 'block';
        startGameModal.style.display = 'none';
        return;
    }

    snake.unshift(head);

    if (head.y === food.y && head.x === food.x) {
        blocks[`${food.y} - ${food.x}`].classList.remove('food');
        food = { y: Math.floor(Math.random() * rows), x: Math.floor(Math.random() * cols) };
        blocks[`${food.y} - ${food.x}`].classList.add('food');
        score += 10;
        scoreElement.textContent = score;
    } else {
        let tail = snake.pop();
        blocks[`${tail.y} - ${tail.x}`].classList.remove('fill');
    }

    if(score > highScore) {
        highScore = score;
        localStorage.setItem("highScore" , JSON.stringify(highScore));
    }

    if (snake.length > 1 && snake.some((seg, index) => index > 0 && seg.y === head.y && seg.x === head.x)) {
        clearInterval(intervalID);
        clearInterval(timeInterID);
        modal.classList.remove('modal-display');
        OverGameModal.style.display = 'block';
        startGameModal.style.display = 'none';
        return;
    }


    blocks[`${head.y} - ${head.x}`].classList.add('fill');
}

// event listener 

startBtn.addEventListener('click', () => {
    modal.classList.add('modal-display');
    intervalID = setInterval(() => {
        snakeMove();
        renderSnake();
    }, 300);

  timeInterID = setInterval(()=> {
    let [min, sec] = time.split("-").map(Number);

    if(sec < 59){
        sec += 1;
    } else {
        sec = 0;
        min += 1;
    }

    time = `${min.toString().padStart(2,"0")}-${sec.toString().padStart(2,"0")}`;
    timeElement.textContent = time;
}, 1000);


});

OverGameModal.addEventListener('click', restartGame);

function restartGame() {
    modal.classList.add('modal-display');
    blocks[`${food.y} - ${food.x}`].classList.remove('food');

    snake.forEach((segment)=> {
        blocks[`${segment.y} - ${segment.x}`].classList.remove('fill');
    });

    clearInterval(timeInterID)

    snake = [{
        y : 3,
        x : 2,
    }];

     timeInterID = setInterval(()=> {
    let [min, sec] = time.split("-").map(Number);

    if(sec < 59){
        sec += 1;
    } else {
        sec = 0;
        min += 1;
    }

    time = `${min.toString().padStart(2,"0")}-${sec.toString().padStart(2,"0")}`;
    timeElement.textContent = time;
}, 1000);


    score = 0;
    time = '00-00'
    scoreElement.textContent = score;
    timeElement.textContent = time

    highScore = localStorage.getItem('highScore') || 0;
    highScoreElement.textContent = highScore;

    food = { y: Math.floor(Math.random() * rows), x: Math.floor(Math.random() * cols) };

    intervalID = setInterval(() => {
        snakeMove();
        renderSnake();
    }, 300)
}

window.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
        direction = 'left';
    } else if (event.key === "ArrowRight") {
        direction = 'right';
    } else if (event.key === "ArrowUp") {
        direction = 'up';
    } else if (event.key === 'ArrowDown') {
        direction = 'down';
    }
});


