let score = 0;
let time = 30;
let timer;
let gameRunning = false;
let target = document.getElementById("target");
let scoreText = document.getElementById("score");
let timeText = document.getElementById("time");
let startBtn = document.getElementById("startBtn");
let message = document.getElementById("message");
let gameArea = document.getElementById("gameArea");
function moveTarget() {
    let x = Math.random() * (gameArea.clientWidth - 40);
    let y = Math.random() * (gameArea.clientHeight - 40);
    target.style.left = x + "px";
    target.style.top = y + "px";
}
function startGame() {

    if (gameRunning == true) {
        return;
    }
    score = 0;
    time = 30;
    scoreText.textContent = score;
    timeText.textContent = time;
    message.textContent = "";
    target.style.display = "block";
    gameRunning = true;
    moveTarget();
    timer = setInterval(function() {
        time--;
        timeText.textContent = time;
        if (time == 0) {
            clearInterval(timer);
            target.style.display = "none";
            message.textContent = "Game Over! Your Score: " + score;
            gameRunning = false;
        }
    }, 1000);
}
function clickTarget() {
    if (gameRunning == true) {
        score++;
        scoreText.textContent = score;
        moveTarget();
    }
}
startBtn.addEventListener("click", startGame);
target.addEventListener("click", clickTarget);
