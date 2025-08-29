let startTime, updatedTime, difference, tInterval;
let running = false;

const display = document.getElementById('display');
const lapsContainer = document.getElementById('laps');
const startStopBtn = document.getElementById('startStopBtn');
const resetBtn = document.getElementById('resetBtn');
const lapBtn = document.getElementById('lapBtn');

startStopBtn.addEventListener('click', startStop);
resetBtn.addEventListener('click', reset);
lapBtn.addEventListener('click', lap);

function startStop() {
    if (!running) {
        startTime = new Date().getTime() - (difference || 0);
        tInterval = setInterval(updateTime, 10);
        running = true;
        startStopBtn.innerText = 'Pause';
    } else {
        clearInterval(tInterval);
        running = false;
        startStopBtn.innerText = 'Start';
    }
}

function updateTime() {
    updatedTime = new Date().getTime();
    difference = updatedTime - startTime;

    let hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    let minutes = Math.floor((difference / (1000 * 60)) % 60);
    let seconds = Math.floor((difference / 1000) % 60);

    hours = (hours < 10) ? "0" + hours : hours;
    minutes = (minutes < 10) ? "0" + minutes : minutes;
    seconds = (seconds < 10) ? "0" + seconds : seconds;

    display.innerText = `${hours}:${minutes}:${seconds}`;
}

function reset() {
    clearInterval(tInterval);
    running = false;
    difference = 0;
    display.innerText = '00:00:00';
    startStopBtn.innerText = 'Start';
    lapsContainer.innerHTML = '';
}

function lap() {
    if (running) {
        let lapTime = document.createElement('div');
        lapTime.classList.add('lap');
        lapTime.innerText = display.innerText;
        lapsContainer.appendChild(lapTime);
    }
}
