let timer;
let seconds = 0;
let isRunning = false;

function updateDisplay() {
  let mins = Math.floor(seconds / 60);
  let secs = seconds % 60;
  document.getElementById("display").innerText =
    (mins < 10 ? "0" : "") + mins + ":" + (secs < 10 ? "0" : "") + secs;
}

function startTimer() {
  if (!isRunning) {
    isRunning = true;
    timer = setInterval(() => {
      seconds++;
      updateDisplay();
    }, 1000);
  }
}

function pauseTimer() {
  clearInterval(timer);
  isRunning = false;
}

function resetTimer() {
  clearInterval(timer);
  isRunning = false;
  seconds = 0;
  updateDisplay();
}

updateDisplay();