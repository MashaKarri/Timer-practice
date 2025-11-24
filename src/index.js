// Task №1
const timer = document.querySelector(".timer");
const inputTime = document.querySelector(".inputTime");
const startBtn = document.querySelector(".startBtn");
const stopBtn = document.querySelector(".stopBtn");

let hours = 0;
let minutes = 0;
let seconds = 0;
let interval = null;

function updateClock() {
  seconds += 1;

  if (seconds === 60) {
    seconds = 0;
    minutes += 1;
  }

  if (minutes === 60) {
    minutes = 0;
    hours += 1;
  }

  if (hours === 24) {
    hours = 0;
  }

  const hoursDisplay = hours.toString().padStart(2, "0");
  const minutesDisplay = minutes.toString().padStart(2, "0");
  const secondsDisplay = seconds.toString().padStart(2, "0");

  timer.textContent = `${hoursDisplay}:${minutesDisplay}:${secondsDisplay}`;
}

startBtn.addEventListener("click", () => {
  if (!interval) {
    if (inputTime.value) {
      const timerValue = inputTime.value;

      hours = Number(timerValue[0] + timerValue[1]) || 0;
      minutes = Number(timerValue[3] + timerValue[4]) || 0;
      seconds = Number(timerValue[6] + timerValue[7]) || 0;

      timer.textContent = inputTime.value;
      inputTime.value = "";
    }

    interval = setInterval(updateClock, 1000);
  }
});

stopBtn.addEventListener("click", () => {
  clearInterval(interval);
  interval = null;
});


// Task №2
const box = document.querySelector(".box");

let scale = 1;
let isGrowing = true;
const step = 0.01;
const maxScale = 1.5;
const minScale = 0.5;

function animateElement() {
  if (isGrowing) {
    scale += step;
    if (scale >= maxScale) {
      isGrowing = false;
    }
  } else {
    scale -= step;
    if (scale <= minScale) {
      isGrowing = true;
    }
  }

  box.style.transform = `scale(${scale})`;
}

setInterval(animateElement, 25);
